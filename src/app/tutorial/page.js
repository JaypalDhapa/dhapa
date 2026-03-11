import Link from "next/link";

// Make this route fully dynamic (no build-time pre-render)
export const revalidate = 0;

const page = async () => {
  const res = await fetch("http://localhost:5000/tutorial/api/getTutorials", {
    cache: "no-store",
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
    </div>
  );
};

export default page;