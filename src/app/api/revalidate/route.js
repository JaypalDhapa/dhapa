import { revalidatePath, revalidateTag } from "next/cache";

export async function POST(req) {
  const body = await req.json();

  // Simple shared secret check so only your CMS can trigger revalidation
  if (body.secret !== "123abc") {
    return new Response(JSON.stringify({ message: "Invalid token" }), {
      status: 401,
    });
  }

  // Build paths to revalidate:
  // - Always revalidate list when anything changes
  // - Revalidate only the specific page(s) that were created/edited/deleted
  const paths = new Set(["/tutorial"]);
  const tags = new Set(["tutorials"]);

  if (body.slug) {
    // Single tutorial changed: revalidate list + that page only
    paths.add(`/tutorial/${body.slug}`);
    tags.add(`tutorial-${body.slug}`);
  }
  if (Array.isArray(body.paths) && body.paths.length) {
    body.paths.forEach((p) => paths.add(p.startsWith("/") ? p : `/tutorial/${p}`));
  }

  for (const tag of tags) {
    revalidateTag(tag);
  }
  for (const path of paths) {
    revalidatePath(path);
  }

  return Response.json({
    revalidated: true,
    paths: [...paths],
  });
}