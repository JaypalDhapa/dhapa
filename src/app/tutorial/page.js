import Link from "next/link";
import Time from "@/component/Time";
// Make this route fully dynamic (no build-time pre-render)
// export const revalidate = 0;
export const dynamic = "force-static";

const page = async () => {
  const res = await fetch("http://localhost:5000/tutorial/api/getTutorials", {
    next: { tags: ["tutorials"] },
  });
  const data = await res.json();
  const tutorials = data.tutorials;

  return (
    <div>
      {tutorials.map((t) => (
        <div key={t._id}>
          <Link href={`/tutorial/${t.slug}`}>{t.slug}</Link>
        </div>
      ))}
      <Time />
    </div>
  );
};

export default page;