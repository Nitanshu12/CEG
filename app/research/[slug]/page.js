import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PublicationCard from "@/components/PublicationCard";
import { getPublications, getPublicationTypes, getResearchArea, getResearchAreas } from "@/lib/content";

export async function generateStaticParams() {
  const areas = await getResearchAreas();
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const area = await getResearchArea(slug);
  return area ? { title: area.title, description: area.summary } : {};
}

export default async function ResearchAreaPage({ params }) {
  const { slug } = await params;
  const area = await getResearchArea(slug);
  if (!area) notFound();

  const [publications, types] = await Promise.all([getPublications({ area: slug, limit: 3 }), getPublicationTypes()]);
  const typeLabel = (typeSlug) => types.find((type) => type.slug === typeSlug)?.singular;

  return (
    <>
      <PageHeader title={area.title} trail={[{ label: "Research", href: "/research" }]} />

      <section className="section section--tight">
        <div className="container">
          <div className="split-head">
            <p className="statement__lead">{area.summary}</p>
            <div className="prose">
              {area.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>

      {publications.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>Publications in this area</h2>
              <Link className="link" href="/publications">
                View all publications
              </Link>
            </div>
            <div className="card-grid">
              {publications.map((publication) => (
                <PublicationCard publication={publication} typeLabel={typeLabel(publication.type)} areaLabel={area.shortTitle} key={publication.slug} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
