// @ts-nocheck
// Agrega faturamento (valor de venda) e custo das emissões em um período.
// Uso administrativo pontual para relatórios executivos.
import { getAdminTokenCached } from '../_shared/adminTokenCache.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const BASE_API_URL = Deno.env.get('BASE_API_URL') || 'https://envios.brhubb.com.br/api';

const num = (v: any) => {
  const n = parseFloat(String(v ?? '0').replace(',', '.'));
  return isNaN(n) ? 0 : n;
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { dataIni, dataFim } = await req.json();
    const token = await getAdminTokenCached();

    const limit = 100;
    let offset = 0;
    let total = 0;
    let venda = 0;
    let custo = 0;
    const porStatus: Record<string, number> = {};
    const porCliente: Record<string, { qtd: number; venda: number; custo: number }> = {};
    const porServico: Record<string, number> = {};

    while (true) {
      const params = new URLSearchParams({ limit: String(limit), offset: String(offset), dataIni, dataFim });
      const r = await fetch(`${BASE_API_URL}/emissoes/admin?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!r.ok) throw new Error(`BRHUB ${r.status}: ${(await r.text()).slice(0, 150)}`);
      const d = await r.json().catch(() => null);
      const items: any[] = (d && d.data) || [];
      if (!items.length) break;

      for (const e of items) {
        total++;
        const v = num(e.valor ?? e.valorVenda);
        const c = num(e.valorPostagem ?? e.custo);
        venda += v;
        custo += c;
        const st = e.status || 'DESCONHECIDO';
        porStatus[st] = (porStatus[st] || 0) + 1;
        const cli = e.cliente?.nome || e.clienteNome || e.remetente?.nomeRemetente || 'SEM CLIENTE';
        porCliente[cli] ||= { qtd: 0, venda: 0, custo: 0 };
        porCliente[cli].qtd++;
        porCliente[cli].venda += v;
        porCliente[cli].custo += c;
        const srv = e.servico || e.nomeServico || 'N/D';
        porServico[srv] = (porServico[srv] || 0) + 1;
      }

      if (items.length < limit) break;
      offset += limit;
      if (offset > 60000) break;
    }

    return new Response(
      JSON.stringify({ dataIni, dataFim, total, venda, custo, porStatus, porCliente, porServico }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e?.message || e) }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
