// @ts-nocheck
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { getAdminTokenCached } from "../_shared/adminTokenCache.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "*",
};

const BASE_API_URL = Deno.env.get("BASE_API_URL") || "https://envios.brhubb.com.br";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const { clienteId, paths = [], pages = 3 } = await req.json();
    const token = await getAdminTokenCached();
    const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

    const probes: any[] = [];
    for (const p of paths) {
      const r = await fetch(`${BASE_API_URL}${p}`, { headers });
      const t = await r.text();
      probes.push({ path: p, status: r.status, body: t.slice(0, 4000) });
    }

    const emissoes: any[] = [];
    if (clienteId) {
      for (let i = 0; i < pages; i++) {
        const r = await fetch(
          `${BASE_API_URL}/emissoes/admin?clienteId=${clienteId}&limit=100&offset=${i * 100}`,
          { headers },
        );
        if (!r.ok) break;
        const j = await r.json().catch(() => null);
        const arr = Array.isArray(j) ? j : (Array.isArray(j?.data) ? j.data : []);
        if (!arr.length) break;
        for (const x of arr) {
          emissoes.push({
            codigo: x.codigoObjeto,
            servico: x.servico,
            peso: x.peso,
            a: x.altura,
            l: x.largura,
            c: x.comprimento,
            vd: x.valorDeclarado,
            valor: x.valor,
            custo: x.valorPostagem,
            cepDest: x?.destinatario?.endereco?.cep,
            criadoEm: x.criadoEm,
          });
        }
      }
    }

    return new Response(JSON.stringify({ probes, total: emissoes.length, emissoes }, null, 2), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500, headers: corsHeaders });
  }
});
