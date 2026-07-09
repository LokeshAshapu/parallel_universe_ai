"use client";

import Link from "next/link";
import { Compass, Sparkles, TrendingUp, ShieldAlert, Heart, Layers, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 rounded-full bg-purple-500/10 border border-purple-500/20 px-3.5 py-1.5 text-xs sm:text-sm text-purple-300 font-semibold"
        >
          <Sparkles className="h-4 w-4 text-purple-400" />
          <span>Interactive Alternate Scenario Generator</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight"
        >
          What if you had chosen a{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent text-glow-purple">
            different life?
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          Do you ever wonder what would have happened if you changed your degree, moved abroad, or started that startup? 
          Simulate four distinct timelines year-by-year, computed by an orchestrated matrix of 7 AI experts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center pt-4"
        >
          <Link
            href="/simulate"
            className="group flex items-center space-x-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-4 shadow-lg shadow-purple-500/25 transition-all duration-200"
          >
            <span>Explore Your Alternate Universes</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 duration-200" />
          </Link>
        </motion.div>
      </div>

      {/* Feature Grid */}
      <div className="mt-24 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-2xl glass-panel glass-panel-hover space-y-4"
        >
          <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Layers className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">7 Orchestrated AI Experts</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Not a single chatbot prompt. We coordinate specialized agents: Career Strategists, Financial Advisors, 
            Psychologists, Risk Analysts, and Trend Researchers to build consistent worlds.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 rounded-2xl glass-panel glass-panel-hover space-y-4"
        >
          <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <TrendingUp className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">4 Divergent Pathways</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Generate and compare **Optimistic (Hyper-Growth)**, **Balanced (Steady & Stable)**, **High Risk (High Stakes)**, 
            and **Unexpected Opportunity (Wildcard)** timelines side-by-side.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 rounded-2xl glass-panel glass-panel-hover space-y-4"
        >
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Compass className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Interactive Dashboards</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Inspect year-by-year progression logs, project financial worth/income trajectories via graphs, 
            and review emotional compatibility scores before making your next big decision.
          </p>
        </motion.div>
      </div>

      {/* Mockup Dashboard Snapshot */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mt-24 max-w-4xl mx-auto w-full p-1 rounded-2xl bg-gradient-to-r from-purple-500/20 via-blue-500/10 to-pink-500/20 border border-white/10 overflow-hidden"
      >
        <div className="rounded-xl bg-black/80 p-6 space-y-6">
          {/* Mock Header */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-purple-400 font-semibold">Active Simulation Preview</span>
              <h4 className="text-sm font-bold text-white">"What if I dropped out of CS to start an AI SaaS?"</h4>
            </div>
            <div className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-[11px] font-semibold text-emerald-400">
              Score: 84/100
            </div>
          </div>

          {/* Mock Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 space-y-2">
              <span className="text-[10px] text-gray-500 font-medium uppercase">Optimistic Projection</span>
              <p className="text-xs text-gray-300">VP of Engineering at Year 5. Compounded Net Worth: $450K.</p>
            </div>
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 space-y-2">
              <span className="text-[10px] text-gray-500 font-medium uppercase">Burnout Risk</span>
              <p className="text-xs text-gray-300">High stress spikes in Year 2. Sabbatical required in Year 3.</p>
            </div>
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 space-y-2">
              <span className="text-[10px] text-gray-500 font-medium uppercase">Wildcard Pivot</span>
              <p className="text-xs text-gray-300">Acquired by a robotics firm in Year 4 after an accidental patent.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
