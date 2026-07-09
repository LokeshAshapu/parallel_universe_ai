"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  Sparkles, Heart, Brain, RefreshCw, Volume2, VolumeX, Share2, 
  ChevronRight, Calendar, Landmark, CheckCircle, ShieldAlert, Award,
  GraduationCap, Briefcase, DollarSign, Rocket, Lightbulb
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

import { streamSimulation, getSimulation, API_URL } from "@/lib/api";
import RadialMeter from "@/components/RadialMeter";
import TimelineVisualizer from "@/components/TimelineVisualizer";
import ComparisonTable from "@/components/ComparisonTable";
import PDFExportButton from "@/components/PDFExportButton";
import { formatCurrency } from "@/lib/utils";

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Input states (managed in state to allow dynamic loading from API or URL)
  const [decision, setDecision] = useState("");
  const [age, setAge] = useState(25);
  const [country, setCountry] = useState("");
  const [occupation, setOccupation] = useState("");
  const [skills, setSkills] = useState("");
  const [goals, setGoals] = useState("");
  const [riskTolerance, setRiskTolerance] = useState("medium");
  const [timeHorizon, setTimeHorizon] = useState("10");
  const [simulationMode, setSimulationMode] = useState("career");

  // Streaming & loading states
  const [streamStatus, setStreamStatus] = useState({
    status: "connecting",
    message: "Initializing universe pathways..."
  });
  
  const [isStreaming, setIsStreaming] = useState(true);
  const [data, setData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"A" | "B" | "C" | "D">("A");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);

  // Trigger streaming simulation or cache fetch on mount
  useEffect(() => {
    const id = searchParams.get("id");

    if (id) {
      // 1. Fetch past simulation from database
      setIsStreaming(true);
      setStreamStatus({ status: "loading", message: "Fetching saved simulation from vault..." });
      
      getSimulation(id)
        .then((sim) => {
          setDecision(sim.decision);
          setAge(sim.age);
          setCountry(sim.country);
          setOccupation(sim.occupation);
          setSkills(sim.skills || "");
          setGoals(sim.goals || "");
          setRiskTolerance(sim.risk_tolerance);
          setTimeHorizon(sim.time_horizon);
          setSimulationMode(sim.simulation_mode || "career");
          setData(sim.timelines);
          setIsStreaming(false);
          setStreamStatus({ status: "complete", message: "Simulation retrieved." });
        })
        .catch((err) => {
          console.error(err);
          setIsStreaming(false);
          setStreamStatus({ status: "error", message: "Failed to locate this simulation in the database." });
        });
    } else {
      // 2. Load from URL search parameters and run a new streaming simulation
      const pDecision = searchParams.get("decision") || "";
      const pAge = parseInt(searchParams.get("age") || "25");
      const pCountry = searchParams.get("country") || "";
      const pOccupation = searchParams.get("occupation") || "";
      const pSkills = searchParams.get("skills") || "";
      const pGoals = searchParams.get("goals") || "";
      const pRiskTolerance = searchParams.get("risk_tolerance") || "medium";
      const pTimeHorizon = searchParams.get("time_horizon") || "10";
      const pSimulationMode = searchParams.get("simulation_mode") || "career";

      if (!pDecision || !pCountry || !pOccupation) {
        router.push("/simulate");
        return;
      }

      setDecision(pDecision);
      setAge(pAge);
      setCountry(pCountry);
      setOccupation(pOccupation);
      setSkills(pSkills);
      setGoals(pGoals);
      setRiskTolerance(pRiskTolerance);
      setTimeHorizon(pTimeHorizon);
      setSimulationMode(pSimulationMode);

      setIsStreaming(true);
      
      streamSimulation(
        {
          decision: pDecision,
          age: pAge,
          country: pCountry,
          occupation: pOccupation,
          skills: pSkills,
          goals: pGoals,
          risk_tolerance: pRiskTolerance,
          time_horizon: pTimeHorizon,
          simulation_mode: pSimulationMode,
        },
        (status, message) => {
          setStreamStatus({ status, message });
        },
        (partialData) => {
          setData(partialData);
        },
        (simulationId) => {
          setIsStreaming(false);
          setStreamStatus({ status: "complete", message: "Simulation generated successfully." });
          
          // Confetti!
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#a855f7", "#3b82f6", "#10b981", "#ec4899"]
          });
          
          // Re-route to standard URL containing ID, without reloading the page, to allow clean sharing
          if (simulationId && simulationId !== "mock-simulation-uuid") {
            const nextUrl = `/dashboard?id=${simulationId}`;
            window.history.replaceState({ ...window.history.state, as: nextUrl, url: nextUrl }, "", nextUrl);
          }
        },
        (errorMsg) => {
          setIsStreaming(false);
          setStreamStatus({ status: "error", message: `Failure: ${errorMsg}` });
        }
      );
    }

    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [searchParams, router]);

  // Voice Narration
  const toggleNarration = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const currentTimeline = data?.[activeTab];
    if (!currentTimeline) return;

    const speechText = `Timeline ${activeTab}. ${currentTimeline.summary}. Career outlook: ${currentTimeline.career}. Health index: ${currentTimeline.health}. Strategic advice: ${currentTimeline.recommendation}`;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    
    utterance.onend = () => {
      setIsSpeaking(false);
    };
    
    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Share simulation link
  const handleShare = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Custom SVG line chart plotting
  const renderSVGChart = (incomeList: number[], nwList: number[]) => {
    if (!incomeList || !nwList || incomeList.length === 0) return null;

    const width = 500;
    const height = 180;
    const padding = 35;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const maxVal = Math.max(...incomeList, ...nwList, 10000);
    const minVal = Math.min(...incomeList, ...nwList, 0);
    const range = maxVal - minVal;

    const getX = (index: number) => padding + (index / (incomeList.length - 1)) * chartWidth;
    const getY = (val: number) => height - padding - ((val - minVal) / range) * chartHeight;

    // Build SVG Path Strings
    const incomePoints = incomeList.map((val, idx) => `${getX(idx)},${getY(val)}`).join(" ");
    const nwPoints = nwList.map((val, idx) => `${getX(idx)},${getY(val)}`).join(" ");

    return (
      <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id="income-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="nw-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(255,255,255,0.05)" />
        <line x1={padding} y1={height/2} x2={width - padding} y2={height/2} stroke="rgba(255,255,255,0.05)" />
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(255,255,255,0.1)" />

        {/* Areas under line */}
        <polygon
          points={`${padding},${height-padding} ${incomePoints} ${width-padding},${height-padding}`}
          fill="url(#income-grad)"
        />
        <polygon
          points={`${padding},${height-padding} ${nwPoints} ${width-padding},${height-padding}`}
          fill="url(#nw-grad)"
        />

        {/* Path Lines */}
        <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points={incomePoints} />
        <polyline fill="none" stroke="#3b82f6" strokeWidth="2.5" points={nwPoints} />

        {/* Dots */}
        {incomeList.map((val, idx) => (
          <circle key={`inc-${idx}`} cx={getX(idx)} cy={getY(val)} r="3" fill="#10b981" />
        ))}
        {nwList.map((val, idx) => (
          <circle key={`nw-${idx}`} cx={getX(idx)} cy={getY(val)} r="3" fill="#3b82f6" />
        ))}

        {/* X Axis Labels */}
        {incomeList.map((_, idx) => (
          <text
            key={`lbl-${idx}`}
            x={getX(idx)}
            y={height - 12}
            fill="#718096"
            fontSize="9"
            textAnchor="middle"
          >
            Yr {idx + 1}
          </text>
        ))}

        {/* Y Axis Min/Max Labels */}
        <text x={padding - 5} y={padding + 4} fill="#a0aec0" fontSize="8" textAnchor="end">
          {formatCurrency(maxVal)}
        </text>
        <text x={padding - 5} y={height - padding + 2} fill="#a0aec0" fontSize="8" textAnchor="end">
          {formatCurrency(minVal)}
        </text>
      </svg>
    );
  };

  const getTabLabel = (key: string) => {
    switch (key) {
      case "A": return "Optimistic";
      case "B": return "Balanced";
      case "C": return "High Risk";
      case "D": return "Unexpected";
      default: return "";
    }
  };

  const getModeBadge = (mode: string) => {
    switch (mode) {
      case "education": return { label: "Education", icon: GraduationCap, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" };
      case "finance": return { label: "Finance", icon: DollarSign, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" };
      case "startup": return { label: "Startup", icon: Rocket, color: "text-orange-400 bg-orange-500/10 border-orange-500/20" };
      case "personal": return { label: "Personal", icon: Heart, color: "text-pink-400 bg-pink-500/10 border-pink-500/20" };
      case "general": return { label: "Macro/General", icon: Lightbulb, color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20" };
      default: return { label: "Career", icon: Briefcase, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" };
    }
  };

  // Main UI Render states
  if (isStreaming && !data) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="relative mx-auto h-16 w-16 flex items-center justify-center">
            <RefreshCw className="h-8 w-8 text-purple-400 animate-spin" />
            <div className="absolute inset-0 border border-purple-500/20 rounded-full animate-ping" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white uppercase tracking-wider text-glow-purple">
              {streamStatus.status === "loading" ? "Retrieving Vault..." : "Simulating Universes..."}
            </h3>
            <p className="text-sm text-gray-400">{streamStatus.message}</p>
          </div>

          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 animate-pulse-slow w-[65%]" />
          </div>
        </div>
      </div>
    );
  }

  const activeTimeline = data?.[activeTab];
  const badgeDetails = getModeBadge(simulationMode);
  const BadgeIcon = badgeDetails.icon;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 flex-grow">
      {/* Top Banner Summary */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/5 pb-6 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest flex items-center">
              <Sparkles className="h-3 w-3 mr-1" />
              <span>Alternate Universe Simulation</span>
            </span>
            <span className={`flex items-center space-x-1 border rounded-full px-2 py-0.5 text-[10px] font-bold ${badgeDetails.color}`}>
              <BadgeIcon className="h-3 w-3" />
              <span>{badgeDetails.label}</span>
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">"{decision}"</h2>
          <p className="text-xs text-gray-400">
            Profile: Age {age} | Set in {country} | Current Occupation: {occupation}
          </p>
        </div>

        {/* Quick Toolbar */}
        <div className="flex flex-wrap gap-2.5 no-print">
          <button
            onClick={toggleNarration}
            className={`flex items-center space-x-1.5 px-4 py-2 text-sm font-semibold rounded-lg border transition-all ${
              isSpeaking
                ? "bg-rose-500/20 border-rose-500/40 text-rose-400"
                : "bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10"
            }`}
          >
            {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            <span>{isSpeaking ? "Mute Narration" : "Listen Pathway"}</span>
          </button>
          
          <button
            onClick={handleShare}
            className="flex items-center space-x-1.5 rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <Share2 className="h-4 w-4" />
            <span>{copied ? "Copied!" : "Share Link"}</span>
          </button>

          <PDFExportButton />
        </div>
      </div>

      {/* Primary Analytics Row */}
      {data && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-3 space-y-6">
            {/* Timeline Tabs */}
            <div className="flex border-b border-white/5 no-print">
              {(["A", "B", "C", "D"] as const).map((key) => {
                const isSelected = activeTab === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 font-semibold text-sm border-b-2 transition-all ${
                      isSelected
                        ? "border-purple-500 text-purple-300 bg-purple-500/5"
                        : "border-transparent text-gray-400 hover:text-white hover:bg-white/2"
                    }`}
                  >
                    {getTabLabel(key)}
                  </button>
                );
              })}
            </div>

            {/* Selected Timeline Dashboard Panel */}
            <AnimatePresence mode="wait">
              {activeTimeline ? (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Summary Card */}
                  <div className="p-6 rounded-2xl glass-panel space-y-3">
                    <h3 className="text-lg font-bold text-white">Summary Narrative</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {activeTimeline.summary}
                    </p>
                  </div>

                  {/* SVG Chart & Details Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* SVG Chart Card */}
                    <div className="p-6 rounded-2xl glass-panel flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white mb-1">Financial Trajectory</h4>
                        <div className="flex items-center space-x-4 mb-4 text-[10px] text-gray-400">
                          <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-emerald-400 mr-1.5" />Income</span>
                          <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-blue-400 mr-1.5" />Net Worth</span>
                        </div>
                      </div>
                      
                      <div className="h-44 flex items-center justify-center">
                        {renderSVGChart(
                          activeTimeline.finance?.income_progression,
                          activeTimeline.finance?.net_worth_progression
                        )}
                      </div>
                    </div>

                    {/* Aspects details */}
                    <div className="p-6 rounded-2xl glass-panel space-y-4">
                      <h4 className="text-sm font-bold text-white">Life Dimensions</h4>
                      <div className="space-y-3 text-xs leading-relaxed text-gray-300">
                        <div>
                          <strong className="text-purple-400 block mb-0.5">Career & Skills</strong>
                          <p>{activeTimeline.career}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {activeTimeline.skills?.map((sk: string, idx: number) => (
                              <span key={idx} className="bg-white/5 border border-white/5 rounded px-2 py-0.5 text-[10px] text-gray-400">
                                {sk}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="border-t border-white/5 pt-3">
                          <strong className="text-blue-400 block mb-0.5">Relationships & Social</strong>
                          <p>{activeTimeline.relationships}</p>
                        </div>
                        <div className="border-t border-white/5 pt-3">
                          <strong className="text-pink-400 block mb-0.5">Lifestyle & Health</strong>
                          <p>{activeTimeline.health}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Risks & Opportunities list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl glass-panel border-rose-500/10 bg-rose-500/[0.01]">
                      <h4 className="text-sm font-bold text-rose-400 mb-3 flex items-center space-x-1.5">
                        <ShieldAlert className="h-4 w-4" />
                        <span>Biggest Path Risks</span>
                      </h4>
                      <ul className="list-disc pl-4 space-y-2 text-xs text-gray-300 leading-relaxed">
                        {activeTimeline.risks?.map((risk: string, i: number) => (
                          <li key={i}>{risk}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 rounded-2xl glass-panel border-emerald-500/10 bg-emerald-500/[0.01]">
                      <h4 className="text-sm font-bold text-emerald-400 mb-3 flex items-center space-x-1.5">
                        <Award className="h-4 w-4" />
                        <span>Biggest Path Opportunities</span>
                      </h4>
                      <ul className="list-disc pl-4 space-y-2 text-xs text-gray-300 leading-relaxed">
                        {activeTimeline.opportunities?.map((opp: string, i: number) => (
                          <li key={i}>{opp}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Timeline Progression tree */}
                  <div className="p-6 rounded-2xl glass-panel">
                    <h3 className="text-lg font-bold text-white mb-4">Yearly Progression</h3>
                    <TimelineVisualizer events={activeTimeline.yearly_events} />
                  </div>
                </motion.div>
              ) : (
                <div className="flex justify-center items-center h-48 text-gray-500">
                  Timeline rendering...
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Metrics panel */}
          <div className="space-y-6">
            {/* Decision compatibility score */}
            <div className="p-6 rounded-2xl glass-panel text-center space-y-3 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Decision Score</h4>
              <div className="text-4xl sm:text-5xl font-extrabold text-white bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {data.decision_score}/100
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Reflects alignment with age, target country, stated goals, and current skillsets.
              </p>
            </div>

            {/* Recommended timeline indicator */}
            <div className="p-6 rounded-2xl glass-panel space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Best Recommended Path</h4>
              <div className="flex items-center space-x-2 text-purple-400 font-bold">
                <CheckCircle className="h-5 w-5" />
                <span>Timeline {data.recommended_timeline} ({getTabLabel(data.recommended_timeline)})</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Our advisors recommend this path as it offers the optimized trade-off between wellbeing and finance.
              </p>
            </div>

            {/* Opportunity Meter */}
            <RadialMeter value={data.opportunity_meter} label="Opportunity Meter" colorType="emerald" />

            {/* Risk Meter */}
            <RadialMeter value={data.risk_meter} label="Risk Meter" colorType="rose" />
          </div>
        </div>
      )}

      {/* Comparison table section */}
      {data && (
        <div className="space-y-4 pt-6 border-t border-white/5">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">Universal Matrix Comparison</h3>
            <p className="text-xs text-gray-400">
              Review how each parallel future compares on strategic parameters.
            </p>
          </div>
          <ComparisonTable timelines={data} recommended={data.recommended_timeline} />

          {/* Macro Synthesis summary */}
          <div className="p-6 rounded-2xl glass-panel bg-white/[0.01] mt-6">
            <h4 className="text-sm font-bold text-white mb-2">Orchestration Synthesis</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              {data.comparison_summary}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="flex-grow flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <div className="text-center space-y-4">
          <RefreshCw className="h-8 w-8 text-purple-400 animate-spin mx-auto" />
          <p className="text-sm text-gray-400">Loading dashboard parameters...</p>
        </div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
