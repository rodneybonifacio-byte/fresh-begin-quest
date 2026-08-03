// Camada de transporte Twilio WhatsApp (via Lovable Connector Gateway).
//
// O gateway já injeta autenticação e o prefixo /2010-04-01/Accounts/{AccountSid},
// então os paths aqui são relativos (ex.: "/Messages.json").

const GATEWAY_URL = "https://connector-gateway.lovable.dev/twilio";

export function twilioHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const lovableKey = Deno.env.get("LOVABLE_API_KEY");
  const twilioKey = Deno.env.get("TWILIO_API_KEY");
  if (!lovableKey) throw new Error("LOVABLE_API_KEY não configurada");
  if (!twilioKey) throw new Error("TWILIO_API_KEY não configurada (conecte o Twilio)");
  return {
    Authorization: `Bearer ${lovableKey}`,
    "X-Connection-Api-Key": twilioKey,
    ...extra,
  };
}

/** Número WhatsApp remetente configurado (E.164, sem prefixo whatsapp:). */
export function twilioFromNumber(): string {
  const raw = Deno.env.get("TWILIO_WHATSAPP_FROM") || "";
  const digits = raw.replace(/\D/g, "");
  if (!digits) {
    throw new Error(
      "TWILIO_WHATSAPP_FROM não configurado. Cadastre o número WhatsApp aprovado no Twilio."
    );
  }
  return `+${digits}`;
}

export function toWhatsAppAddress(phone: string): string {
  const digits = String(phone).replace(/\D/g, "");
  return `whatsapp:+${digits}`;
}

export interface TwilioSendOptions {
  to: string;
  body?: string;
  mediaUrl?: string | null;
  /** Content Template SID (HXxxxx) para mensagens de template/HSM. */
  contentSid?: string | null;
  /** Variáveis do template no formato { "1": "valor" }. */
  contentVariables?: Record<string, string> | null;
  statusCallback?: string | null;
}

export interface TwilioSendResult {
  ok: boolean;
  status: number;
  sid?: string;
  raw: any;
  rawText: string;
}

/** Envia mensagem WhatsApp pela API do Twilio via gateway. */
export async function twilioSendMessage(opts: TwilioSendOptions): Promise<TwilioSendResult> {
  const form = new URLSearchParams();
  form.set("To", toWhatsAppAddress(opts.to));
  form.set("From", toWhatsAppAddress(twilioFromNumber()));

  if (opts.contentSid) {
    form.set("ContentSid", opts.contentSid);
    if (opts.contentVariables && Object.keys(opts.contentVariables).length > 0) {
      form.set("ContentVariables", JSON.stringify(opts.contentVariables));
    }
  } else {
    if (opts.body) form.set("Body", opts.body);
    if (opts.mediaUrl) form.set("MediaUrl", opts.mediaUrl);
  }

  if (opts.statusCallback) form.set("StatusCallback", opts.statusCallback);

  const resp = await fetch(`${GATEWAY_URL}/Messages.json`, {
    method: "POST",
    headers: twilioHeaders({ "Content-Type": "application/x-www-form-urlencoded" }),
    body: form,
  });

  const rawText = await resp.text();
  let raw: any = {};
  try {
    raw = JSON.parse(rawText);
  } catch {
    raw = { message: rawText };
  }

  if (!resp.ok) {
    console.error(`[Twilio ${resp.status}] send falhou: ${rawText.slice(0, 500)}`);
  }

  return { ok: resp.ok, status: resp.status, sid: raw?.sid, raw, rawText };
}

/**
 * Baixa mídia recebida do Twilio (URL protegida) através do gateway.
 * Aceita a MediaUrl completa do webhook ou o path relativo.
 */
export async function twilioFetchMedia(mediaUrl: string): Promise<{ bytes: Uint8Array; contentType: string } | null> {
  try {
    // Remove host e prefixo /2010-04-01/Accounts/{sid} — o gateway reinsere.
    const path = mediaUrl
      .replace(/^https?:\/\/[^/]+/, "")
      .replace(/^\/2010-04-01\/Accounts\/AC[a-f0-9]+/i, "");

    const resp = await fetch(`${GATEWAY_URL}${path}`, {
      method: "GET",
      headers: twilioHeaders(),
      redirect: "follow",
    });

    if (!resp.ok) {
      console.error(`[Twilio ${resp.status}] download de mídia falhou: ${(await resp.text()).slice(0, 300)}`);
      return null;
    }

    const contentType = resp.headers.get("content-type") || "application/octet-stream";
    const bytes = new Uint8Array(await resp.arrayBuffer());
    return { bytes, contentType };
  } catch (err) {
    console.error("Erro ao baixar mídia do Twilio:", (err as any)?.message);
    return null;
  }
}
