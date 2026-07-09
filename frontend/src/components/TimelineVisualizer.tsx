"use client";

import React, { useState } from "react";
import { Briefcase, Heart, Milestone } from "lucide-react";

interface YearlyEvent {
  year: number;
  event: string;
  career_role: string;
  happiness_score: number;
  is_pivot?: boolean;
  pivot_desc?: string;
}

interface TimelineVisualizerProps {
  events: YearlyEvent[];
}

export default function TimelineVisualizer({ events }: TimelineVisualizerProps) {
  const [activeYear, setActiveYear] = useState<number | null>(1);

  if (!events || events.length === 0) {
    return (
      <div className="flex justify-center items-center h-48 text-gray-500 text-sm">
        No yearly events available yet.
      </div>
    );
  }

  return (
    <div className="relative py-6">
      {/* Central Connector Line */}
      <div className="absolute left-6 top-8 bottom-8 w-0.5 timeline-line opacity-30 rounded" />

      {/* Events List */}
      <div className="space-y-6">
        {events.map((ev, index) => {
          const isSelected = activeYear === ev.year;
          return (
            <div
              key={index}
              className="relative pl-14 transition-all duration-300 group cursor-pointer"
              onClick={() => setActiveYear(ev.year)}
            >
              {/* Year Indicator Node */}
              <div
                className={`absolute left-2.5 top-1.5 h-7 w-7 rounded-full flex items-center justify-center border transition-all duration-300 z-10 ${
                  isSelected
                    ? "bg-purple-600 border-purple-400 shadow-lg shadow-purple-500/40 scale-110"
                    : "bg-[#0c061a] border-white/10 group-hover:border-purple-500/50"
                }`}
              >
                <span className={`text-[10px] font-bold ${isSelected ? "text-white" : "text-gray-400 group-hover:text-purple-300"}`}>
                  Yr{ev.year}
                </span>
              </div>

              {/* Event Details Card */}
              <div
                className={`p-4 rounded-xl border transition-all duration-300 ${
                  isSelected
                    ? "glass-panel bg-purple-950/10 border-purple-500/30 shadow-md shadow-purple-500/5"
                    : "bg-[#0b0517]/40 border-white/5 hover:border-white/10 hover:bg-[#0c061a]/60"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  {/* Role Title */}
                  <div className="flex items-center space-x-2">
                    <Briefcase className={`h-4 w-4 ${isSelected ? "text-purple-400" : "text-gray-400"}`} />
                    <span className={`font-semibold text-sm ${isSelected ? "text-purple-200" : "text-gray-200"}`}>
                      {ev.career_role || "Career Shift"}
                    </span>
                  </div>

                  {/* Happiness Indicator */}
                  <div className="flex items-center space-x-1.5 bg-white/2 rounded-full px-2 py-0.5 border border-white/5">
                    <Heart className={`h-3 w-3 ${ev.happiness_score >= 70 ? "text-rose-500 fill-rose-500" : "text-rose-500/40"}`} />
                    <span className="text-[10px] font-semibold text-gray-400">
                      Wellbeing: <strong className="text-gray-300">{ev.happiness_score}%</strong>
                    </span>
                  </div>
                </div>

                {/* Event Description */}
                <p className={`text-xs leading-relaxed ${isSelected ? "text-gray-200" : "text-gray-400 group-hover:text-gray-300"}`}>
                  {ev.event}
                </p>

                {/* Expansion Details on Select */}
                {isSelected && ev.is_pivot && (
                  <div className="mt-3 pt-3 border-t border-white/5 flex items-center space-x-2 text-[10px] text-purple-400 font-medium">
                    <Milestone className="h-3 w-3" />
                    <span>{ev.pivot_desc || `Key milestone pivot achieved in year ${ev.year}`}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
