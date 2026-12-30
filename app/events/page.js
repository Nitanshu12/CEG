import EventFeature from "@/components/EventFeature";
import PageHeader from "@/components/PageHeader";
import EventList from "@/components/EventList";
import { getPastEvents, getSite, getUpcomingEvents } from "@/lib/content";

export const metadata = {
  title: "Events",
  description: "Upcoming CEG events and reports from past roundtables, conferences and dialogues.",
};

export default async function EventsPage() {
  const [upcoming, past, site] = await Promise.all([getUpcomingEvents(), getPastEvents(), getSite()]);

  return (
    <>
      <PageHeader title="Events" />

      <section className="section section--tight" id="upcoming">
        <div className="container split-head">
          <div>
            <h2>Upcoming events</h2>
          </div>
          <div>
            {upcoming.map((event) => (
              <EventFeature key={event.slug} event={event} email={site.contact.email} />
            ))}
            {!upcoming.length && <p className="empty">No upcoming events are listed at the moment.</p>}
          </div>
        </div>
      </section>

      {past.length > 0 && (
      <section className="section" id="reports">
        <div className="container split-head">
          <div>
            <h2>Event reports</h2>
          </div>
          <EventList events={past} linkLabel="Read report" />
        </div>
      </section>
      )}
    </>
  );
}
