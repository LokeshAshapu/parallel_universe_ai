import Link from "next/link";
import { AlertTriangle, Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-black/60 backdrop-blur-md py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-2">
            <Compass className="h-5 w-5 text-purple-400" />
            <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Parallel Universe AI
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
            <Link href="/simulate" className="hover:text-purple-400 transition-colors">
              New Simulation
            </Link>
            <Link href="/history" className="hover:text-purple-400 transition-colors">
              Saved Histories
            </Link>
            <Link href="/about" className="hover:text-purple-400 transition-colors">
              Methodology
            </Link>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 border-t border-white/5 pt-6 flex items-start space-x-3 text-[11px] text-gray-500 max-w-3xl mx-auto md:text-center md:justify-center md:items-center">
          <AlertTriangle className="h-4 w-4 text-purple-500/60 shrink-0 md:inline-block md:mr-1" />
          <p className="leading-relaxed">
            <strong className="text-gray-400">Scenario Simulation Disclaimer:</strong> This application is an interactive AI simulation. 
            All simulated careers, finances, health indicators, and relationships represent hypothetical scenarios based on macro trends 
            and probabilistic LLM generation. This platform <span className="text-purple-300 font-semibold">does not predict the future</span> or guarantee outcomes.
          </p>
        </div>

        <div className="mt-4 text-center text-[10px] text-gray-600">
          © {new Date().getFullYear()} Parallel Universe AI. Powered by NVIDIA NIM Llama 3.3.
        </div>
      </div>
    </footer>
  );
}
