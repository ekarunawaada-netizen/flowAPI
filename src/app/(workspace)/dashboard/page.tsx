"use client";

import { useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [apiKey, setApiKey] = useState("sk_live_flow_abc123def456ghi789jkl012m");
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRegenerate = () => {
    if (!window.confirm("Are you sure you want to revoke and regenerate this API key? Old key will stop working immediately.")) {
      return;
    }
    setIsRegenerating(true);
    setTimeout(() => {
      const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
      let randKey = "sk_live_flow_";
      for (let i = 0; i < 25; i++) {
        randKey += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setApiKey(randKey);
      setIsRegenerating(false);
    }, 800);
  };

  return (
    <main className="p-margin-mobile md:p-gutter min-h-screen flex flex-col gap-xl bg-background relative select-text">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[400px] bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Header Section */}
      <header className="flex flex-col gap-xs relative z-10">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface m-0 tracking-tight">
          Control Center
        </h1>
        <p className="font-body-base text-body-base text-on-surface-variant text-zinc-400">
          Pantau metrik penggunaan API dan performa infrastruktur harianmu.
        </p>
      </header>

      {/* Metrics Grid (3 Column) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-md relative z-10">
        {/* Metric Card 1: API Credits */}
        <div className="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]">
          <div className="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
            <span className="material-symbols-outlined text-[48px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              toll
            </span>
          </div>
          <div className="flex items-center gap-xs text-on-surface-variant">
            <span className="font-label-caps text-label-caps uppercase text-xs">Sisa Kredit API</span>
          </div>
          <div className="flex items-baseline gap-sm">
            <span className="font-code-sm text-[32px] font-bold text-on-surface leading-none">12,450</span>
          </div>
          <div className="mt-auto pt-sm">
            <span className="inline-block bg-surface-container-high border border-outline-variant rounded px-2 py-1 font-code-sm text-[12px] text-on-surface-variant">
              Starter packet
            </span>
          </div>
        </div>

        {/* Metric Card 2: Total Requests */}
        <div className="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]">
          <div className="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
            <span className="material-symbols-outlined text-[48px] text-primary">
              data_usage
            </span>
          </div>
          <div className="flex items-center gap-xs text-on-surface-variant">
            <span className="font-label-caps text-label-caps uppercase text-xs">Total API Request (24h)</span>
          </div>
          <div className="flex items-baseline gap-sm">
            <span className="font-code-sm text-[32px] font-bold text-on-surface leading-none">3,420</span>
          </div>
          <div className="mt-auto pt-sm">
            <span className="inline-flex items-center gap-xs text-[12px] font-code-sm text-[#4ade80] bg-[#4ade80]/10 border border-[#4ade80]/20 rounded px-2 py-1">
              <span className="material-symbols-outlined text-[14px]">trending_up</span> 15%
            </span>
          </div>
        </div>

        {/* Metric Card 3: Latency */}
        <div className="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]">
          <div className="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
            <span className="material-symbols-outlined text-[48px] text-primary">
              speed
            </span>
          </div>
          <div className="flex items-center gap-xs text-on-surface-variant">
            <span className="font-label-caps text-label-caps uppercase text-xs">Avg Server Latency</span>
          </div>
          <div className="flex items-baseline gap-sm">
            <span className="font-code-sm text-[32px] font-bold text-on-surface leading-none">142</span>
            <span className="font-code-sm text-on-surface-variant ml-xs text-sm">ms</span>
          </div>
          <div className="mt-auto pt-sm">
            <span className="inline-flex items-center gap-xs text-[12px] font-code-sm text-primary bg-primary/10 border border-primary/20 rounded px-2 py-1">
              Status: Optimal
            </span>
          </div>
        </div>
      </section>

      {/* API Key Widget (Full Width) */}
      <section id="api-keys" className="bg-surface border border-outline-variant rounded-xl flex flex-col relative z-10 scroll-mt-24">
        <div className="px-lg py-md border-b border-outline-variant flex items-center justify-between bg-zinc-900/50">
          <h2 className="font-headline-md text-headline-md text-on-surface text-[18px]">Production API Key</h2>
          <div className="flex items-center gap-xs">
            <span className="w-2 h-2 rounded-full bg-[#4ade80] shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
            <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider ml-1">Live</span>
          </div>
        </div>
        
        <div className="p-lg flex flex-col md:flex-row gap-md items-start md:items-center justify-between bg-zinc-950/20 rounded-b-xl">
          <div className="w-full md:w-2/3 flex flex-col gap-xs">
            <label className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider ml-1">Secret Key</label>
            <div className="relative flex items-center w-full">
              <input 
                className="w-full bg-surface-container-lowest border border-outline-variant text-on-surface font-code-sm text-code-sm rounded py-sm px-md pr-10 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-mono select-all" 
                id="api-key-input" 
                readOnly 
                type={showKey ? "text" : "password"} 
                value={apiKey}
              />
              <button 
                className="absolute right-2 p-xs text-on-surface-variant hover:text-primary transition-colors rounded cursor-pointer"
                onClick={() => setShowKey(!showKey)}
                title={showKey ? "Hide API Key" : "Show API Key"}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showKey ? "visibility_off" : "visibility"}
                </span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-sm mt-4 md:mt-0 md:self-end w-full md:w-auto">
            <button 
              className="flex-1 md:flex-initial px-md py-sm bg-transparent border border-outline-variant rounded text-on-surface hover:bg-surface-variant hover:border-outline transition-colors flex items-center justify-center gap-xs group cursor-pointer"
              onClick={handleCopy}
            >
              <span className="material-symbols-outlined text-[18px] group-hover:text-primary">
                {copied ? "check" : "content_copy"}
              </span>
              <span className="font-label-caps text-label-caps">{copied ? "Copied!" : "Copy"}</span>
            </button>

            <button 
              className="flex-1 md:flex-initial px-md py-sm bg-transparent border border-error/20 rounded text-error hover:bg-error/10 hover:border-error/50 transition-colors flex items-center justify-center gap-xs cursor-pointer disabled:opacity-50"
              onClick={handleRegenerate}
              disabled={isRegenerating}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isRegenerating ? "hourglass_empty" : "autorenew"}
              </span>
              <span className="font-label-caps text-label-caps">
                {isRegenerating ? "Regenerating..." : "Revoke & Regenerate"}
              </span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
