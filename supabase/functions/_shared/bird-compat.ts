// Ponte de compatibilidade: call sites legados do MessageBird → Twilio WhatsApp.
//
// Os módulos existentes (messagebird-send, send-whatsapp-template, etc.) montam
// o payload no formato Conversations API do MessageBird e chamam `birdSend()`.
// Após a migração total para o Twilio, este shim traduz esse payload para a API
// do Twilio (via Connector Gateway) e devolve uma Response no formato esperado
// (`{ id }`), evitando reescrever todos os call sites.

import { twilioSendMessage } from "./twilio.ts";

interface LegacyPayload {
  to?: string;
  from?: string;
  type?: string;
  content?: any;
}

/** Extrai variáveis do template no formato Twilio ContentVariables. */
function hsmToContentVariables(hsm: any): Record<string, string> {
  const vars: Record<string, string> = {};
  const components: any[] = Array.isArray(hsm?.components) ? hsm.components : [];
  let index = 1;

  // Ordem do Content Template Builder do Twilio: header → body → botões
  for (const comp of components) {
    if (comp?.type !== "header") continue;
    for (const param of comp.parameters || []) {
      const value = param?.text ?? param?.value ?? param?.image?.url ?? "";
      vars[String(index)] = String(value);
      index += 1;
    }
  }

  for (const comp of components) {
    if (comp?.type !== "body") continue;
    for (const param of comp.parameters || []) {
      const value = param?.text ?? param?.value ?? "";
      vars[String(index)] = String(value);
      index += 1;
    }
  }

  // Variáveis de botão continuam a sequência (padrão do Content Template Twilio)
  for (const comp of components) {
    if (comp?.type !== "button") continue;
    for (const param of comp.parameters || []) {
      const value = param?.text ?? param?.value ?? "";
      vars[String(index)] = String(value);
      index += 1;
    }
  }

  return vars;
}

function extractTextAndMedia(payload: LegacyPayload): { body?: string; mediaUrl?: string | null } {
  const c = payload.content || {};
  if (c.image) return { body: c.image.caption || c.text || undefined, mediaUrl: c.image.url || null };
  if (c.video) return { body: c.video.caption || c.text || undefined, mediaUrl: c.video.url || null };
  if (c.audio) return { body: undefined, mediaUrl: c.audio.url || null };
  if (c.file) return { body: c.file.caption || undefined, mediaUrl: c.file.url || null };
  if (c.document) return { body: c.document.caption || undefined, mediaUrl: c.document.url || null };
  return { body: typeof c.text === "string" ? c.text : c.text?.text || "", mediaUrl: null };
}

/**
 * Drop-in replacement de `fetch()` para os call sites legados.
 * - URLs do MessageBird são traduzidas e enviadas ao Twilio.
 * - Demais URLs seguem para o `fetch` nativo sem alteração.
 */
export async function birdSend(url: string | URL, init?: RequestInit): Promise<Response> {
  const urlStr = String(url);
  if (!urlStr.includes("conversations.messagebird.com")) {
    return fetch(url, init);
  }

  let payload: LegacyPayload = {};
  try {
    const raw = init?.body;
    payload = JSON.parse(
      typeof raw === "string" ? raw : new TextDecoder().decode(raw as ArrayBuffer)
    );
  } catch {
    return new Response(JSON.stringify({ error: "Payload inválido para envio Twilio" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!payload.to) {
    return new Response(JSON.stringify({ error: "Destinatário ausente" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const hsm = payload.content?.hsm;
    let result;

    if (payload.type === "hsm" || hsm) {
      const contentSid = hsm?.twilioContentSid || hsm?.contentSid || null;
      if (!contentSid) {
        const msg = `Template '${hsm?.templateName || "desconhecido"}' sem ContentSid do Twilio configurado`;
        console.error(msg);
        return new Response(JSON.stringify({ error: msg }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      result = await twilioSendMessage({
        to: payload.to,
        contentSid,
        contentVariables: hsmToContentVariables(hsm),
      });
    } else {
      const { body, mediaUrl } = extractTextAndMedia(payload);
      result = await twilioSendMessage({ to: payload.to, body, mediaUrl });
    }

    if (!result.ok) {
      return new Response(
        JSON.stringify({ error: "Twilio send failed", details: result.raw }),
        { status: result.status, headers: { "Content-Type": "application/json" } }
      );
    }

    // Formato legado: os call sites leem `result.id`
    return new Response(JSON.stringify({ id: result.sid, twilio: result.raw }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err: any) {
    console.error("Erro no envio Twilio:", err?.message);
    return new Response(JSON.stringify({ error: err?.message || "Erro no envio Twilio" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
