// @ts-nocheck
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { getAdminTokenCached } from "../_shared/adminTokenCache.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const baseUrl = Deno.env.get('BASE_API_URL') || 'https://envios.brhubb.com.br/api';
    const body = await req.json();
    const { clienteId, cepOrigem, cepDestino, embalagem, valorDeclarado = 0 } = body;

    const token = await getAdminTokenCached();
    const payload = {
      clienteId,
      cepOrigem: String(cepOrigem || '').replace(/\D/g, ''),
      cepDestino: String(cepDestino || '').replace(/\D/g, ''),
      embalagem,
      valorDeclarado,
    };

    const r = await fetch(`${baseUrl}/frete/cotacao`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const text = await r.text();
    return new Response(text, {
      status: r.status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e?.message || e) }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
