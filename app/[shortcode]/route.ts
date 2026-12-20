import { redirect } from "next/navigation";
import { getLinkByCode } from "@/data/links";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[shortcode]">,
) {
  const { shortcode } = await params;
  if (
    shortcode.length > 32 ||
    !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(shortcode)
  ) {
    return new Response(null, { status: 404 });
  }

  const [link] = await getLinkByCode(shortcode.toLowerCase());
  if (!link) {
    return new Response(null, { status: 404 });
  }

  redirect(link.targetUrl);
}
