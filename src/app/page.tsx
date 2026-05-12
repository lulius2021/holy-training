"use client";

import { useState } from "react";
import CalendarTab from "@/components/CalendarTab";
import TrainingTab from "@/components/TrainingTab";
import OverviewTab from "@/components/OverviewTab";

type Tab = "calendar" | "training" | "overview";

const TABS: { id: Tab; icon: string; label: string }[] = [
  { id: "calendar", icon: "📅", label: "Kalender" },
  { id: "training", icon: "🏋️", label: "Training" },
  { id: "overview", icon: "📋", label: "Übersicht" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("calendar");

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">
                Julius Trainingsplan 2026
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">
                HYROX Rimini 28. Mai · MOUNTAINMAN XL 52km 26. Sep
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs bg-red-50 text-red-700 border border-red-200 rounded-full px-3 py-1 font-medium">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              137 Tage bis Mountainman
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-[73px] z-40">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-5">
        {activeTab === "calendar" && <CalendarTab />}
        {activeTab === "training" && <TrainingTab />}
        {activeTab === "overview" && <OverviewTab />}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-3 text-center text-xs text-gray-400">
        Plan erstellt: 12. Mai 2026 · Nächstes Race: HYROX 28. Mai Rimini
      </footer>
    </div>
  );
}
