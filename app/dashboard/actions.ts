"use server";

import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { links } from "@/db/schema";
import db from "@/lib/drizzle";
import { isUniqueViolation } from "@/lib/db-errors";
import { linkInputSchema } from "@/lib/link-validation";

export type LinkFormState =
  | {
      ok: boolean;
      message?: string;
      errors?: { slug?: string[]; targetUrl?: string[] };
    }
  | undefined;

type ActionResult = { ok: boolean; message?: string };

const NOT_SIGNED_IN = "You must be signed in";
const NOT_FOUND = "Link not found";
const GENERIC_ERROR = "Something went wrong. Please try again.";

const idSchema = z.number().int().positive().max(2147483647);

function parseInput(formData: FormData) {
  return linkInputSchema.safeParse({
    slug: formData.get("slug"),
    targetUrl: formData.get("targetUrl"),
  });
}

function failure(error: unknown, action: string): LinkFormState {
  if (isUniqueViolation(error)) {
    return { ok: false, errors: { slug: ["That slug is already taken"] } };
  }
  console.error(`Failed to ${action} link`, error);
  return { ok: false, message: GENERIC_ERROR };
}

export async function createLink(_prev: LinkFormState, formData: FormData): Promise<LinkFormState> {
  const { userId } = await auth();
  if (!userId) return { ok: false, message: NOT_SIGNED_IN };

  const parsed = parseInput(formData);
  if (!parsed.success) {
    return { ok: false, errors: z.flattenError(parsed.error).fieldErrors };
  }

  try {
    await db.insert(links).values({ ...parsed.data, userId });
  } catch (error) {
    return failure(error, "create");
  }

  revalidatePath("/dashboard");
  return { ok: true };
}

export async function updateLink(
  id: number,
  _prev: LinkFormState,
  formData: FormData,
): Promise<LinkFormState> {
  const { userId } = await auth();
  if (!userId) return { ok: false, message: NOT_SIGNED_IN };

  if (!idSchema.safeParse(id).success) return { ok: false, message: NOT_FOUND };

  const parsed = parseInput(formData);
  if (!parsed.success) {
    return { ok: false, errors: z.flattenError(parsed.error).fieldErrors };
  }

  try {
    const updated = await db
      .update(links)
      .set(parsed.data)
      .where(and(eq(links.id, id), eq(links.userId, userId)))
      .returning({ id: links.id });
    if (updated.length === 0) return { ok: false, message: NOT_FOUND };
  } catch (error) {
    return failure(error, "update");
  }

  revalidatePath("/dashboard");
  return { ok: true };
}

export async function deleteLink(id: number): Promise<ActionResult> {
  const { userId } = await auth();
  if (!userId) return { ok: false, message: NOT_SIGNED_IN };

  if (!idSchema.safeParse(id).success) return { ok: false, message: NOT_FOUND };

  try {
    const deleted = await db
      .delete(links)
      .where(and(eq(links.id, id), eq(links.userId, userId)))
      .returning({ id: links.id });
    if (deleted.length === 0) return { ok: false, message: NOT_FOUND };
  } catch (error) {
    console.error("Failed to delete link", error);
    return { ok: false, message: GENERIC_ERROR };
  }

  revalidatePath("/dashboard");
  return { ok: true };
}
