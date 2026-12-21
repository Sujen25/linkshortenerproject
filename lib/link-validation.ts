import { z } from "zod";

export const SLUG_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

export const RESERVED_SLUGS: readonly string[] = [
  "dashboard",
  "api",
  "sign-in",
  "sign-up",
  "_next",
];

function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

export const linkInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .regex(SLUG_PATTERN, "Slug must be 1-64 letters, numbers, - or _")
    .refine((slug) => !RESERVED_SLUGS.includes(slug.toLowerCase()), "That slug is reserved"),
  targetUrl: z.string().trim().refine(isHttpUrl, "Enter a valid http or https URL"),
});

export type LinkInput = z.infer<typeof linkInputSchema>;
