import Link from "next/link";
import { LuCalendarDays, LuChevronDown, LuMail } from "react-icons/lu";
import { formatDate } from "@/lib/format";
import CopyEventLink from "./CopyEventLink";

export default function EventFeature({ event, email }) {
  const href = `/events/${event.slug}`;
  return (
    <article className="event-feature on-ink">
      <p className="event-feature__date">
        <LuCalendarDays aria-hidden="true" />
        {event.date ? <time dateTime={event.date}>{formatDate(event.date)}</time> : "Date to be announced"}
      </p>
      <h3><Link href={href}>{event.title}</Link></h3>
      {event.summary && <p>{event.summary}</p>}
      <details>
        <summary>Event details <LuChevronDown aria-hidden="true" /></summary>
        {event.format && <p>{event.format}</p>}
        <p>Time · {event.time || "To be announced"}</p>
        <p>Venue · {event.venue || "To be announced"}</p>
        {!event.registrationUrl && <p>Registration has not opened yet.</p>}
        <Link className="text-link" href={href}>View event page</Link>
      </details>
      <div className="actions">
        {event.registrationUrl ? (
          <a className="btn btn--primary" href={event.registrationUrl}>Register</a>
        ) : (
          <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(event.title)}`}>
            <LuMail aria-hidden="true" /> Ask about this event
          </a>
        )}
        <CopyEventLink href={href} />
      </div>
    </article>
  );
}
