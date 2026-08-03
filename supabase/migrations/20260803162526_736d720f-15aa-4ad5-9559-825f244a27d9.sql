ALTER TABLE public.whatsapp_notification_templates
  ADD COLUMN IF NOT EXISTS twilio_content_sid text;