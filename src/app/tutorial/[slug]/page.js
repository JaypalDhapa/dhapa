import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";

export const dynamicParams = true;
export const dynamic = "force-static";

// Return empty so we don't pre-build 100k+ pages at build time.
// Pages are generated on first request and revalidated on-demand via /api/revalidate.
export async function generateStaticParams() {
  return [];
}

const page = async ({ params }) => {
  const { slug } = await params;

  async function getTutorial(slug) {
    const res = await fetch(
      `http://localhost:5000/tutorial/api/getTutorial/${slug}`,
      {
        next: { tags: ["tutorials", `tutorial-${slug}`] },
      }
    );
    const data = await res.json();

    return data.tutorial;
  }

  const tutorial = await getTutorial(slug);

  if (!tutorial || tutorial.content == null) {
    notFound();
  }

  return (
    <div>
      <MDXRemote source={tutorial.content} />
    </div>
  );
};

export default page;