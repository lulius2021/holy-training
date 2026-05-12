"use client";

import { useState } from "react";
import { trainingSessions, phases, TrainingSession } from "@/lib/trainingData";

const TYPE_CONFIG: Record<
  TrainingSession["type"],
  { bg: string; border: string; icon: string; label: string }
> = {
  run: {
    bg: "bg-green-100",
    border: "border-green-400",
    icon: "🏃",
    label: "Lauf",
  },
  gym: {
    bg: "bg-blue-100",
    border: "border-blue-400",
    icon: "🏋️",
    label: "Gym",
  },
  bike: {
    bg: "bg-yellow-100",
    border: "border-yellow-400",
    icon: "🚴",
    label: "Rad",
  },
  race: {
    bg: "bg-red-100",
    border: "border-red-500",
    icon: "🏁",
    label: "Race",
  },
  rest: {
    bg: "bg-gray-100",
    border: "border-gray-300",
    icon: "😴",
    label: "Ruhe",
  },
  travel: {
    bg: "bg-purple-100",
    border: "border-purple-400",
    icon: "✈️",
    label: "Reise",
  },
};

const PHASE_COLORS: Record<string, string> = {
  phase0: "bg-blue-500",
  phase1: "bg-green-500",
  phase2: "bg-yellow-500",
  phase3: "bg-orange-500",
  phase4: "bg-red-500",
  phase5: "bg-purple-500",
};

const DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const MONTHS = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];

function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d;
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function toDateStr(date: Date): string {
  return date.toISOString().split("T")[0];
}

function getPhaseForDate(dateStr: string): string | null {
  for (const phase of phases) {
    if (dateStr >= phase.start && dateStr <= phase.end) return phase.id;
  }
  return null;
}

export default function CalendarTab() {
  const today = new Date("2026-05-12");
  const [currentMonday, setCurrentMonday] = useState<Date>(getMonday(today));
  const [selectedSession, setSelectedSession] =
    useState<TrainingSession | null>(null);

  const weekDates = Array.from({ length: 7 }, (_, i) =>
    addDays(currentMonday, i)
  );

  const sessionsByDate: Record<string, TrainingSession[]> = {};
  for (const session of trainingSessions) {
    if (!sessionsByDate[session.date]) sessionsByDate[session.date] = [];
    sessionsByDate[session.date].push(session);
  }

  const prevWeek = () => setCurrentMonday((d) => addDays(d, -7));
  const nextWeek = () => setCurrentMonday((d) => addDays(d, 7));
  const goToToday = () => setCurrentMonday(getMonday(today));

  const weekLabel = `${weekDates[0].getDate()}. ${MONTHS[weekDates[0].getMonth()]} – ${weekDates[6].getDate()}. ${MONTHS[weekDates[6].getMonth()]} ${weekDates[6].getFullYear()}`;

  return (
    <div className="space-y-4">
      {/* Apple Calendar Integration Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-4 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="font-bold text-lg">📅 Apple Kalender Integration</div>
          <div className="text-blue-100 text-sm mt-0.5">
            Abonniere alle Trainingseinheiten direkt in deinem Apple Kalender
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <a
            href="/api/calendar"
            className="bg-white text-blue-700 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-blue-50 transition-colors whitespace-nowrap"
          >
            ⬇️ .ics herunterladen
          </a>
          <a
            href="webcal://localhost:3000/api/calendar"
            className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-blue-400 transition-colors border border-blue-400 whitespace-nowrap"
          >
            📲 In Kalender öffnen
          </a>
        </div>
      </div>

      {/* Phase Legend */}
      <div className="flex flex-wrap gap-2">
        {phases.map((p) => (
          <div key={p.id} className="flex items-center gap-1.5 text-xs">
            <div
              className={`w-3 h-3 rounded-full ${PHASE_COLORS[p.id]}`}
            />
            <span className="text-gray-600">{p.name.replace("Phase ", "P").split(":")[0]}</span>
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-xs ml-2">
          {Object.entries(TYPE_CONFIG).map(([key, val]) => (
            <span key={key} className="flex items-center gap-1">
              <span>{val.icon}</span>
              <span className="text-gray-500">{val.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Week Navigation */}
      <div className="flex items-center justify-between bg-white rounded-xl border border-gray-200 px-4 py-3">
        <button
          onClick={prevWeek}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ←
        </button>
        <div className="text-center">
          <div className="font-semibold text-gray-800">{weekLabel}</div>
          {(() => {
            const phaseId = getPhaseForDate(toDateStr(weekDates[0]));
            const phase = phases.find((p) => p.id === phaseId);
            return phase ? (
              <div
                className={`text-xs mt-0.5 px-2 py-0.5 rounded-full inline-block text-white ${PHASE_COLORS[phase.id]}`}
              >
                {phase.name}
              </div>
            ) : null;
          })()}
        </div>
        <div className="flex gap-2">
          <button
            onClick={goToToday}
            className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
          >
            Heute
          </button>
          <button
            onClick={nextWeek}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            →
          </button>
        </div>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {weekDates.map((date, i) => {
          const dateStr = toDateStr(date);
          const sessions = sessionsByDate[dateStr] || [];
          const isToday = dateStr === toDateStr(today);
          const phaseId = getPhaseForDate(dateStr);
          const phaseColor = phaseId ? PHASE_COLORS[phaseId] : null;

          return (
            <div
              key={i}
              className={`rounded-xl border ${
                isToday
                  ? "border-blue-400 bg-blue-50 shadow-md"
                  : "border-gray-200 bg-white"
              } min-h-[120px] flex flex-col`}
            >
              {/* Day header */}
              <div
                className={`px-2 py-1.5 rounded-t-xl flex items-center justify-between ${
                  isToday ? "bg-blue-500 text-white" : "bg-gray-50"
                }`}
              >
                <span className={`text-xs font-semibold ${isToday ? "text-white" : "text-gray-500"}`}>
                  {DAYS[i]}
                </span>
                <span
                  className={`text-sm font-bold ${isToday ? "text-white" : "text-gray-700"}`}
                >
                  {date.getDate()}
                </span>
              </div>

              {/* Phase indicator line */}
              {phaseColor && (
                <div className={`h-0.5 ${phaseColor} mx-2`} />
              )}

              {/* Sessions */}
              <div className="flex-1 p-1 space-y-1 overflow-hidden">
                {sessions.length === 0 && (
                  <div className="text-center text-gray-300 text-xs mt-3">—</div>
                )}
                {sessions.map((session, si) => {
                  const cfg = TYPE_CONFIG[session.type];
                  return (
                    <button
                      key={si}
                      onClick={() =>
                        setSelectedSession(
                          selectedSession === session ? null : session
                        )
                      }
                      className={`w-full text-left text-xs px-1.5 py-1 rounded-lg border-l-2 ${cfg.bg} ${cfg.border} hover:opacity-80 transition-opacity`}
                    >
                      <div className="flex items-center gap-1">
                        <span>{cfg.icon}</span>
                        <span className="font-medium text-gray-700 leading-tight truncate">
                          {session.time !== "00:00" ? session.time + " " : ""}
                          {session.title.replace(/[🏁🏔️]/g, "").trim()}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Session Detail Panel */}
      {selectedSession && (
        <div
          className={`rounded-xl border-l-4 p-4 ${
            TYPE_CONFIG[selectedSession.type].bg
          } ${TYPE_CONFIG[selectedSession.type].border}`}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl">
                  {TYPE_CONFIG[selectedSession.type].icon}
                </span>
                <h3 className="font-bold text-gray-900 text-lg">
                  {selectedSession.title}
                </h3>
              </div>
              <div className="text-sm text-gray-500 mt-0.5">
                {selectedSession.date} · {selectedSession.time}–{selectedSession.endTime} Uhr
              </div>
            </div>
            <button
              onClick={() => setSelectedSession(null)}
              className="text-gray-400 hover:text-gray-600 text-xl"
            >
              ×
            </button>
          </div>
          <ul className="mt-3 space-y-1">
            {selectedSession.details.map((d, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-gray-400 mt-0.5">•</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          {selectedSession.type === "race" && (
            <div className="mt-3 bg-white/60 rounded-lg px-3 py-2 text-xs font-medium text-red-700">
              🏁 RACE DAY — alles geben!
            </div>
          )}
        </div>
      )}

      {/* Month Overview */}
      <MonthOverview sessionsByDate={sessionsByDate} today={toDateStr(today)} />
    </div>
  );
}

function MonthOverview({
  sessionsByDate,
  today,
}: {
  sessionsByDate: Record<string, TrainingSession[]>;
  today: string;
}) {
  const [month, setMonth] = useState(4); // May = index 4
  const [year] = useState(2026);

  const MONTH_NAMES = [
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember",
  ];

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startDow = (firstDay.getDay() + 6) % 7; // Monday = 0

  const cells: (Date | null)[] = [
    ...Array(startDow).fill(null),
    ...Array.from({ length: lastDay.getDate() }, (_, i) => new Date(year, month, i + 1)),
  ];

  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => setMonth((m) => Math.max(0, m - 1))}
          className="p-1.5 hover:bg-gray-100 rounded-lg"
        >
          ←
        </button>
        <h3 className="font-bold text-gray-800">
          {MONTH_NAMES[month]} {year}
        </h3>
        <button
          onClick={() => setMonth((m) => Math.min(11, m + 1))}
          className="p-1.5 hover:bg-gray-100 rounded-lg"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center">
        {DAYS.map((d) => (
          <div key={d} className="text-xs font-semibold text-gray-400 pb-1">
            {d}
          </div>
        ))}
        {cells.map((date, i) => {
          if (!date) return <div key={i} />;
          const ds = toDateStr(date);
          const sessions = sessionsByDate[ds] || [];
          const isToday = ds === today;
          const phaseId = getPhaseForDate(ds);
          const hasRace = sessions.some((s) => s.type === "race");

          return (
            <div
              key={i}
              className={`relative rounded-lg p-1 min-h-[44px] ${
                isToday
                  ? "ring-2 ring-blue-500 bg-blue-50"
                  : "hover:bg-gray-50"
              } ${hasRace ? "bg-red-50" : ""}`}
            >
              <div
                className={`text-xs font-medium mb-0.5 ${
                  isToday ? "text-blue-600" : "text-gray-600"
                }`}
              >
                {date.getDate()}
              </div>
              {phaseId && (
                <div
                  className={`absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full ${PHASE_COLORS[phaseId]}`}
                />
              )}
              <div className="flex flex-wrap gap-0.5">
                {sessions.slice(0, 3).map((s, si) => (
                  <span
                    key={si}
                    className="text-[9px]"
                    title={s.title}
                  >
                    {TYPE_CONFIG[s.type].icon}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
