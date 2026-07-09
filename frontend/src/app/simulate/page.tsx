"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Compass, Sparkles, BrainCircuit, Globe, Landmark, Target, User,
  GraduationCap, Briefcase, DollarSign, Rocket, Heart, Lightbulb
} from "lucide-react";
import { motion } from "framer-motion";
import VoiceInputButton from "@/components/VoiceInputButton";

type SimulationMode = "education" | "career" | "finance" | "startup" | "personal" | "general";

export default function SimulatePage() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    decision: "",
    age: "25",
    country: "United States",
    occupation: "",
    skills: "",
    goals: "",
    risk_tolerance: "medium",
    time_horizon: "10",
    simulation_mode: "career" as SimulationMode,
  });

  const [error, setError] = useState("");

  const modeDetails = {
    education: {
      label: "Education",
      icon: GraduationCap,
      color: "border-blue-500/30 text-blue-400 bg-blue-500/5",
      activeColor: "bg-blue-600 text-white border-blue-500 shadow-blue-500/20",
      placeholder: "What if I pursued an MS in AI in Germany instead of accepting a local software engineer job?"
    },
    career: {
      label: "Career",
      icon: Briefcase,
      color: "border-purple-500/30 text-purple-400 bg-purple-500/5",
      activeColor: "bg-purple-600 text-white border-purple-500 shadow-purple-500/20",
      placeholder: "What if I pivoted from backend software engineering to AI product management?"
    },
    finance: {
      label: "Finance",
      icon: DollarSign,
      color: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
      activeColor: "bg-emerald-600 text-white border-emerald-500 shadow-emerald-500/20",
      placeholder: "What if I invested 35% of my savings in Bitcoin and high-yield index funds since 2019?"
    },
    startup: {
      label: "Startup",
      icon: Rocket,
      color: "border-orange-500/30 text-orange-400 bg-orange-500/5",
      activeColor: "bg-orange-600 text-white border-orange-500 shadow-orange-500/20",
      placeholder: "What if I bootstrapped my analytics SaaS instead of seeking institutional VC seed funding?"
    },
    personal: {
      label: "Personal",
      icon: Heart,
      color: "border-pink-500/30 text-pink-400 bg-pink-500/5",
      activeColor: "bg-pink-600 text-white border-pink-500 shadow-pink-500/20",
      placeholder: "What if I adopted a digital nomad lifestyle in Barcelona instead of buying a suburban house?"
    },
    general: {
      label: "Macro / General",
      icon: Lightbulb,
      color: "border-yellow-500/30 text-yellow-400 bg-yellow-500/5",
      activeColor: "bg-yellow-600 text-white border-yellow-500 shadow-yellow-500/20",
      placeholder: "What if I dedicated 10 hours a week to learning deep learning research papers instead of web dev?"
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const setMode = (mode: SimulationMode) => {
    setFormData((prev) => ({
      ...prev,
      simulation_mode: mode,
      // Clear decision when switching modes if it matches a placeholder to make typing easier
      decision: prev.decision === "" ? "" : prev.decision
    }));
  };

  const handleVoiceTranscript = (text: string) => {
    setFormData((prev) => ({
      ...prev,
      decision: text,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.decision.trim() || formData.decision.length < 5) {
      setError("Please write a detailed decision prompt (at least 5 characters).");
      return;
    }
    if (!formData.occupation.trim()) {
      setError("Please specify your current occupation.");
      return;
    }

    setError("");
    
    // Build query params
    const params = new URLSearchParams({
      decision: formData.decision,
      age: formData.age,
      country: formData.country,
      occupation: formData.occupation,
      skills: formData.skills,
      goals: formData.goals,
      risk_tolerance: formData.risk_tolerance,
      time_horizon: formData.time_horizon,
      simulation_mode: formData.simulation_mode,
    });

    // Redirect to dashboard where streaming starts
    router.push(`/dashboard?${params.toString()}`);
  };

  return (
    <div className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl rounded-3xl glass-panel p-6 sm:p-10 space-y-8"
      >
        {/* Title Header */}
        <div className="text-center space-y-2">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <BrainCircuit className="h-6 w-6 text-purple-400" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Configure Your Lifepath Pivot</h2>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Choose a domain and enter your details to generate coordinated alternate universes.
          </p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Simulation Modes Grid */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-300">Select Simulation Domain</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {(Object.keys(modeDetails) as SimulationMode[]).map((mode) => {
                const details = modeDetails[mode];
                const Icon = details.icon;
                const isSelected = formData.simulation_mode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setMode(mode)}
                    className={`flex items-center space-x-2.5 p-3 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? `${details.activeColor} shadow-md`
                        : `${details.color} hover:bg-white/5`
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span>{details.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Decision prompt - VOICE INPUT COMPONENT */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="decision" className="text-sm font-bold text-gray-300 flex items-center space-x-1.5">
                <Compass className="h-4 w-4 text-purple-400" />
                <span>The Decision ("What if I...")</span>
              </label>
              <span className="text-[10px] text-gray-500">Voice input supported</span>
            </div>
            
            <div className="relative">
              <textarea
                id="decision"
                name="decision"
                rows={3}
                required
                value={formData.decision}
                onChange={handleChange}
                placeholder={modeDetails[formData.simulation_mode].placeholder}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 pr-12"
              />
              <div className="absolute right-3 bottom-3.5">
                <VoiceInputButton onTranscript={handleVoiceTranscript} />
              </div>
            </div>
          </div>

          {/* Details Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label htmlFor="age" className="text-sm font-bold text-gray-300 flex items-center space-x-1.5">
                <User className="h-4 w-4 text-purple-400" />
                <span>Age</span>
              </label>
              <input
                id="age"
                name="age"
                type="number"
                required
                min={1}
                max={120}
                value={formData.age}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="country" className="text-sm font-bold text-gray-300 flex items-center space-x-1.5">
                <Globe className="h-4 w-4 text-purple-400" />
                <span>Country Target</span>
              </label>
              <input
                id="country"
                name="country"
                type="text"
                required
                value={formData.country}
                onChange={handleChange}
                placeholder="United States, India, Germany..."
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="occupation" className="text-sm font-bold text-gray-300 flex items-center space-x-1.5">
                <Landmark className="h-4 w-4 text-purple-400" />
                <span>Current Occupation</span>
              </label>
              <input
                id="occupation"
                name="occupation"
                type="text"
                required
                value={formData.occupation}
                onChange={handleChange}
                placeholder="CS Student, Sales Manager..."
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Details Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="skills" className="text-sm font-bold text-gray-300 flex items-center space-x-1.5">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <span>Current Skills</span>
              </label>
              <input
                id="skills"
                name="skills"
                type="text"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, Public Speaking, PyTorch (comma separated)"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="goals" className="text-sm font-bold text-gray-300 flex items-center space-x-1.5">
                <Target className="h-4 w-4 text-purple-400" />
                <span>Primary Goals</span>
              </label>
              <input
                id="goals"
                name="goals"
                type="text"
                value={formData.goals}
                onChange={handleChange}
                placeholder="Financial independence, build a business..."
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Preferences */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="risk_tolerance" className="text-sm font-bold text-gray-300">Risk Tolerance</label>
              <select
                id="risk_tolerance"
                name="risk_tolerance"
                value={formData.risk_tolerance}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none"
              >
                <option value="low">Low Risk (Prefers high stability)</option>
                <option value="medium">Medium Risk (Balanced trade-off)</option>
                <option value="high">High Risk (High stakes, high rewards)</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="time_horizon" className="text-sm font-bold text-gray-300">Time Horizon</label>
              <select
                id="time_horizon"
                name="time_horizon"
                value={formData.time_horizon}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none"
              >
                <option value="5">5 Years Progression</option>
                <option value="10">10 Years Progression</option>
                <option value="20">20 Years Progression</option>
              </select>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold py-3.5 transition-all duration-200 shadow-md shadow-purple-500/10 cursor-pointer"
            >
              <BrainCircuit className="h-5 w-5" />
              <span>Explore My Parallel Universes</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
