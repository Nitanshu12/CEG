import { Fragment } from "react";
import EventFeature from "@/components/EventFeature";
import HeroMotion from "@/components/HeroMotion";
import Link from "next/link";
import Media from "@/components/Media";
import HomePublications from "@/components/HomePublications";
import { LuArrowUpRight } from "react-icons/lu";
import PersonCard from "@/components/PersonCard";
import { getAbout, getPeopleGroups, getPublications, getPublicationTypes, getResearchAreas, getUpcomingEvents, getSite } from "@/lib/content";
import { collaborationRoutes } from "@/lib/collaboration";
import { getImage } from "@/lib/images";

// The hero slideshow: frontier science at Hanle (Ladakh), hydropower on the
// Dikchu (Sikkim) and the Temi tea garden (Sikkim). One photo per research
// area: the area's slug, then an image key from content/images.js.
const HERO_PHOTOS = {
  "ai-frontier-technologies": "heroTechnology",
  energy: "heroEnergy",
  "advanced-manufacturing": "heroManufacturing",
};

// The objectives photos: CEG's three research areas and its Himalayan focus.
const OBJECTIVE_PHOTOS = [
  "objTechnology", // Hanle Observatory, Ladakh
  "objEnergy", // Tehri Dam, Uttarakhand
  "objManufacturing", // tea factory, Darjeeling
  "objHimalaya", // mountain highway, Himachal
];

export default async function HomePage() {
  const [site, about, areas, publications, types, groups, [nextEvent]] = await Promise.all([getSite(), getAbout(), getResearchAreas(), getPublications(), getPublicationTypes(), getPeopleGroups(), getUpcomingEvents({ limit: 1 })]);

  const areaOptions = areas.map(({ slug, title, shortTitle }) => ({ slug, title, shortTitle }));
  const heroSlides = areas
    .filter((area) => HERO_PHOTOS[area.slug])
    .map((area) => {
      const { src, position, footroom } = getImage(HERO_PHOTOS[area.slug]);
      return { src, position, footroom, title: area.title, href: `/research/${area.slug}` };
    });
  // The first sentence of the vision, and the rest of it
  const [visionLead, visionRest] = about.vision.text.split(/(?<=\.)\s+(.*)/s);
  const leadership = groups.find((group) => group.id === "leadership").members;
  const widerTeam = groups.filter((group) => group.id !== "leadership").flatMap((group) => group.members);

  return (
    <>
      {/* Hero */}
      <HeroMotion slides={heroSlides}>
        <div className="container hero__inner">
          <div>
            <hr className="hero__rule" aria-hidden="true" />
            <h1>
              {/* Each word rises into place on its own */}
              {site.tagline.split(" ").map((word, index) => (
                <Fragment key={word}>
                  {index > 0 && " "}
                  <span className="hero__word">
                    <span style={{ "--word": index }}>{word}</span>
                  </span>
                </Fragment>
              ))}
            </h1>
            <div className="actions">
              <Link className="btn btn--primary" href="/research">
                Explore
              </Link>
              <Link className="btn" href="/work-with-us">
                Work with us
              </Link>
            </div>
          </div>
        </div>
      </HeroMotion>

      {/* Latest publications: lead story, a list beside it, a row of cards below */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Latest from CEG</h2>
            <Link className="link" href="/publications">
              View all publications
            </Link>
          </div>
          <HomePublications publications={publications} types={types} areas={areaOptions} />
        </div>
      </section>

      {/* Research areas: picture tiles */}
      <section className="band">
        <div className="container">
          <div className="section-head">
            <h2>{about.focusAreas.title}</h2>
            <Link className="link" href="/research">
              All research areas
            </Link>
          </div>
          <ul className="area-grid">
            {areas.map((area) => (
              <li key={area.slug}>
                <Link className="area-tile" href={`/research/${area.slug}`}>
                  <Media image={area.image} label={area.shortTitle} sizes="(min-width: 60rem) 33vw, 100vw" />
                  <div className="area-tile__plate">
                    <h3>{area.title}</h3>
                    <p>{area.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision: its first sentence set large, with a link to the full text */}
      <section className="section">
        <div className="container split-head">
          <div className="split-head__title">
            <h2>{about.vision.title}</h2>
            <Link className="btn" href="/about#vision-mission">
              Read the vision and mission
            </Link>
          </div>
          <div className="statement">
            <p className="statement__lead">{visionLead}</p>
            <p>{visionRest}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Events</h2>
            <Link className="link" href="/events">All events</Link>
          </div>
          {nextEvent ? (
            <EventFeature event={nextEvent} />
          ) : (
            <p className="empty">No upcoming events are listed at the moment.</p>
          )}
        </div>
      </section>

      {/* Objectives: the four photos run the full height of the list */}
      <section className="band band--ink">
        <div className="container principles">
          <div>
            <h2>{about.objectives.title}</h2>
            <dl className="principles__list">
              {about.objectives.items.slice(0, 4).map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn" href="/about#objectives">
              All objectives
            </Link>
          </div>
          <ul className="principles__mosaic">
            {OBJECTIVE_PHOTOS.map((image) => (
              <li key={image}>
                <Media image={image} shape="tall" sizes="(min-width: 60rem) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* People: head on the left, leadership and the wider team on the right */}
      <section className="section">
        <div className="container split-head">
          <div className="split-head__title">
            <h2>The people behind the work</h2>
            <Link className="btn" href="/people">
              Meet the full team
            </Link>
          </div>
          <div>
            <div className="home-people__row">
              <h3>Leadership</h3>
              <div className="home-people__grid">
                {leadership.map((person) => (
                  <PersonCard person={person} key={person.slug} />
                ))}
              </div>
            </div>
            <div className="home-people__row">
              <h3>Fellows</h3>
              <ul className="chips">
                {widerTeam.map((person) => (
                  <li key={person.slug}>
                    <Link className="chip" href={`/people/${person.slug}`}>
                      {person.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Collaborate: a panel with the ways to work with CEG rising out of it */}
      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Work with CEG</h2>
              <div className="actions">
                <Link className="btn btn--primary" href="/work-with-us">
                  Ways to collaborate
                </Link>
                <Link className="btn" href="/contact">
                  Contact us
                </Link>
              </div>
            </div>
            <ul className="cta-panel__ways">
              {collaborationRoutes.map(({ id, title }) => (
                <li key={id}>
                    <Link href={`/work-with-us#${id}`}>
                      {title}
                    <LuArrowUpRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
