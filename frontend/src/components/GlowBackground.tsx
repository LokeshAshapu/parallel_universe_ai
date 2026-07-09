"use client";

import React from "react";

export default function GlowBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#030008] grid-bg">
      {/* Glow Orbs */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-purple-900/20 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-blue-900/15 blur-[150px] animate-pulse-slow" style={{ animationDelay: "-3s" }} />
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] rounded-full bg-pink-900/10 blur-[130px] animate-pulse-slow" style={{ animationDelay: "-6s" }} />
      
      {/* Coordinate lines overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
    </div>
  );
}
