import Image from "next/image";
import Link from "next/link";
import Media from "@/components/Media";
import HomePublications from "@/components/HomePublications";
import PublicationMeta from "@/components/PublicationMeta";
import { LuArrowUpRight } from "react-icons/lu";
import PersonCard from "@/components/PersonCard";
import SectorSlider from "@/components/SectorSlider";
import { getAbout, getPeopleGroups, getPublications, getPublicationTypes, getResearchAreas, getSite } from "@/lib/content";
import { getImage } from "@/lib/images";

// The routes listed in the "Work with CEG" panel; each links to /work-with-us.
const collaborationRoutes = ["Research partnerships", "Events and dialogue", "Fellowships and careers", "Internships"];

// The one event announced on the homepage (hero panel and events section).
// Only the title is shown; add a date and venue here when they are fixed.
const HOME_EVENT = { title: "The Inaugural Launch of CEG", href: "/events/inaugural-launch-of-ceg" };

// The image key (from content/images.js) used behind the hero.
const HERO_IMAGE = "readingRoom";

export default async function HomePage() {
  const [site, about, areas, publications, types, groups] = await Promise.all([getSite(), getAbout(), getResearchAreas(), getPublications(), getPublicationTypes(), getPeopleGroups()]);

  const areaOptions = areas.map(({ slug, title, shortTitle }) => ({ slug, title, shortTitle }));
  const typeLabel = (slug) => types.find((type) => type.slug === slug)?.singular;
  const leadership = groups.find((group) => group.id === "leadership").members;
  const widerTeam = groups.filter((group) => group.id !== "leadership").flatMap((group) => group.members);

  // The hero panel shows the newest featured brief or report and the next
  // event. That publication is left out of the "Latest" list below it.
  const featured = publications.find((item) => item.featured && item.type === "briefs-reports") ?? publications[0];
  const latest = publications.filter((item) => item.slug !== featured.slug);
  const heroImage = getImage(HERO_IMAGE);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <figure className="hero__bg" data-slot="hero">
          <Image src={heroImage.src} alt="" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: heroImage.position ?? "50% 50%" }} />
        </figure>
        <div className="hero__scrim" aria-hidden="true" />

        <div className="container hero__inner">
          <div>
            <hr className="hero__rule" aria-hidden="true" />
            <h1>{site.tagline}</h1>
            <p className="lead">An independent policy think tank committed to advancing India&apos;s national interest.</p>
            <div className="actions">
              <Link className="btn btn--primary" href="/research">
                Explore our research
              </Link>
              <Link className="btn" href="/work-with-us">
                Work with us
              </Link>
            </div>
          </div>

          <aside className="hero__sheet" aria-label="Next event and featured publication">
            <div className="hero__sheet-item">
              <p className="hero__sheet-label">Upcoming event</p>
              <h2 className="row-title">
                <Link href={HOME_EVENT.href}>{HOME_EVENT.title}</Link>
              </h2>
            </div>

            <div className="hero__sheet-item">
              <h2 className="row-title">
                <Link href={`/publications/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <PublicationMeta publication={featured} typeLabel={typeLabel(featured.type)} />
              <p>{featured.summary}</p>
            </div>

            <div className="hero__sheet-foot">
              <Link className="link" href="/events">
                All events
              </Link>
              <Link className="link" href="/publications">
                All publications
              </Link>
            </div>
          </aside>
        </div>

        <SectorSlider areas={areas} />
      </section>

      {/* Latest publications: lead story with an overlapping panel, list set lower */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Latest from CEG</h2>
            <Link className="link" href="/publications">
              View all publications
            </Link>
          </div>
          <HomePublications publications={latest} types={types} areas={areaOptions} />
        </div>
      </section>

      {/* Research areas: staggered picture tiles */}
      <section className="band">
        <div className="container">
          <div className="areas-head">
            <h2>Eight research areas, one growth agenda</h2>
            <div>
              <p className="lead">{about.focusAreas.text}</p>
              <Link className="link" href="/research">
                All research areas
              </Link>
            </div>
          </div>
          <ul className="area-grid">
            {areas.map((area) => (
              <li key={area.slug}>
                <Link className="area-tile" href={`/research/${area.slug}`}>
                  <Media image={area.image} label={area.shortTitle} sizes="(min-width: 60rem) 55vw, 100vw" />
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
            <p>We approach these areas together rather than in silos, because the most consequential policy questions cut across sectors.</p>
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

      {/* Events: the one announced event as a navy card */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Events</h2>
            <Link className="link" href="/events">
              All events
            </Link>
          </div>
          <article className="event-feature event-feature--solo on-ink">
            <h3>
              <Link href={HOME_EVENT.href}>{HOME_EVENT.title}</Link>
            </h3>
          </article>
        </div>
      </section>

      {/* Guiding principles: the photograph breaks out of the navy band */}
      <section className="band band--ink principles-band">
        <div className="container principles">
          <div>
            <h2>Research, advocacy, impact</h2>
            <dl className="principles__list">
              {about.principles.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.short}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn" href="/about">
              About CEG
            </Link>
          </div>
          <div className="principles__photo">
            <Media image="studyHall" shape="tall" sizes="(min-width: 60rem) 40vw, 100vw" />
            <p className="principles__tag">{site.tagline}</p>
          </div>
        </div>
      </section>

      {/* People: head on the left, staggered portraits and the wider team on the right */}
      <section className="section">
        <div className="container home-people">
          <div className="home-people__head">
            <h2>The people behind the work</h2>
            <p className="lead">Academicians, technologists, industry leaders, former officials and policymakers on a common platform.</p>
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
              <p className="lead">We partner with governments, regulators, industry and research institutions.</p>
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
              {collaborationRoutes.map((route) => (
                <li key={route}>
                  <Link href="/work-with-us">
                    {route}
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
