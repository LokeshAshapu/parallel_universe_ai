"use client";

import React from "react";
import { Download } from "lucide-react";

export default function PDFExportButton() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <button
      onClick={handlePrint}
      className="flex items-center space-x-2 rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
    >
      <Download className="h-4 w-4" />
      <span>Export Simulation</span>
    </button>
  );
}
