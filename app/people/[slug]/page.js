import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getPeople, getPerson, getResearchAreas } from "@/lib/content";

export async function generateStaticParams() {
  const people = await getPeople();
  return people.map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const person = await getPerson(slug);
  if (!person) return {};
  const description = [person.name, person.role, "Centre for Economic Growth"].filter(Boolean).join(", ");
  return { title: person.name, description };
}

export default async function PersonPage({ params }) {
  const { slug } = await params;
  const person = await getPerson(slug);
  if (!person) notFound();

  const areas = (await getResearchAreas()).filter((area) => person.areas.includes(area.slug));

  return (
    <>
      <PageHeader title={person.name} trail={[{ label: "People", href: "/people" }]}>
        {person.role && <p className="lead">{person.role}</p>}
      </PageHeader>
      <section className="section section--tight">
        <div className="container profile">
          <div>
            <div className="prose">
              <p>{person.bio}</p>
            </div>
            {areas.length > 0 && (
              <ul className="chips" style={{ marginTop: "var(--space-xl)" }} aria-label="Research areas">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Link className="chip" href={`/research/${area.slug}`}>
                      {area.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
