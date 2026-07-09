"use client";

import React from "react";
import { Info, Sparkles, User, Globe, TrendingUp, ShieldAlert, Award, Compass, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutPage() {
  const experts = [
    {
      title: "Trend Researcher",
      icon: Globe,
      color: "text-blue-400 border-blue-500/20 bg-blue-500/5",
      desc: "Evaluates global macro-trends, localized economic growth indexes, job market trends, and technological shifts (e.g. AI advancements, remote work adoption)."
    },
    {
      title: "Career Strategist",
      icon: User,
      color: "text-purple-400 border-purple-500/20 bg-purple-500/5",
      desc: "Models professional job hierarchies, skill acquisition requirements, promotion timelines, and shifts between corporate and entrepreneurial pathways."
    },
    {
      title: "Financial Advisor",
      icon: TrendingUp,
      color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
      desc: "Simulates income steps, local living costs, savings margins, and compounded net worth gains at a standard 7% annual index rate."
    },
    {
      title: "Psychologist",
      icon: Heart,
      color: "text-pink-400 border-pink-500/20 bg-pink-500/5",
      desc: "Models social dynamics, romantic stability, work-life integration pressure, burnout thresholds, and overall emotional happiness metrics (1-100)."
    },
    {
      title: "Risk Analyst",
      icon: ShieldAlert,
      color: "text-rose-400 border-rose-500/20 bg-rose-500/5",
      desc: "Evaluates worst-case scenarios, systemic industry disruptions, co-founder conflict rates, capital runway crunches, and personal failures."
    },
    {
      title: "Opportunity Analyst",
      icon: Award,
      color: "text-yellow-400 border-yellow-500/20 bg-yellow-500/5",
      desc: "Models wildcard scenarios: random encounters, viral products, patent approvals, buyouts, and positive second-order effects."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-12 flex-grow">
      {/* Header */}
      <div className="flex items-center space-x-3 border-b border-white/5 pb-6">
        <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
          <Info className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Simulation Methodology</h2>
          <p className="text-sm text-gray-400">
            How we coordinate seven specialized AI experts to project parallel timelines.
          </p>
        </div>
      </div>

      {/* Intro */}
      <div className="p-6 rounded-2xl glass-panel space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center">
          <Sparkles className="h-5 w-5 text-purple-400 mr-2" />
          The Multi-Expert Orchestration Model
        </h3>
        <p className="text-sm text-gray-300 leading-relaxed">
          Parallel Universe AI does not rely on a single generic AI prompt. A generic prompt often hallucinates 
          disconnected timelines that violate financial logic, skip key steps, or ignore human relationships. 
          Instead, our orchestrator queries a coordinates-based system where specialized **AI Agent Personas** 
          collaborate to construct consistent worlds.
        </p>
      </div>

      {/* Grid of experts */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white uppercase tracking-wider">The Expert Matrix</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experts.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-5 rounded-2xl glass-panel flex space-x-4 items-start"
              >
                <div className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${exp.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white">{exp.title}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">{exp.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Ethics & Science Disclaimer */}
      <div className="p-6 rounded-2xl glass-panel border-purple-500/10 bg-purple-500/[0.01] space-y-3">
        <h4 className="text-sm font-bold text-purple-300 flex items-center">
          <Compass className="h-4.5 w-4.5 mr-2" />
          Simulation Ethics & Limits
        </h4>
        <p className="text-xs text-gray-400 leading-relaxed">
          All timeline simulations generated by Parallel Universe AI are strictly mathematical and narrative projections based on 
          current trends and historical data. We enforce safety directives: the engine is strictly forbidden from making predictions 
          on mortality, health diagnostics, or gambling/financial market timings. The platform serves as an interactive cognitive tool 
          to help users weigh the trade-offs of major life pivots.
        </p>
      </div>
    </div>
  );
}
