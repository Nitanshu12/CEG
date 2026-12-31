// Builds an .ics calendar file for an event, so "Add to calendar" opens the
// visitor's own calendar app (iPhone, iPad, Android, Outlook, Mac). Times are
// India Standard Time. `event.time` may be "10:00" or "10:00-13:00" (24-hour);
// with no time the entry is all-day; with no end time it lasts two hours.

const IST_OFFSET_MINUTES = 330;

const pad = (n) => String(n).padStart(2, "0");
const escape = (text) => String(text).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, (c) => `\\${c}`);

// "2027-02-14" + "10:30" (IST) as a UTC stamp, e.g. "20270214T050000Z".
function utcStamp(date, time) {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d, hh, mm) - IST_OFFSET_MINUTES * 60000);
  return `${t.getUTCFullYear()}${pad(t.getUTCMonth() + 1)}${pad(t.getUTCDate())}T${pad(t.getUTCHours())}${pad(t.getUTCMinutes())}00Z`;
}

function nextDay(date) {
  const t = new Date(`${date}T00:00:00Z`);
  t.setUTCDate(t.getUTCDate() + 1);
  return t.toISOString().slice(0, 10).replace(/-/g, "");
}

export function eventToIcs(event, { url, organiser }) {
  const times = event.time?.match(/(\d{1,2}:\d{2})(?:\s*[-–]\s*(\d{1,2}:\d{2}))?/);
  let when;
  if (times) {
    const start = utcStamp(event.date, times[1]);
    const endTime = times[2] ?? `${pad(Number(times[1].split(":")[0]) + 2)}:${times[1].split(":")[1]}`;
    when = [`DTSTART:${start}`, `DTEND:${utcStamp(event.date, endTime)}`];
  } else {
    when = [`DTSTART;VALUE=DATE:${event.date.replace(/-/g, "")}`, `DTEND;VALUE=DATE:${nextDay(event.date)}`];
  }
  const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${escape(organiser)}//Events//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.slug}@ceg-events`,
    `DTSTAMP:${now}`,
    ...when,
    `SUMMARY:${escape(event.title)}`,
    event.summary && `DESCRIPTION:${escape(`${event.summary}\n\n${url}`)}`,
    !event.summary && `DESCRIPTION:${escape(url)}`,
    event.venue && `LOCATION:${escape(event.venue)}`,
    `URL:${url}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean).join("\r\n") + "\r\n";
}
