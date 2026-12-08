import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

const regularLogo = join(process.cwd(), "public/images/gea-logo-regular.png");
const cacheControl = "public, max-age=3600, s-maxage=3600, must-revalidate";

export async function GET() {
  const image = await readFile(regularLogo);

  return new Response(new Uint8Array(image), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": cacheControl,
      // Keep Vercel from consuming s-maxage in the public Cache-Control header.
      "Vercel-CDN-Cache-Control": cacheControl,
    },
  });
}
