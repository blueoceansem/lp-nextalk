import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const demoSchema = z.object({
  nome: z.string().trim().min(1).max(120),
  email: z.string().trim().max(254).email(),
  whatsapp: z.string().trim().min(1).max(40),
  loja: z.string().trim().min(1).max(120),
  plataforma: z.enum(["Shopify", "Nuvemshop", "VTEX", "Tray", "WooCommerce", "Loja Integrada", "Outra"]),
});

export const submitDemo = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => demoSchema.parse(input))
  .handler(async ({ data }) => {
    const webhook = process.env["NEXTALK_MAKE_WEBHOOK_URL"]?.trim();
    if (!webhook) {
      console.error("NEXTALK_MAKE_WEBHOOK_URL is missing");
      throw new Error("Demo delivery unavailable");
    }

    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    }).catch(() => {
      throw new Error("Demo delivery failed");
    });

    if (!response.ok) {
      console.error("Make demo webhook rejected the submission", response.status);
      throw new Error("Demo delivery failed");
    }

    return { ok: true };
  });
