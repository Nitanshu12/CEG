import { getEvent, getEvents, getSite } from "@/lib/content";
import { eventToIcs } from "@/lib/calendar";

// /events/<slug>/calendar.ics: the event as a calendar file (see lib/calendar.js).
export async function generateStaticParams() {
  const events = await getEvents();
  return events.filter((event) => event.date).map((event) => ({ slug: event.slug }));
}

export async function GET(request, { params }) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event?.date) return new Response("This event has no date yet.", { status: 404 });

  const site = await getSite();
  const url = new URL(`/events/${slug}`, request.url).href;
  return new Response(eventToIcs(event, { url, organiser: site.name }), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.ics"`,
    },
  });
}
