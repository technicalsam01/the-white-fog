import { readFile } from "node:fs/promises";
import path from "node:path";
import { canRender, legalGates, type LegalGate } from "@/config/legal";

/**
 * Serves legally gated assets from the non-public `legal-review/` folder.
 *
 * These files are deliberately NOT in /public, so they are unreachable unless
 * the matching legal gate is open (or local legal preview is on in `next dev`).
 * Only an explicit allow-list of folders and file names is served.
 */
const folders: Record<string, LegalGate> = {
  "exploded-view": legalGates.productVisualization,
  photography: legalGates.productImagery,
};

const types: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  json: "application/json",
};

const FILE = /^[a-z0-9-]+\.(webp|jpg|json)$/;

const notFound = () => new Response("Not found", { status: 404 });

export async function GET(_req: Request, ctx: RouteContext<"/legal-review/[...path]">) {
  const segments = (await ctx.params).path;
  if (segments.length !== 2) return notFound();
  const [folder, file] = segments;
  const gate = folders[folder];
  if (!gate || !canRender(gate) || !FILE.test(file)) return notFound();

  try {
    const body = await readFile(path.join(process.cwd(), "legal-review", folder, file));
    return new Response(body, {
      headers: {
        "Content-Type": types[file.split(".").pop()!],
        // Never let a CDN keep a copy of gated material.
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch {
    return notFound();
  }
}
