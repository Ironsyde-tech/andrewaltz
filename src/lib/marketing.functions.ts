import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const ConsultationSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(50).optional().or(z.literal("")).transform((v) => v || undefined),
  jurisdiction: z.string().trim().max(120).optional().or(z.literal("")).transform((v) => v || undefined),
  matterType: z.string().trim().max(120).optional().or(z.literal("")).transform((v) => v || undefined),
  message: z.string().trim().min(10).max(4000),
});

export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => ConsultationSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("consultation_requests").insert({
      full_name: data.fullName,
      email: data.email,
      phone: data.phone ?? null,
      jurisdiction: data.jurisdiction ?? null,
      matter_type: data.matterType ?? null,
      message: data.message,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const NewsletterSchema = z.object({
  email: z.string().trim().email().max(255),
});

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => NewsletterSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("newsletter_subscribers")
      .upsert({ email: data.email, unsubscribed_at: null }, { onConflict: "email" });
    if (error) throw new Error(error.message);
    return { ok: true };
  });
