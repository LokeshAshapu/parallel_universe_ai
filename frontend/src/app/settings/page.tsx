"use client";

import React, { useState, useEffect } from "react";
import { Settings as SettingsIcon, Shield, Database, RefreshCw, Key, Sparkles, Check } from "lucide-react";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");
  const [selectedModel, setSelectedModel] = useState("meta/llama-3.3-70b-instruct");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedKey = localStorage.getItem("nvidia_api_key") || "";
      const storedModel = localStorage.getItem("nvidia_model") || "meta/llama-3.3-70b-instruct";
      setApiKey(storedKey);
      setSelectedModel(storedModel);
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem("nvidia_api_key", apiKey.trim());
      localStorage.setItem("nvidia_model", selectedModel);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleReset = () => {
    if (confirm("Reset all settings to default values?")) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("nvidia_api_key");
        localStorage.removeItem("nvidia_model");
        setApiKey("");
        setSelectedModel("meta/llama-3.3-70b-instruct");
        alert("Settings cleared.");
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 flex-grow">
      {/* Header */}
      <div className="flex items-center space-x-3 border-b border-white/5 pb-6">
        <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
          <SettingsIcon className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Engine Configuration</h2>
          <p className="text-sm text-gray-400">
            Configure your API endpoints, custom model credentials, and local caching.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* API Credentials */}
        <div className="p-6 rounded-2xl glass-panel space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center">
            <Key className="h-4 w-4 text-purple-400 mr-2" />
            NVIDIA API Credentials (Optional Override)
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            By default, the application uses the API Key configured in the backend environment file. 
            If you want to run simulations under your own limits, paste your private NVIDIA NIM Key below. 
            It is stored securely inside your local browser storage.
          </p>

          <div className="space-y-2">
            <label htmlFor="apiKey" className="text-xs font-semibold text-gray-400">
              NVIDIA API Key (nvapi-...)
            </label>
            <input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="nvapi-...................................."
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-purple-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Model Selection */}
        <div className="p-6 rounded-2xl glass-panel space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center">
            <Sparkles className="h-4 w-4 text-purple-400 mr-2" />
            Model Selection
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            Select which large language model to target for the simulation orchestration.
          </p>

          <div className="space-y-2">
            <label htmlFor="model" className="text-xs font-semibold text-gray-400">
              Target NIM Model
            </label>
            <select
              id="model"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none"
            >
              <option value="meta/llama-3.3-70b-instruct">Llama 3.3 70B Instruct (Recommended / Default)</option>
              <option value="meta/llama-3.1-70b-instruct">Llama 3.1 70B Instruct</option>
              <option value="meta/llama-3.1-8b-instruct">Llama 3.1 8B Instruct (Faster / Lower Detail)</option>
            </select>
          </div>
        </div>

        {/* Actions Row */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            <Database className="h-4 w-4" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="submit"
            className="flex items-center space-x-1.5 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
          >
            {saved ? (
              <>
                <Check className="h-4 w-4" />
                <span>Saved Settings!</span>
              </>
            ) : (
              <>
                <Shield className="h-4 w-4" />
                <span>Save Configuration</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
