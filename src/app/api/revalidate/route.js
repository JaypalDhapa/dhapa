import { revalidatePath } from "next/cache";

export async function POST(req) {
  const body = await req.json();

  // Simple shared secret check so only your CMS can trigger revalidation
  if (body.secret !== process.env.REVALIDATE_SECRET) {
    return new Response(JSON.stringify({ message: "Invalid token" }), {
      status: 401,
    });
  }

  const paths = Array.isArray(body.paths) ? body.paths : [];

  if (!paths.length) {
    return new Response(JSON.stringify({ message: "No paths provided" }), {
      status: 400,
    });
  }

  for (const path of paths) {
    // e.g. "/tutorial" or "/tutorial/some-slug"
    revalidatePath(path);
  }

  return Response.json({
    revalidated: true,
    paths,
  });
}