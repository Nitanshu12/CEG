import EventFeature from "@/components/EventFeature";
import HeroMotion from "@/components/HeroMotion";
import Link from "next/link";
import Media from "@/components/Media";
import HomePublications from "@/components/HomePublications";
import { LuArrowUpRight } from "react-icons/lu";
import PersonCard from "@/components/PersonCard";
import SectorSlider from "@/components/SectorSlider";
import { getAbout, getPeopleGroups, getPublications, getPublicationTypes, getResearchAreas, getUpcomingEvents, getSite } from "@/lib/content";
import { collaborationRoutes } from "@/lib/collaboration";

export default async function HomePage() {
  const [site, about, areas, publications, types, groups, [nextEvent]] = await Promise.all([getSite(), getAbout(), getResearchAreas(), getPublications(), getPublicationTypes(), getPeopleGroups(), getUpcomingEvents({ limit: 1 })]);

  const areaOptions = areas.map(({ slug, title, shortTitle }) => ({ slug, title, shortTitle }));
  const leadership = groups.find((group) => group.id === "leadership").members;
  const widerTeam = groups.filter((group) => group.id !== "leadership").flatMap((group) => group.members);

  return (
    <>
      {/* Hero */}
      <HeroMotion slider={<SectorSlider areas={areas} />}>
        <div className="container hero__inner">
          <div>
            <hr className="hero__rule" aria-hidden="true" />
            <h1>{site.tagline}</h1>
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

      {/* Latest publications: lead story with an overlapping panel, list set lower */}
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
          <div className="areas-head">
            <h2>{about.focusAreas.title}</h2>
            <div>
              <Link className="link" href="/research">
                All research areas
              </Link>
            </div>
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

      {/* Statement beside the vision */}
      <section className="section">
        <div className="container statement-row">
          <blockquote className="statement">
            <p>We approach these together rather than in silos, because the technologies India adopts, the energy it produces and the goods it makes are deeply connected.</p>
            <footer>
              From our mission.{" "}
              <Link className="text-link" href="/about#vision-mission">
                Read the vision and mission
              </Link>
            </footer>
          </blockquote>
          <div className="statement-row__aside">
            <h3>{about.vision.title}</h3>
            <p>{about.vision.text}</p>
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
            <EventFeature event={nextEvent} email={site.contact.email} />
          ) : (
            <p className="empty">No upcoming events are listed at the moment.</p>
          )}
        </div>
      </section>

      {/* Objectives: the photograph breaks out of the navy band */}
      <section className="band band--ink principles-band">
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
          <div className="principles__photo">
            <Media image="tower" shape="tall" sizes="(min-width: 60rem) 40vw, 100vw" />
            <p className="principles__tag">{site.tagline}</p>
          </div>
        </div>
      </section>

      {/* People: head on the left, leadership and the wider team on the right */}
      <section className="section">
        <div className="container home-people">
          <div className="home-people__head">
            <h2>The people behind the work</h2>
            <Link className="btn" href="/people">
              Meet the full team
            </Link>
          </div>
          <div>
            <div className="home-people__grid">
              {leadership.map((person) => (
                <PersonCard person={person} key={person.slug} />
              ))}
            </div>
            <div className="home-people__more">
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
