"use client";

import React from "react";
import { Check, Star, ShieldAlert, Zap, HelpCircle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface TimelineData {
  summary: string;
  career: string;
  finance: {
    outlook: string;
    income_progression: number[];
    net_worth_progression: number[];
  };
  confidence: number;
  health: string;
  recommendation: string;
}

interface ComparisonTableProps {
  timelines: {
    A: TimelineData;
    B: TimelineData;
    C: TimelineData;
    D: TimelineData;
  };
  recommended: string; // "A", "B", "C", or "D"
}

export default function ComparisonTable({ timelines, recommended }: ComparisonTableProps) {
  const getTimelineName = (key: string) => {
    switch (key) {
      case "A": return "Optimistic (Hyper-Growth)";
      case "B": return "Balanced (Steady & Stable)";
      case "C": return "High Risk (High Stakes)";
      case "D": return "Unexpected (The Wildcard)";
      default: return "";
    }
  };

  const getTimelineIcon = (key: string) => {
    switch (key) {
      case "A": return <Star className="h-5 w-5 text-yellow-400" />;
      case "B": return <Check className="h-5 w-5 text-blue-400" />;
      case "C": return <ShieldAlert className="h-5 w-5 text-rose-500" />;
      case "D": return <Zap className="h-5 w-5 text-purple-400" />;
      default: return <HelpCircle className="h-5 w-5" />;
    }
  };

  const keys: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];

  return (
    <div className="w-full overflow-x-auto rounded-2xl glass-panel">
      <table className="w-full min-w-[700px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/5 bg-white/2">
            <th className="p-4 font-semibold text-gray-400">Dimensions</th>
            {keys.map((key) => (
              <th key={key} className={`p-4 font-bold ${recommended === key ? "text-purple-300" : "text-gray-200"}`}>
                <div className="flex items-center space-x-2">
                  {getTimelineIcon(key)}
                  <span>{getTimelineName(key)}</span>
                  {recommended === key && (
                    <span className="ml-2 rounded-full bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 text-[10px] font-semibold text-purple-400 uppercase tracking-wider">
                      Recommended
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {/* Summary Row */}
          <tr>
            <td className="p-4 font-medium text-gray-400 w-[180px]">Narrative Focus</td>
            {keys.map((key) => (
              <td key={key} className="p-4 text-gray-300 leading-relaxed text-xs">
                {timelines[key]?.career || "Generating..."}
              </td>
            ))}
          </tr>
          
          {/* Peak Income Row */}
          <tr>
            <td className="p-4 font-medium text-gray-400">Peak Income</td>
            {keys.map((key) => {
              const incomeList = timelines[key]?.finance?.income_progression || [];
              const maxIncome = incomeList.length ? Math.max(...incomeList) : 0;
              return (
                <td key={key} className="p-4 font-semibold text-emerald-400 text-base">
                  {maxIncome > 0 ? formatCurrency(maxIncome) : "Calculating..."}
                  <span className="text-[10px] text-gray-500 block">/ year</span>
                </td>
              );
            })}
          </tr>

          {/* Final Net Worth Row */}
          <tr>
            <td className="p-4 font-medium text-gray-400">Final Net Worth</td>
            {keys.map((key) => {
              const nwList = timelines[key]?.finance?.net_worth_progression || [];
              const finalNw = nwList.length ? nwList[nwList.length - 1] : 0;
              return (
                <td key={key} className="p-4 font-semibold text-blue-400 text-base">
                  {finalNw > 0 ? formatCurrency(finalNw) : "Calculating..."}
                </td>
              );
            })}
          </tr>

          {/* Emotional Wellbeing / Health Row */}
          <tr>
            <td className="p-4 font-medium text-gray-400">Emotional Health</td>
            {keys.map((key) => (
              <td key={key} className="p-4 text-gray-300 text-xs">
                {timelines[key]?.health || "Generating..."}
              </td>
            ))}
          </tr>

          {/* Confidence Score Row */}
          <tr>
            <td className="p-4 font-medium text-gray-400">Confidence Score</td>
            {keys.map((key) => (
              <td key={key} className="p-4 font-semibold">
                <span className={`rounded-full px-2.5 py-1 text-xs border ${
                  (timelines[key]?.confidence || 0) >= 80 
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : (timelines[key]?.confidence || 0) >= 60
                    ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                    : "bg-rose-500/10 border-rose-500/20 text-rose-400"
                }`}>
                  {timelines[key]?.confidence || 0}%
                </span>
              </td>
            ))}
          </tr>

          {/* Strategic Advice Row */}
          <tr>
            <td className="p-4 font-medium text-gray-400">Strategic Advice</td>
            {keys.map((key) => (
              <td key={key} className="p-4 text-gray-400 italic text-xs leading-relaxed">
                "{timelines[key]?.recommendation || "Processing..."}"
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
