import Link from "next/link";
import { dateParts } from "@/lib/format";

// A ruled list of events, each with a date block ("TBA" while the date is
// not fixed). Format, time and venue show only when they are set.
// `linkLabel` is the text of the link at the end of each row.
export default function EventList({ events, linkLabel = "Details" }) {
  if (events.length === 0) {
    return <p className="empty">No events are listed at the moment. Please check back soon.</p>;
  }

  return (
    <ul className="event-list">
      {events.map((event) => {
        const date = event.date && dateParts(event.date);
        const meta = [event.format, event.time, event.venue].filter(Boolean);
        return (
          <li className="event-row" key={event.slug}>
            {date ? (
              <time className="date-block" dateTime={event.date}>
                <span className="date-block__day">{date.day}</span>
                <span className="date-block__month">
                  {date.month} {date.year}
                </span>
              </time>
            ) : (
              <p className="date-block">
                <span className="date-block__day">TBA</span>
                <span className="date-block__month">Date to follow</span>
              </p>
            )}
            <div>
              <h3 className="row-title">
                <Link href={`/events/${event.slug}`}>{event.title}</Link>
              </h3>
              {meta.length > 0 && (
                <ul className="meta">
                  {event.format && <li className="meta__type">{event.format}</li>}
                  {event.time && <li>{event.time}</li>}
                  {event.venue && <li>{event.venue}</li>}
                </ul>
              )}
            </div>
            <Link className="link" href={`/events/${event.slug}`} aria-label={`${linkLabel}: ${event.title}`}>
              {linkLabel}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
