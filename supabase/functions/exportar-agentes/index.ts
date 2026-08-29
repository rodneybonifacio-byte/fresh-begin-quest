import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  const { data: agents } = await supabase.from("ai_agents").select("*");
  const { data: tools } = await supabase.from("ai_tools").select("*");

  return new Response(JSON.stringify({ agents, tools }, null, 2), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
