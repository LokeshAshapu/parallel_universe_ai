"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { History, Calendar, Trash2, ArrowRight, BrainCircuit, Globe, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { getSimulations, deleteSimulation, Simulation } from "@/lib/api";

export default function HistoryPage() {
  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const data = await getSimulations();
      setSimulations(data);
    } catch (err: any) {
      console.error(err);
      setError("Failed to load historical simulations. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (confirm("Are you sure you want to delete this simulation from your history?")) {
      try {
        await deleteSimulation(id);
        setSimulations((prev) => prev.filter((s) => s.id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete simulation.");
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 flex-grow">
      {/* Header */}
      <div className="flex items-center space-x-3 border-b border-white/5 pb-6">
        <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
          <History className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Your Decision Vault</h2>
          <p className="text-sm text-gray-400">
            A chronological record of alternate lives you have explored.
          </p>
        </div>
      </div>

      {/* Main Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
          <RefreshCw className="h-8 w-8 text-purple-400 animate-spin" />
          <p className="text-sm text-gray-500">Retrieving simulation history...</p>
        </div>
      ) : error ? (
        <div className="p-6 rounded-2xl glass-panel text-center space-y-3">
          <p className="text-sm text-rose-400 font-semibold">{error}</p>
          <button
            onClick={fetchHistory}
            className="px-4 py-2 rounded-lg bg-purple-600 text-white font-semibold text-xs hover:bg-purple-500"
          >
            Retry Connection
          </button>
        </div>
      ) : simulations.length === 0 ? (
        <div className="p-10 rounded-2xl glass-panel text-center space-y-6">
          <div className="mx-auto h-12 w-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
            <BrainCircuit className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-white">No Simulations Found</h3>
            <p className="text-sm text-gray-400 max-w-sm mx-auto">
              You haven't run any scenarios yet. Let's configure your very first parallel universe.
            </p>
          </div>
          <Link
            href="/simulate"
            className="inline-flex items-center space-x-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-3 text-sm shadow-md"
          >
            <span>Start Simulating</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {simulations.map((sim, index) => {
              const formattedDate = new Date(sim.created_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              // Build URL to reload dashboard using full database ID
              const viewUrl = `/dashboard?id=${sim.id}`;

              return (
                <motion.div
                  key={sim.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link href={viewUrl} className="block">
                    <div className="p-5 rounded-2xl glass-panel glass-panel-hover flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-2 flex-grow max-w-2xl">
                        <h4 className="text-base font-bold text-white leading-snug group-hover:text-purple-300">
                          "{sim.decision}"
                        </h4>
                        
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center">
                            <Calendar className="h-3.5 w-3.5 mr-1 text-purple-400" />
                            {formattedDate}
                          </span>
                          <span>•</span>
                          <span className="flex items-center">
                            <Globe className="h-3.5 w-3.5 mr-1 text-purple-400" />
                            {sim.country}
                          </span>
                          <span>•</span>
                          <span>Age {sim.age} | {sim.occupation}</span>
                          <span>•</span>
                          <span className="rounded bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 text-[10px] font-semibold text-purple-400 capitalize">
                            {sim.simulation_mode || "Career"} Mode
                          </span>
                        </div>
                      </div>

                      {/* Right actions */}
                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                        {sim.decision_score && (
                          <div className="text-right">
                            <span className="text-[10px] text-gray-500 uppercase font-semibold block">Decision Score</span>
                            <span className="text-lg font-bold text-purple-300">{sim.decision_score}/100</span>
                          </div>
                        )}
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={(e) => handleDelete(sim.id, e)}
                            className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 transition-colors"
                            title="Delete simulation"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          
                          <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 group-hover:text-white group-hover:bg-purple-600 transition-colors">
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
