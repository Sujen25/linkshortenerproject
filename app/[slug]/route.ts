import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";

import { links } from "@/db/schema";
import db from "@/lib/drizzle";

const SLUG_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

function notFound() {
  return new NextResponse("Not found", { status: 404 });
}

function parseRedirectTarget(value: string): URL | null {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

export async function GET(_request: NextRequest, ctx: RouteContext<"/[slug]">) {
  const { slug } = await ctx.params;

  if (!SLUG_PATTERN.test(slug)) {
    return notFound();
  }

  let targetUrl: string | undefined;

  try {
    const [link] = await db
      .select({ targetUrl: links.targetUrl })
      .from(links)
      .where(eq(links.slug, slug))
      .limit(1);
    targetUrl = link?.targetUrl;
  } catch (error) {
    console.error("Failed to look up short link", error);
    return new NextResponse("Something went wrong", { status: 500 });
  }

  const target = targetUrl ? parseRedirectTarget(targetUrl) : null;

  if (!target) {
    return notFound();
  }

  return NextResponse.redirect(target, 307);
}
