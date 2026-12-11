import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getEvent, getEvents, getResearchArea } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { getToday } from "@/lib/today";

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = await getEvent(slug);
  return event ? { title: event.title, description: event.summary ?? undefined } : {};
}

export default async function EventPage({ params }) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const area = event.area ? await getResearchArea(event.area) : null;
  const isUpcoming = !event.date || event.date >= (await getToday());
  // Only the details that are set; an undated event shows "To be announced".
  const details = [
    ["Date", event.date ? formatDate(event.date) : "To be announced"],
    ["Time", event.time],
    ["Venue", event.venue],
  ].filter(([, value]) => value);

  return (
    <>
      <PageHeader title={event.title} lead={event.summary ?? undefined} trail={[{ label: "Events", href: "/events" }]}>
        <ul className="meta">
          {event.format && <li className="meta__type">{event.format}</li>}
          {event.date && (
            <li>
              <time dateTime={event.date}>{formatDate(event.date)}</time>
            </li>
          )}
          <li>{isUpcoming ? "Upcoming" : "Event report"}</li>
        </ul>
      </PageHeader>

      <section className="section section--tight">
        <div className="container article">
          <div className="prose">
            {event.report ? (
              event.report.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <p>{isUpcoming ? "The date, venue and programme will be published here soon." : "The report for this event will be published here soon."}</p>
            )}
          </div>

          <aside className="panel">
            <h2 className="panel__title">Event details</h2>
            <dl className="facts">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              {area && (
                <div>
                  <dt>Research area</dt>
                  <dd>
                    <Link className="text-link" href={`/research/${area.slug}`}>
                      {area.title}
                    </Link>
                  </dd>
                </div>
              )}
            </dl>
            {isUpcoming &&
              (event.registrationUrl ? (
                <a className="btn btn--primary" href={event.registrationUrl}>
                  Register for this event
                </a>
              ) : (
                <>
                  <Link className="btn" href="/contact">
                    Ask about this event
                  </Link>
                  <p className="panel__note">Registration has not opened yet.</p>
                </>
              ))}
          </aside>
        </div>
      </section>
    </>
  );
}
