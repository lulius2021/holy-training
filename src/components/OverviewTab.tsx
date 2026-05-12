"use client";

import { useState } from "react";
import {
  phases,
  hrZones,
  nutritionPlan,
  raceDayNutrition,
  pacingStrategy,
  flexibilityRules,
  weeklyTracking,
} from "@/lib/trainingData";

const PHASE_COLORS: Record<string, { bg: string; text: string; bar: string; border: string }> = {
  phase0: { bg: "bg-blue-50", text: "text-blue-800", bar: "bg-blue-500", border: "border-blue-300" },
  phase1: { bg: "bg-green-50", text: "text-green-800", bar: "bg-green-500", border: "border-green-300" },
  phase2: { bg: "bg-yellow-50", text: "text-yellow-800", bar: "bg-yellow-500", border: "border-yellow-300" },
  phase3: { bg: "bg-orange-50", text: "text-orange-800", bar: "bg-orange-500", border: "border-orange-300" },
  phase4: { bg: "bg-red-50", text: "text-red-800", bar: "bg-red-500", border: "border-red-300" },
  phase5: { bg: "bg-purple-50", text: "text-purple-800", bar: "bg-purple-500", border: "border-purple-300" },
};

export default function OverviewTab() {
  const [section, setSection] = useState<"plan" | "nutrition" | "race" | "tracking">("plan");

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 bg-gray-100 rounded-xl p-1 flex-wrap sm:flex-nowrap">
        {[
          { id: "plan" as const, label: "📋 Phasenplan" },
          { id: "nutrition" as const, label: "🍌 Ernährung" },
          { id: "race" as const, label: "🏔️ Race Day" },
          { id: "tracking" as const, label: "📊 Tracking" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSection(tab.id)}
            className={`flex-1 py-2 px-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              section === tab.id
                ? "bg-white shadow text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {section === "plan" && <PlanSection />}
      {section === "nutrition" && <NutritionSection />}
      {section === "race" && <RaceSection />}
      {section === "tracking" && <TrackingSection />}
    </div>
  );
}

function PlanSection() {
  const RACE_START = new Date("2026-05-12");
  const HYROX = new Date("2026-05-28");
  const MOUNTAINMAN = new Date("2026-09-26");
  const today = new Date("2026-05-12");

  const daysToHyrox = Math.ceil(
    (HYROX.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  const daysToMountainman = Math.ceil(
    (MOUNTAINMAN.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  const totalDays = Math.ceil(
    (MOUNTAINMAN.getTime() - RACE_START.getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="space-y-4">
      {/* Countdown cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-4 text-white">
          <div className="text-blue-100 text-xs font-medium">Nächstes Race</div>
          <div className="text-4xl font-bold mt-1">{daysToHyrox}</div>
          <div className="text-blue-100 text-sm">Tage bis HYROX</div>
          <div className="mt-2 text-xs font-semibold bg-white/20 rounded px-2 py-0.5 inline-block">
            28. Mai 2026 · Rimini
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-4 text-white">
          <div className="text-orange-100 text-xs font-medium">Hauptrennen</div>
          <div className="text-4xl font-bold mt-1">{daysToMountainman}</div>
          <div className="text-orange-100 text-sm">Tage bis Mountainman</div>
          <div className="mt-2 text-xs font-semibold bg-white/20 rounded px-2 py-0.5 inline-block">
            26. Sep 2026 · 52km
          </div>
        </div>
      </div>

      {/* Phase Timeline */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-4">Phasen-Timeline</h3>
        <div className="space-y-3">
          {phases.map((phase) => {
            const c = PHASE_COLORS[phase.id];
            const start = new Date(phase.start);
            const end = new Date(phase.end);
            const phaseStart = RACE_START;
            const startOffset =
              ((start.getTime() - phaseStart.getTime()) / (totalDays * 86400000)) * 100;
            const width =
              (((end.getTime() - start.getTime()) / (totalDays * 86400000)) * 100);

            return (
              <div key={phase.id} className={`rounded-xl border ${c.border} ${c.bg} p-3`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className={`font-bold text-sm ${c.text}`}>{phase.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{phase.start} – {phase.end}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xs font-semibold ${c.text}`}>{phase.runGoal}</div>
                    <div className="text-xs text-gray-500">{phase.duration}</div>
                  </div>
                </div>
                <p className={`text-xs mt-2 ${c.text} opacity-80`}>{phase.focus}</p>
                <div className="mt-2 bg-white/60 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full ${c.bar} rounded-full`}
                    style={{ width: `${Math.min(100, width)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* HR Zones */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-3">Herzfrequenz-Zonen</h3>
        <div className="space-y-2">
          {hrZones.map((zone) => (
            <div
              key={zone.zone}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${zone.color}`}
            >
              <span className="font-semibold text-sm">{zone.zone}</span>
              <div className="text-right text-sm">
                <div className="font-medium">{zone.bpm}</div>
                <div className="text-xs opacity-70">{zone.pace}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Flexibility Rules */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-3">Flexibilitätsregeln</h3>
        <ol className="space-y-2">
          {flexibilityRules.map((rule, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
              <span className="bg-gray-100 text-gray-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function NutritionSection() {
  return (
    <div className="space-y-4">
      {/* General nutrition table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-5 py-4 text-white">
          <h2 className="text-lg font-bold">Ernährungsplan nach Einheit</h2>
          <p className="text-green-100 text-sm mt-0.5">Timing für optimale Performance & Erholung</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 text-gray-500 font-semibold">Einheit</th>
                <th className="text-left px-3 py-3 text-gray-500 font-semibold whitespace-nowrap">90min vorher</th>
                <th className="text-left px-3 py-3 text-gray-500 font-semibold">Während</th>
                <th className="text-left px-4 py-3 text-gray-500 font-semibold">Danach</th>
              </tr>
            </thead>
            <tbody>
              {nutritionPlan.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/40"}`}
                >
                  <td className="px-4 py-3 font-semibold text-gray-800 text-sm">{row.unit}</td>
                  <td className="px-3 py-3 text-gray-600 text-sm">{row.before}</td>
                  <td className="px-3 py-3 text-gray-600 text-sm">{row.during}</td>
                  <td className="px-4 py-3 text-gray-600 text-sm">{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Gel strategy */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-1">SIS Gel — Magen-Training</h3>
        <p className="text-xs text-gray-500 mb-3">Progressiver Aufbau der Carb-Aufnahme über den Saisonverlauf</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {[
            { phase: "P0", carbs: "30g/h", detail: "Hyrox Taper" },
            { phase: "P2 W1", carbs: "40g/h", detail: "1 Gel/30min" },
            { phase: "P2 W5", carbs: "50g/h", detail: "1 Gel/25min" },
            { phase: "P3", carbs: "60g/h", detail: "1 Gel/25min" },
            { phase: "Race", carbs: "70g/h", detail: "+VitarGo" },
          ].map((item) => (
            <div key={item.phase} className="bg-green-50 rounded-lg p-2.5 text-center">
              <div className="text-xs font-semibold text-green-700">{item.phase}</div>
              <div className="text-lg font-bold text-green-800">{item.carbs}</div>
              <div className="text-xs text-green-600">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* VitarGo info */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <h3 className="font-bold text-amber-800 mb-2">💛 VitarGo-Strategie</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Nutrition Test (W9)", km: "km 12 & km 24", action: "200ml VitarGo" },
            { label: "Race Simulation #1", km: "km 12 & km 24", action: "200ml VitarGo" },
            { label: "Race Simulation #2", km: "VP-Punkte", action: "Identisch Race Day" },
            { label: "Race Day", km: "VP 11 / 20 / 32 / 40", action: "200ml VitarGo" },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-lg p-3 border border-amber-100">
              <div className="text-xs font-semibold text-amber-700">{item.label}</div>
              <div className="text-sm font-bold text-gray-800 mt-1">{item.action}</div>
              <div className="text-xs text-gray-500">{item.km}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RaceSection() {
  const [activeRace, setActiveRace] = useState<"hyrox" | "mountainman">("mountainman");

  return (
    <div className="space-y-4">
      <div className="flex gap-2 bg-gray-100 rounded-xl p-1">
        {[
          { id: "mountainman" as const, label: "🏔️ Mountainman XL (26. Sep)" },
          { id: "hyrox" as const, label: "🏋️ HYROX (28. Mai)" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveRace(tab.id)}
            className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              activeRace === tab.id
                ? "bg-white shadow text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeRace === "mountainman" && <MountainmanSection />}
      {activeRace === "hyrox" && <HyroxSection />}
    </div>
  );
}

function MountainmanSection() {
  return (
    <div className="space-y-4">
      {/* Morning routine */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 px-5 py-4 text-white">
          <h2 className="text-lg font-bold">🏔️ Race Morning Routine</h2>
          <p className="text-orange-100 text-sm">26. September 2026</p>
        </div>
        <div className="divide-y divide-gray-100">
          {[
            { time: "03:30", action: "Aufstehen" },
            { time: "03:45", action: "Frühstück: 100g Haferflocken + 300ml Milch + Banane + Honig + Kaffee + 500ml Wasser mit Elektrolyten" },
            { time: "04:30–05:00", action: "Fahrt / Vorbereitung vor Ort" },
            { time: "05:30", action: "Check-in abgeschlossen" },
            { time: "05:45", action: "Warm-up: 10min lockeres Gehen + dynamisches Stretching (Bein-Schwingen, Hüft-Kreisen, Ausfallschritte)" },
            { time: "06:00", action: "🏁 START — Stirnlampe an (Sonnenaufgang ~07:00)" },
          ].map((item) => (
            <div key={item.time} className="flex gap-4 px-4 py-3">
              <span className="font-mono text-sm font-bold text-orange-600 whitespace-nowrap w-20 shrink-0">
                {item.time}
              </span>
              <span className="text-sm text-gray-700">{item.action}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pacing Strategy */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="font-bold text-gray-800">Pacing-Strategie</h3>
          <p className="text-xs text-gray-500 mt-0.5">Ziel: Sub 5:30h · ~6:20/km Durchschnitt</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="text-left px-4 py-2 text-gray-500 font-semibold">Abschnitt</th>
                <th className="text-center px-3 py-2 text-gray-500 font-semibold">km</th>
                <th className="text-left px-3 py-2 text-gray-500 font-semibold">Strategie</th>
                <th className="text-center px-4 py-2 text-gray-500 font-semibold whitespace-nowrap">HR-Ziel</th>
              </tr>
            </thead>
            <tbody>
              {pacingStrategy.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/30"}`}
                >
                  <td className="px-4 py-2.5 font-medium text-gray-800">{row.section}</td>
                  <td className="px-3 py-2.5 text-center text-gray-500">{row.km}</td>
                  <td className="px-3 py-2.5 text-gray-600">{row.strategy}</td>
                  <td className="px-4 py-2.5 text-center">
                    <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap">
                      {row.hr}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Race Day Nutrition */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-1">Race Day Ernährung</h3>
        <p className="text-xs text-gray-500 mb-3">Ziel: 60–70g Carbs/h</p>
        <div className="space-y-2">
          {raceDayNutrition.map((row, i) => (
            <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2.5">
              <span className="text-xs font-bold text-orange-600 w-24 shrink-0">{row.interval}</span>
              <span className="flex-1 text-sm text-gray-700">{row.action}</span>
              <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-bold">
                {row.carbs}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 bg-orange-50 rounded-lg px-3 py-2 text-sm text-orange-800">
          <strong>Total:</strong> ~15 Gels + 4× VitarGo-Drinks = ~500–550g Carbs gesamt
        </div>
      </div>

      {/* Equipment checklist */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-3">Equipment Checklist (25. Sep)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            "Laufweste (2× 500ml Softflask befüllt)",
            "13× SIS Gels eingepackt",
            "Stirnlampe (Akku geladen!)",
            "Wechselshirt für VP",
            "Handschuhe (September: kalt am Gipfel!)",
            "Laufschuhe (Trailschuhe!)",
            "Handy + Notfallnummer",
            "Race-Nummer vorab abholen",
          ].map((item) => (
            <label
              key={item}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input type="checkbox" className="rounded" />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{item}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

function HyroxSection() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-4 text-white">
          <h2 className="text-lg font-bold">🏋️ HYROX Race Day</h2>
          <p className="text-blue-100 text-sm">28. Mai 2026 · Rimini</p>
        </div>
        <div className="divide-y divide-gray-100">
          {[
            { time: "03:30", action: "Aufstehen" },
            { time: "04:00", action: "Frühstück: Overnight Oats (100g + Milch + Banane + Honig) + Kaffee + 500ml Wasser + Elektrolyte" },
            { time: "60min vor Start", action: "1× SIS Gel + 500ml Wasser" },
            { time: "20min vor Start", action: "Warm-up: 2km lockeres Einlaufen + Jumping Jacks + Armkreisen + 2× 100m @ Race-Pace" },
          ].map((item) => (
            <div key={item.time} className="flex gap-4 px-4 py-3">
              <span className="font-mono text-sm font-bold text-blue-600 whitespace-nowrap w-28 shrink-0">
                {item.time}
              </span>
              <span className="text-sm text-gray-700">{item.action}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-3">Race-Strategie</h3>
        <div className="space-y-2">
          {[
            { km: "Km 1 (Erster Lauf)", pace: "4:05/km", note: "NICHT schneller, egal wie frisch!" },
            { km: "Km 2–6", pace: "3:55–4:00/km", note: "Kontinuierlich halten" },
            { km: "Km 7–8 (letzte Läufe)", pace: "<3:50/km", note: "Alles geben!" },
            { km: "Stationen", pace: "—", note: "Technik vor Geschwindigkeit — kontrolliert" },
          ].map((row) => (
            <div key={row.km} className="flex items-center gap-3 bg-blue-50 rounded-lg px-3 py-2.5">
              <span className="text-sm font-semibold text-blue-800 w-36 shrink-0">{row.km}</span>
              <span className="bg-blue-200 text-blue-800 px-2 py-0.5 rounded font-mono font-bold text-sm">
                {row.pace}
              </span>
              <span className="text-sm text-blue-700">{row.note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="font-bold text-blue-800 mb-1">⚠️ Sub-50min Hinweis</h4>
        <p className="text-sm text-blue-700">
          Weltrekord Doubles Open liegt bei 47:57. Sub-50 ist extrem ambitioniert —
          realistischer Bereich für kompetitive erste Teilnahme liegt bei 52–60min.
          Das Ziel bleibt, aber pace dich lieber konservativ ein.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-2">Post-Race</h3>
        <div className="space-y-1.5 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <span>✅</span>
            <span>Sofort: Protein-Shake + Banane + 500ml Wasser</span>
          </div>
          <div className="flex items-center gap-2">
            <span>✅</span>
            <span>1h nach Race: Große Mahlzeit (Carbs + Protein)</span>
          </div>
          <div className="flex items-center gap-2">
            <span>❌</span>
            <span>Nächste 5 Tage: kein Training</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrackingSection() {
  const [entries, setEntries] = useState<
    Array<{ date: string; weight: string; bench: string; squat: string; runKm: string; elevation: string; recovery: string }>
  >([]);
  const [form, setForm] = useState({
    date: "",
    weight: "",
    bench: "",
    squat: "",
    runKm: "",
    elevation: "",
    recovery: "",
  });

  const handleAdd = () => {
    if (!form.date) return;
    setEntries((prev) => [...prev, { ...form }]);
    setForm({ date: "", weight: "", bench: "", squat: "", runKm: "", elevation: "", recovery: "" });
  };

  return (
    <div className="space-y-4">
      {/* Goals */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-3">Wöchentliche Ziele (Race Day)</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {weeklyTracking.map((item) => (
            <div key={item.metric} className="bg-gray-50 rounded-lg p-3">
              <div className="text-xs text-gray-500">{item.metric}</div>
              <div className="text-sm font-bold text-gray-800 mt-1">{item.goal}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          📅 Jeden Dienstag morgen nüchtern messen + notieren
        </p>
      </div>

      {/* Log Entry Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="font-bold text-gray-800 mb-3">Neuer Wocheneintrag</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div>
            <label className="text-xs text-gray-500 font-medium">Datum</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Gewicht (kg)</label>
            <input
              type="number"
              placeholder="74.5"
              value={form.weight}
              onChange={(e) => setForm({ ...form, weight: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Bankdrücken (kg)</label>
            <input
              type="number"
              placeholder="75"
              value={form.bench}
              onChange={(e) => setForm({ ...form, bench: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Squat (kg)</label>
            <input
              type="number"
              placeholder="100"
              value={form.squat}
              onChange={(e) => setForm({ ...form, squat: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Laufvolumen (km)</label>
            <input
              type="number"
              placeholder="35"
              value={form.runKm}
              onChange={(e) => setForm({ ...form, runKm: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Höhenmeter</label>
            <input
              type="number"
              placeholder="700"
              value={form.elevation}
              onChange={(e) => setForm({ ...form, elevation: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Erholung (1–10)</label>
            <input
              type="number"
              min="1"
              max="10"
              placeholder="8"
              value={form.recovery}
              onChange={(e) => setForm({ ...form, recovery: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <button
          onClick={handleAdd}
          className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
        >
          + Eintrag speichern
        </button>
      </div>

      {/* Log table */}
      {entries.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="font-bold text-gray-800">Tracking-Verlauf</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-4 py-2 text-gray-500">Datum</th>
                  <th className="text-center px-3 py-2 text-gray-500">kg</th>
                  <th className="text-center px-3 py-2 text-gray-500">Bench</th>
                  <th className="text-center px-3 py-2 text-gray-500">Squat</th>
                  <th className="text-center px-3 py-2 text-gray-500">Lauf km</th>
                  <th className="text-center px-3 py-2 text-gray-500">Hm</th>
                  <th className="text-center px-3 py-2 text-gray-500">Erhol.</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, i) => {
                  const recoveryNum = parseInt(entry.recovery);
                  return (
                    <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-2 font-medium">{entry.date}</td>
                      <td className="px-3 py-2 text-center">{entry.weight || "—"}</td>
                      <td className="px-3 py-2 text-center">{entry.bench ? `${entry.bench}kg` : "—"}</td>
                      <td className="px-3 py-2 text-center">{entry.squat ? `${entry.squat}kg` : "—"}</td>
                      <td className="px-3 py-2 text-center">{entry.runKm || "—"}</td>
                      <td className="px-3 py-2 text-center">{entry.elevation || "—"}</td>
                      <td className="px-3 py-2 text-center">
                        {entry.recovery ? (
                          <span
                            className={`px-1.5 py-0.5 rounded text-xs font-bold ${
                              recoveryNum >= 8
                                ? "bg-green-100 text-green-700"
                                : recoveryNum >= 6
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {entry.recovery}/10
                          </span>
                        ) : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
