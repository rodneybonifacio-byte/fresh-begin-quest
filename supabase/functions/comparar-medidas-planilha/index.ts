// @ts-nocheck
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { getAdminTokenCached } from "../_shared/adminTokenCache.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const BASE_API_URL = Deno.env.get('BASE_API_URL') || 'https://envios.brhubb.com.br/api';

async function buscarEmissao(cod: string, token: string) {
  const r = await fetch(`${BASE_API_URL}/emissoes/admin?codigoObjeto=${encodeURIComponent(cod)}&limit=1&offset=0`, {
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  });
  if (!r.ok) return null;
  const d = await r.json();
  const arr = d?.data || d;
  return Array.isArray(arr) && arr.length > 0 ? arr[0] : null;
}

const num = (v: unknown) => {
  const n = parseFloat(String(v ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
};

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json().catch(() => ({}));
    const codigos: string[] = Array.isArray(body?.codigos) ? body.codigos.slice(0, 40) : [];
    if (codigos.length === 0) {
      return new Response(JSON.stringify({ error: 'Informe codigos[]' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = await getAdminTokenCached();
    const resultados: any[] = [];

    for (let i = 0; i < codigos.length; i += 8) {
      const slice = codigos.slice(i, i + 8);
      const emissoes = await Promise.all(slice.map((c) => buscarEmissao(c, token).catch(() => null)));
      slice.forEach((cod, idx) => {
        const e = emissoes[idx];
        if (!e) { resultados.push({ codigoObjeto: cod, encontrado: false }); return; }
        resultados.push({
          codigoObjeto: cod,
          encontrado: true,
          remetenteNome: e.remetenteNome || e.remetente?.nome || null,
          servico: e.servico || null,
          altura: num(e.altura),
          largura: num(e.largura),
          comprimento: num(e.comprimento),
          peso: num(e.peso),
          valorVenda: num(e.valor || e.valorPostagem),
          valorCusto: num(e.valorGasto || e.valorCusto),
        });
      });
    }

    return new Response(JSON.stringify({ data: resultados }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error?.message || error) }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
