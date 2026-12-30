import { LuArrowUpRight, LuPodcast } from "react-icons/lu";

export default function PodcastLink({ publication }) {
  return (
    <a className="podcast-link" href={publication.source.url} target="_blank" rel="noopener noreferrer"
      aria-label={`Watch ${publication.title} on YouTube`}>
      <LuPodcast className="podcast-link__icon" aria-hidden="true" />
      <span>{publication.source.outlet}</span>
      <span className="podcast-link__action">Watch on YouTube <LuArrowUpRight aria-hidden="true" /></span>
    </a>
  );
}
