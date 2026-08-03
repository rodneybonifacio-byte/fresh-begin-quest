// @ts-nocheck
// Webhook Twilio WhatsApp → normaliza para o formato legado do CRM e repassa
// para `messagebird-webhook`, que concentra toda a lógica de conversas/IA.
//
// Twilio envia application/x-www-form-urlencoded:
//  - Inbound: From, To, Body, MessageSid, ProfileName, NumMedia, MediaUrl0, MediaContentType0
//  - Status:  MessageSid, MessageStatus, ErrorCode, ErrorMessage
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { twilioFetchMedia } from "../_shared/twilio.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-twilio-signature",
};

const TWIML_OK = '<?xml version="1.0" encoding="UTF-8"?><Response></Response>';

function twimlResponse() {
  return new Response(TWIML_OK, {
    status: 200,
    headers: { ...corsHeaders, "Content-Type": "text/xml" },
  });
}

function stripWhatsApp(addr: string | null): string | null {
  if (!addr) return null;
  return addr.replace(/^whatsapp:/i, "").replace(/\D/g, "") || null;
}

function typeFromContentType(ct: string): string {
  if (!ct) return "document";
  if (ct.startsWith("image/")) return "image";
  if (ct.startsWith("video/")) return "video";
  if (ct.startsWith("audio/")) return "audio";
  return "document";
}

async function persistMedia(
  supabase: any,
  mediaUrl: string,
  contentType: string,
  messageSid: string
): Promise<string | null> {
  const media = await twilioFetchMedia(mediaUrl);
  if (!media) return null;

  const ext = (media.contentType.split("/")[1] || "bin").split(";")[0];
  const path = `whatsapp/${messageSid}-${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("public-assets")
    .upload(path, media.bytes, { contentType: media.contentType, upsert: true });

  if (error) {
    console.error("Falha ao salvar mídia do Twilio:", error.message);
    return null;
  }

  const { data } = supabase.storage.from("public-assets").getPublicUrl(path);
  return data.publicUrl;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceKey);

    const raw = await req.text();
    const params = new URLSearchParams(raw);
    const get = (k: string) => params.get(k) || "";

    const messageSid = get("MessageSid") || get("SmsSid") || get("SmsMessageSid");
    const messageStatus = get("MessageStatus") || get("SmsStatus");
    const from = stripWhatsApp(get("From"));
    const to = stripWhatsApp(get("To"));
    const numMedia = parseInt(get("NumMedia") || "0", 10);

    console.log(`📩 Twilio webhook sid=${messageSid} status=${messageStatus || "-"} from=${from} media=${numMedia}`);

    let legacyBody: any;

    // Callback de status (sem corpo de mensagem nova)
    if (messageStatus && !from) {
      legacyBody = {
        type: "message.updated",
        message: {
          id: messageSid,
          status: messageStatus,
          error: get("ErrorCode")
            ? { code: get("ErrorCode"), description: get("ErrorMessage") || get("ErrorCode") }
            : undefined,
        },
      };
    } else if (messageStatus && from && !get("Body") && numMedia === 0) {
      // Status de mensagem outbound (Twilio inclui From/To nos callbacks)
      legacyBody = {
        type: "message.updated",
        message: {
          id: messageSid,
          status: messageStatus,
          error: get("ErrorCode")
            ? { code: get("ErrorCode"), description: get("ErrorMessage") || get("ErrorCode") }
            : undefined,
        },
      };
    } else {
      // Mensagem recebida
      let contentType = "text";
      let mediaPublicUrl: string | null = null;

      if (numMedia > 0) {
        const url = get("MediaUrl0");
        const mediaContentType = get("MediaContentType0");
        contentType = typeFromContentType(mediaContentType);
        mediaPublicUrl = await persistMedia(supabase, url, mediaContentType, messageSid);
        if (!mediaPublicUrl) {
          console.warn("Mídia recebida mas não pôde ser baixada:", url);
        }
      }

      legacyBody = {
        type: "message.created",
        message: {
          id: messageSid,
          channelId: to,
          direction: "received",
          from,
          to,
          type: contentType,
          content: {
            type: contentType,
            text: get("Body") || "",
            ...(mediaPublicUrl ? { [contentType]: { url: mediaPublicUrl } } : {}),
          },
        },
        contact: {
          msisdn: from,
          displayName: get("ProfileName") || null,
        },
      };
    }

    // Repassa para o pipeline existente (conversas, tickets, IA Sergio)
    const forward = await fetch(`${supabaseUrl}/functions/v1/messagebird-webhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${serviceKey}` },
      body: JSON.stringify(legacyBody),
    });

    if (!forward.ok) {
      console.error(`Pipeline retornou ${forward.status}: ${(await forward.text()).slice(0, 300)}`);
    }

    return twimlResponse();
  } catch (err: any) {
    console.error("❌ Erro no webhook Twilio:", err?.message);
    // Sempre 200 para o Twilio não reenviar em loop
    return twimlResponse();
  }
});
