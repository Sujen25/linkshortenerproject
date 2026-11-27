import { sql } from "@/lib/db";

export async function GET() {
  const result = await sql`SELECT 1 AS connected`;

  if (result[0]?.connected !== 1) {
    throw new Error("Neon database connectivity check returned an unexpected result");
  }

  return Response.json({ status: "ok", database: "connected" });
}
