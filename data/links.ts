import { and, desc, eq } from "drizzle-orm";
import { links } from "@/db/schema";
import db from "@/lib/drizzle";

export function getLinksForUser(userId: string) {
  return db
    .select()
    .from(links)
    .where(eq(links.userId, userId))
    .orderBy(desc(links.createdAt));
}

export function getLinkByCode(code: string) {
  return db
    .select({ targetUrl: links.targetUrl })
    .from(links)
    .where(eq(links.code, code))
    .limit(1);
}

export function createLinkForUser(userId: string, code: string, targetUrl: string) {
  return db
    .insert(links)
    .values({ userId, code, targetUrl })
    .returning();
}

export function updateLinkForUser(
  userId: string,
  linkId: number,
  code: string,
  targetUrl: string,
) {
  return db
    .update(links)
    .set({ code, targetUrl })
    .where(and(eq(links.id, linkId), eq(links.userId, userId)))
    .returning({ id: links.id });
}

export function deleteLinkForUser(userId: string, linkId: number) {
  return db
    .delete(links)
    .where(and(eq(links.id, linkId), eq(links.userId, userId)))
    .returning({ id: links.id });
}