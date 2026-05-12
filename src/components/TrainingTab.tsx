"use client";

import { useState } from "react";
import {
  gymWorkouts,
  benchPressProgression,
  phases,
  trainingSessions,
} from "@/lib/trainingData";

const PHASE_COLORS: Record<string, { bg: string; text: string; badge: string }> = {
  phase0: { bg: "bg-blue-50", text: "text-blue-800", badge: "bg-blue-500" },
  phase1: { bg: "bg-green-50", text: "text-green-800", badge: "bg-green-500" },
  phase2: { bg: "bg-yellow-50", text: "text-yellow-800", badge: "bg-yellow-500" },
  phase3: { bg: "bg-orange-50", text: "text-orange-800", badge: "bg-orange-500" },
  phase4: { bg: "bg-red-50", text: "text-red-800", badge: "bg-red-500" },
  phase5: { bg: "bg-purple-50", text: "text-purple-800", badge: "bg-purple-500" },
};

export default function TrainingTab() {
  const [activeSection, setActiveSection] = useState<"gym" | "runs" | "bench">("gym");

  return (
    <div className="space-y-4">
      <div className="flex gap-2 bg-gray-100 rounded-xl p-1">
        {[
          { id: "gym" as const, label: "🏋️ Gym Splits" },
          { id: "runs" as const, label: "🏃 Lauf-Einheiten" },
          { id: "bench" as const, label: "📈 Bankdrücken Progression" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
              activeSection === tab.id
                ? "bg-white shadow text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeSection === "gym" && <GymSection />}
      {activeSection === "runs" && <RunSection />}
      {activeSection === "bench" && <BenchSection />}
    </div>
  );
}

function GymSection() {
  const [activeWorkout, setActiveWorkout] = useState("upperA");

  const workout = gymWorkouts.find((w) => w.id === activeWorkout)!;

  return (
    <div className="space-y-4">
      {/* Workout Selector */}
      <div className="flex gap-2">
        {gymWorkouts.map((w) => (
          <button
            key={w.id}
            onClick={() => setActiveWorkout(w.id)}
            className={`flex-1 py-2.5 px-3 rounded-xl text-sm font-semibold border transition-all ${
              activeWorkout === w.id
                ? "bg-blue-600 text-white border-blue-600 shadow-md"
                : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
            }`}
          >
            <div>{w.shortName}</div>
            <div
              className={`text-xs font-normal mt-0.5 ${
                activeWorkout === w.id ? "text-blue-100" : "text-gray-400"
              }`}
            >
              {w.dayOfWeek} {w.time}
            </div>
          </button>
        ))}
      </div>

      {/* Workout Details */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-white">
          <h2 className="text-xl font-bold">{workout.name}</h2>
          <p className="text-blue-100 text-sm mt-0.5">{workout.description}</p>
          <div className="flex gap-3 mt-2 text-xs text-blue-200">
            <span>📅 {workout.dayOfWeek}</span>
            <span>⏰ {workout.time} Uhr</span>
            <span>⏱️ {workout.duration}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 text-gray-500 font-semibold w-6">#</th>
                <th className="text-left px-4 py-3 text-gray-500 font-semibold">Übung</th>
                <th className="text-center px-3 py-3 text-gray-500 font-semibold whitespace-nowrap">Sets × Reps</th>
                <th className="text-left px-3 py-3 text-gray-500 font-semibold">Gewicht</th>
                <th className="text-left px-4 py-3 text-gray-500 font-semibold hidden md:table-cell">Progression</th>
              </tr>
            </thead>
            <tbody>
              {workout.exercises.map((ex, i) => (
                <tr
                  key={i}
                  className={`border-b border-gray-100 hover:bg-blue-50/40 transition-colors ${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                  }`}
                >
                  <td className="px-4 py-3 text-gray-400 font-medium">{i + 1}</td>
                  <td className="px-4 py-3 font-semibold text-gray-800">{ex.name}</td>
                  <td className="px-3 py-3 text-center">
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-md font-mono font-semibold text-xs">
                      {ex.sets} × {ex.reps}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-gray-700 font-medium">{ex.weight}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs hidden md:table-cell">{ex.progression}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {workout.notes && (
          <div className="px-5 py-3 bg-amber-50 border-t border-amber-100">
            <p className="text-sm text-amber-700">
              <span className="font-semibold">💡 Hinweis:</span> {workout.notes}
            </p>
          </div>
        )}
      </div>

      {/* Core Block detail for Lower */}
      {activeWorkout === "lower" && (
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h3 className="font-bold text-gray-800 mb-3">Core-Block Details</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { name: "Plank", duration: "60 Sek" },
              { name: "Hollow Body Hold", duration: "30 Sek" },
              { name: "Side Plank Links", duration: "30 Sek" },
              { name: "Side Plank Rechts", duration: "30 Sek" },
            ].map((item) => (
              <div
                key={item.name}
                className="bg-indigo-50 rounded-lg p-3 text-center"
              >
                <div className="font-semibold text-indigo-800 text-sm">
                  {item.name}
                </div>
                <div className="text-indigo-600 font-bold text-lg mt-1">
                  {item.duration}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">
            3 Runden · kein Pause zwischen Übungen · 90sec Pause zwischen Runden
          </p>
        </div>
      )}
    </div>
  );
}

function RunSection() {
  const [selectedPhase, setSelectedPhase] = useState("all");

  const runSessions = trainingSessions.filter(
    (s) =>
      (s.type === "run" || s.type === "bike") &&
      (selectedPhase === "all" || s.phase === selectedPhase)
  );

  const TYPE_ICONS: Record<string, string> = {
    run: "🏃",
    bike: "🚴",
  };

  const ZONE_COLORS: Record<string, string> = {
    Z1: "bg-blue-100 text-blue-700",
    Z2: "bg-green-100 text-green-700",
    Z3: "bg-yellow-100 text-yellow-700",
    Z4: "bg-orange-100 text-orange-700",
    Z5: "bg-red-100 text-red-700",
  };

  function getZoneBadges(details: string[]): string[] {
    const zones: string[] = [];
    const text = details.join(" ");
    ["Z5", "Z4", "Z3", "Z2", "Z1"].forEach((z) => {
      if (text.includes(z) && !zones.includes(z)) zones.push(z);
    });
    return zones.reverse();
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setSelectedPhase("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            selectedPhase === "all"
              ? "bg-gray-800 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          Alle
        </button>
        {phases.map((p) => {
          const c = PHASE_COLORS[p.id];
          return (
            <button
              key={p.id}
              onClick={() => setSelectedPhase(p.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedPhase === p.id
                  ? `${c.badge} text-white`
                  : `${c.bg} ${c.text} hover:opacity-80`
              }`}
            >
              {p.name.split(":")[0].replace("Phase ", "P")}
            </button>
          );
        })}
      </div>

      <div className="space-y-2">
        {runSessions.map((session, i) => {
          const zones = getZoneBadges(session.details);
          const phaseColors = PHASE_COLORS[session.phase];
          return (
            <details
              key={i}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden group"
            >
              <summary className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors list-none">
                <span className="text-lg">
                  {TYPE_ICONS[session.type] || "🏃"}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-800 text-sm">
                      {session.title}
                    </span>
                    {zones.map((z) => (
                      <span
                        key={z}
                        className={`text-xs px-1.5 py-0.5 rounded font-medium ${ZONE_COLORS[z] || ""}`}
                      >
                        {z}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {session.date} · {session.time} Uhr
                  </div>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full text-white font-medium ${phaseColors.badge}`}
                >
                  {session.phase.replace("phase", "P")}
                </span>
                <span className="text-gray-300 group-open:rotate-180 transition-transform text-xs">▼</span>
              </summary>
              <div className="px-4 pb-3 pt-0 border-t border-gray-100">
                <ul className="space-y-1 mt-2">
                  {session.details.map((d, di) => (
                    <li key={di} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-gray-300 mt-0.5">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

function BenchSection() {
  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl p-5 text-white">
        <div className="text-sm text-blue-200 font-medium">Ziel</div>
        <div className="text-3xl font-bold mt-1">100kg 1RM</div>
        <div className="text-blue-100 text-sm mt-1">bis Ende August 2026</div>
        <div className="mt-4 bg-white/10 rounded-lg px-4 py-3">
          <div className="text-xs text-blue-200">Aktuelles Arbeitsgewicht</div>
          <div className="text-2xl font-bold">75kg</div>
          <div className="text-blue-100 text-sm">≈ 83kg geschätztes 1RM</div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="font-bold text-gray-800">Wochenplan Bankdrücken</h3>
          <p className="text-xs text-gray-500 mt-0.5">+2.5kg alle 2 Wochen · 5×4 Sätze</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-3 text-gray-500 font-semibold">Woche</th>
                <th className="text-center px-4 py-3 text-gray-500 font-semibold">Gewicht</th>
                <th className="text-center px-4 py-3 text-gray-500 font-semibold">Est. 1RM</th>
                <th className="text-center px-4 py-3 text-gray-500 font-semibold hidden sm:table-cell">Fortschritt</th>
              </tr>
            </thead>
            <tbody>
              {benchPressProgression.map((row, i) => {
                const isLast = i === benchPressProgression.length - 1;
                const progress = Math.round(
                  ((i + 1) / benchPressProgression.length) * 100
                );
                return (
                  <tr
                    key={i}
                    className={`border-b border-gray-100 ${
                      isLast ? "bg-green-50" : "hover:bg-gray-50"
                    }`}
                  >
                    <td className="px-4 py-3 font-medium text-gray-700">
                      {row.week}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg font-bold font-mono">
                        {row.weight}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`px-3 py-1 rounded-lg font-semibold ${
                          isLast
                            ? "bg-green-200 text-green-800"
                            : "text-gray-600"
                        }`}
                      >
                        {row.estimated1RM}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            isLast ? "bg-green-500" : "bg-blue-500"
                          }`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Squat block */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-3">Squat Progression</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Start (Phase 2 W1)", value: "95kg", sub: "5×5" },
            { label: "Phase 2 Ende", value: "102.5kg", sub: "5×5" },
            { label: "Phase 3 Peak", value: "110kg", sub: "5×5" },
            { label: "Ziel Race Day", value: "110kg", sub: "✓" },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 rounded-lg p-3 text-center">
              <div className="text-xs text-gray-500">{item.label}</div>
              <div className="text-xl font-bold text-gray-800 mt-1">{item.value}</div>
              <div className="text-xs text-gray-400">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
