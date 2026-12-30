import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { getAbout, getResearchAreas } from "@/lib/content";

export const metadata = {
  title: "Research",
  description: "Explore CEG’s research on AI and frontier technologies, energy transition and sovereignty, and advanced manufacturing.",
};

export default async function ResearchPage() {
  const [about, areas] = await Promise.all([getAbout(), getResearchAreas()]);

  return (
    <>
      <PageHeader title="Research" />

      <section className="section section--tight">
        <div className="container">
          <div className="research-intro prose">
            <h2>{about.focusAreas.title}</h2>
            <p>{about.focusAreas.text}</p>
          </div>
          {areas.map((area, index) => (
            <article className="area-card" key={area.slug}>
              <span className="area-card__index" aria-hidden="true">0{index + 1}</span>
              <div>
                <h2>
                  <Link href={`/research/${area.slug}`}>{area.title}</Link>
                </h2>
                <p>{area.summary}</p>
                <Link className="link" href={`/research/${area.slug}`} aria-label={`Explore ${area.title}`}>
                  Explore this area
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
