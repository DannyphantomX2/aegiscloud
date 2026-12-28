"use server";

import { demoSchema } from "@/lib/demoSchema";

export async function requestDemo(input: unknown) {
  const result = demoSchema.safeParse(input);
  if (!result.success) return { ok: false };

  // Demo only: log no names, emails or messages
  const { size, interest } = result.data;
  console.log("Demo request received", { size, interest });
  return { ok: true };
}
