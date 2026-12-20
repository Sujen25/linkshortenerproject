"use server";

import { randomBytes } from "node:crypto";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  createLinkForUser,
  deleteLinkForUser,
  updateLinkForUser,
} from "@/data/links";

const createLinkSchema = z.object({
  targetUrl: z
    .string()
    .trim()
    .min(1, "Enter a destination URL.")
    .max(2048, "The destination URL is too long.")
    .url("Enter a valid URL.")
    .refine((value) => {
      const protocol = new URL(value).protocol;
      return protocol === "http:" || protocol === "https:";
    }, "Use an HTTP or HTTPS URL."),
  code: z.string().trim().max(32).refine(
    (value) => value === "" || /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(value),
    "Use letters, numbers, and internal hyphens for the short code.",
  ),
});

const updateLinkSchema = createLinkSchema.extend({
  linkId: z.number().int().positive(),
});

const deleteLinkSchema = z.object({
  linkId: z.number().int().positive(),
});

type CreateLinkInput = {
  targetUrl: string;
  code: string;
};

type CreateLinkResult =
  | { success: true }
  | { success: false; error: string };

type UpdateLinkInput = {
  linkId: number;
  targetUrl: string;
  code: string;
};

type LinkIdInput = { linkId: number };

type LinkActionResult =
  | { success: true }
  | { success: false; error: string };

function isUniqueConstraintError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "23505"
  );
}

export async function createLinkAction(input: CreateLinkInput): Promise<CreateLinkResult> {
  const parsed = createLinkSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Check the link details and try again.",
    };
  }

  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Sign in to create a link." };
  }

  const code = parsed.data.code
    ? parsed.data.code.toLowerCase()
    : randomBytes(5).toString("hex");

  try {
    await createLinkForUser(userId, code, parsed.data.targetUrl);
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return { success: false, error: "That short code is already in use." };
    }
    return { success: false, error: "Could not create the link. Please try again." };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateLinkAction(input: UpdateLinkInput): Promise<LinkActionResult> {
  const parsed = updateLinkSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Check the link details and try again.",
    };
  }

  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Sign in to update a link." };
  }

  try {
    const updated = await updateLinkForUser(
      userId,
      parsed.data.linkId,
      parsed.data.code.toLowerCase(),
      parsed.data.targetUrl,
    );
    if (updated.length === 0) {
      return { success: false, error: "This link could not be found." };
    }
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return { success: false, error: "That short code is already in use." };
    }
    return { success: false, error: "Could not update the link. Please try again." };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteLinkAction(input: LinkIdInput): Promise<LinkActionResult> {
  const parsed = deleteLinkSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Select a valid link to delete." };
  }

  const { userId } = await auth();
  if (!userId) {
    return { success: false, error: "Sign in to delete a link." };
  }

  try {
    const deleted = await deleteLinkForUser(userId, parsed.data.linkId);
    if (deleted.length === 0) {
      return { success: false, error: "This link could not be found." };
    }
  } catch {
    return { success: false, error: "Could not delete the link. Please try again." };
  }

  revalidatePath("/dashboard");
  return { success: true };
}