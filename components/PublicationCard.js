import Link from "next/link";
import Media from "./Media";
import PodcastLink from "./PodcastLink";
import PublicationMeta from "./PublicationMeta";

// A publication as a card: picture, title, meta line and (optionally) summary.
// Cards without dedicated artwork use the research area as a label.
export default function PublicationCard({ publication, image, typeLabel, areaLabel, showSummary = true, shape = "wide", sizes }) {
  return (
    <article className="pub-card">
      {publication.type === "podcasts" ? <PodcastLink publication={publication} /> : image ? <Media image={image} label={areaLabel} shape={shape} sizes={sizes} /> : (
        areaLabel && <p className="meta"><span className="meta__type">{areaLabel}</span></p>
      )}
      <h3 className="pub-card__title">
        <Link href={`/publications/${publication.slug}`}>{publication.title}</Link>
      </h3>
      <PublicationMeta publication={publication} typeLabel={typeLabel} />
      {showSummary && <p className="pub-card__summary">{publication.summary}</p>}
    </article>
  );
}
