import { NextResponse } from "next/server";
import { trainingSessions } from "@/lib/trainingData";

function formatICSDate(dateStr: string, timeStr: string): string {
  const [y, m, d] = dateStr.split("-");
  const [h, min] = timeStr.split(":");
  return `${y}${m.padStart(2, "0")}${d.padStart(2, "0")}T${h.padStart(2, "0")}${min.padStart(2, "0")}00`;
}

function escapeICS(str: string): string {
  return str.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

export async function GET() {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Julius Training Plan//DE",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Julius Trainingsplan 2026",
    "X-WR-TIMEZONE:Europe/Berlin",
    "X-WR-CALDESC:HYROX Rimini 28. Mai + MOUNTAINMAN XL 52km 26. September",
  ];

  for (const session of trainingSessions) {
    const dtstart = formatICSDate(session.date, session.time);
    const dtend = formatICSDate(session.date, session.endTime);
    const uid = `julius-training-${session.date}-${session.time.replace(":", "")}@training`;
    const description = session.details.join("\\n");

    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${uid}`);
    lines.push(`DTSTART;TZID=Europe/Berlin:${dtstart}`);
    lines.push(`DTEND;TZID=Europe/Berlin:${dtend}`);
    lines.push(`SUMMARY:${escapeICS(session.title)}`);
    lines.push(`DESCRIPTION:${escapeICS(description)}`);
    lines.push("END:VEVENT");
  }

  lines.push("END:VCALENDAR");

  const icsContent = lines.join("\r\n");

  return new NextResponse(icsContent, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="trainingsplan-julius-2026.ics"',
    },
  });
}
