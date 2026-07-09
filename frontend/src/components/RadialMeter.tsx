"use client";

import React from "react";

interface RadialMeterProps {
  value: number; // 0 to 100
  label: string;
  colorType: "purple" | "emerald" | "rose" | "blue";
  size?: number;
}

export default function RadialMeter({ value, label, colorType, size = 120 }: RadialMeterProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  const colorMap = {
    purple: {
      stroke: "stroke-purple-500",
      text: "text-purple-400",
      glow: "shadow-purple-500/20",
      trail: "stroke-purple-950/40",
      filterId: "glow-purple"
    },
    emerald: {
      stroke: "stroke-emerald-500",
      text: "text-emerald-400",
      glow: "shadow-emerald-500/20",
      trail: "stroke-emerald-950/40",
      filterId: "glow-emerald"
    },
    rose: {
      stroke: "stroke-rose-500",
      text: "text-rose-400",
      glow: "shadow-rose-500/20",
      trail: "stroke-rose-950/40",
      filterId: "glow-rose"
    },
    blue: {
      stroke: "stroke-blue-500",
      text: "text-blue-400",
      glow: "shadow-blue-500/20",
      trail: "stroke-blue-950/40",
      filterId: "glow-blue"
    }
  };

  const currentTheme = colorMap[colorType];

  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-2xl glass-panel">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <defs>
            <filter id={currentTheme.filterId} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          
          {/* Background circle */}
          <circle
            className={`fill-transparent ${currentTheme.trail}`}
            strokeWidth="8"
            r={radius}
            cx="50"
            cy="50"
          />
          
          {/* Progress circle */}
          <circle
            className={`fill-transparent transition-all duration-1000 ease-out ${currentTheme.stroke}`}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            r={radius}
            cx="50"
            cy="50"
            filter={`url(#${currentTheme.filterId})`}
          />
        </svg>
        
        {/* Value Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold tracking-tight ${currentTheme.text}`}>
            {value}%
          </span>
        </div>
      </div>
      
      {/* Description Label */}
      <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
        {label}
      </span>
    </div>
  );
}
