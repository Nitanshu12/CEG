"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuPlay } from "react-icons/lu";
import { getImage } from "@/lib/images";
import { youtubeThumbnail } from "@/lib/youtube";
import Media from "./Media";
import PodcastLink from "./PodcastLink";
import PublicationCard from "./PublicationCard";
import PublicationMeta from "./PublicationMeta";

const photoOf = (publication) => publication.homeImage ?? publication.image;

// Homepage block: publication-type tabs over the newest publications.
//   Left:  the lead story.
//   Right: a list with small pictures, the same height as the lead story.
//   Below: a full-width row of picture cards, when there are enough.
// Receives its data from the page, so it never touches the content layer.
export default function HomePublications({ publications, types, areas }) {
  const [type, setType] = useState("all");

  const tabs = [{ slug: "all", label: "All" }, ...types];
  const typeLabel = (slug) => types.find((item) => item.slug === slug)?.singular;
  const areaLabel = (slug) => areas.find((item) => item.slug === slug)?.shortTitle;
  const visible = (type === "all" ? publications : publications.filter((item) => item.type === type)).slice(0, 8);
  const [lead, ...others] = visible;
  // With five or more left over, two or three go in the list and three or
  // four in the row, so the list is never much longer than the lead story.
  const list = others.length >= 5 ? others.slice(0, Math.min(3, others.length - 3)) : others;
  const cards = others.slice(list.length);

  return (
    <>
      <div className="tabs" role="group" aria-label="Filter publications by type">
        {tabs.map((tab) => (
          <button className="tab" type="button" key={tab.slug} aria-pressed={type === tab.slug} onClick={() => setType(tab.slug)}>
            {tab.label}
          </button>
        ))}
      </div>

      {type === "podcasts" && lead ? (
        <div className="home-pubs__episodes">
          {visible.map((episode) => (
            <PublicationCard key={episode.slug} publication={episode} typeLabel={typeLabel(episode.type)} />
          ))}
        </div>
      ) : lead ? (
        <>
          <div className="home-pubs">
            <article className="home-lead" data-podcast={lead.type === "podcasts" || undefined}>
              {lead.type === "podcasts" ? <PodcastLink publication={lead} /> :
                <Media image={photoOf(lead)} label={areaLabel(lead.area)} shape="wide" sizes="(min-width: 60rem) 55vw, 100vw" />}
              <div className="home-lead__panel">
                <h3>
                  <Link href={`/publications/${lead.slug}`}>{lead.title}</Link>
                </h3>
                <PublicationMeta publication={lead} typeLabel={typeLabel(lead.type)} />
                <p>{lead.summary}</p>
              </div>
            </article>

            {list.length > 0 && (
              <ul className="home-pubs__list">
                {list.map((publication) => (
                  <li key={publication.slug}>
                    <Thumb publication={publication} />
                    <div>
                      <h3 className="row-title">
                        <Link href={`/publications/${publication.slug}`}>{publication.title}</Link>
                      </h3>
                      <PublicationMeta publication={publication} typeLabel={typeLabel(publication.type)} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cards.length > 0 && (
            <div className="home-pubs__cards" style={{ "--cards": cards.length }}>
              {cards.map((publication) => (
                <PublicationCard publication={publication} typeLabel={typeLabel(publication.type)} areaLabel={areaLabel(publication.area)} image={photoOf(publication)} showSummary={false} shape={null} sizes="(min-width: 60rem) 25vw, (min-width: 40rem) 50vw, 100vw" key={publication.slug} />
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="empty">Nothing of this type has been published yet.</p>
      )}
    </>
  );
}

// The small picture in the list: the article's photo, or a podcast's own
// YouTube thumbnail. Decorative, because the title beside it says it all.
function Thumb({ publication }) {
  const podcast = publication.type === "podcasts";
  const photo = getImage(photoOf(publication));
  const src = podcast ? youtubeThumbnail(publication.source.url) : photo?.src;
  if (!src) return null;
  return (
    <span className="home-pubs__thumb" aria-hidden="true">
      <Image src={src} alt="" fill sizes="(min-width: 60rem) 12vw, 33vw" style={{ objectFit: "cover", objectPosition: photo?.position ?? "50% 50%" }} />
      {podcast && <LuPlay />}
    </span>
  );
}
