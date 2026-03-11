import { MDXRemote } from "next-mdx-remote/rsc";
export const dynamicParams = true;

export async function generateStaticParams() {
  const res = await fetch("http://localhost:5000/tutorial/api/getTutorials");
  const data = await res.json();

  return data.tutorials.map((t) => ({
    slug: t.slug
  }));
}

const page = async ({ params }) => {
  const { slug } = await params;

  async function getTutorial(slug) {
    const res = await fetch(
      `http://localhost:5000/tutorial/api/getTutorial/${slug}`
    );
    const data = await res.json();

    return data.tutorial;
  }

  const tutorial = await getTutorial(slug);
  return (
    <div>
      <MDXRemote source={tutorial.content} />
    </div>
  )
}

export default page