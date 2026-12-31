import Image from "next/image";
import { LuArrowUpRight, LuPlay } from "react-icons/lu";
import { youtubeThumbnail } from "@/lib/youtube";

// A podcast episode as its YouTube thumbnail, linking to the video. The
// thumbnail comes from YouTube itself, so adding a podcast in
// content/publications.js with its YouTube link is all that is needed.
export default function PodcastLink({ publication }) {
  const thumbnail = youtubeThumbnail(publication.source.url);
  return (
    <a className="podcast-link" href={publication.source.url} target="_blank" rel="noopener noreferrer"
      aria-label={`Watch ${publication.title} on YouTube`}>
      {thumbnail && (
        <Image className="podcast-link__thumb" src={thumbnail} alt="" fill
          sizes="(min-width: 60rem) 50vw, 100vw" />
      )}
      <span className="podcast-link__play" aria-hidden="true"><LuPlay /></span>
      <span className="podcast-link__caption">
        <span className="podcast-link__action">Watch on YouTube <LuArrowUpRight aria-hidden="true" /></span>
      </span>
    </a>
  );
}
