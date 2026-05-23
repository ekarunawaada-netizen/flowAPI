"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function LandingPage() {
  const [url, setUrl] = useState("https://example-news-site.com/tech");
  const [schema, setSchema] = useState(
    JSON.stringify(
      {
        articles: [{ title: "string", author: "string", category: "string" }],
      },
      null,
      2
    )
  );
  const [status, setStatus] = useState<"idle" | "loading-step-1" | "loading-step-2" | "success">("idle");
  const [latency, setLatency] = useState(0);

  const handleExtract = () => {
    if (!url) return;

    setStatus("loading-step-1");
    setLatency(0);

    // Step 1 Simulation
    setTimeout(() => {
      setStatus("loading-step-2");

      // Step 2 Simulation
      setTimeout(() => {
        setStatus("success");
        setLatency(Math.floor(Math.random() * 150) + 350); // 350ms - 500ms
      }, 1000);
    }, 1000);
  };

  return (
    <>
      <Navbar />

      {/* Main Content Canvas */}
      <main className="flex-grow z-10 relative">
        <div className="ambient-glow"></div>

        {/* Hero Section */}
        <section id="features" className="w-full max-w-[1200px] mx-auto px-margin-desktop py-[100px] flex flex-col items-center text-center gap-lg relative z-10">
          <div className="inline-flex items-center gap-2 px-md py-xs rounded-full border border-outline-variant bg-surface-container-low text-on-surface-variant font-label-caps text-label-caps animate-fade-in">
            <span>🚀</span> Versi 2.1 kini dirilis secara publik
          </div>
          
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg max-w-4xl text-on-surface tracking-tight leading-tight">
            Flow Web Data, AI Intelligence, and Automated APIs in One Interface.
          </h1>
          
          <p className="max-w-2xl text-on-surface-variant text-body-base text-zinc-400">
            Build robust, scalable backend infrastructure in minutes. Extract structural data from any webpage, process it through semantic AI models, and expose it instantly via high-performance REST endpoints. No maintenance required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-md mt-sm">
            <Link 
              href="/register" 
              className="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-xl py-md rounded-lg hover:brightness-110 transition-all shadow-[0_0_15px_rgba(124,58,237,0.2)] flex items-center justify-center gap-2"
            >
              Start Flowing - Gratis 200 Kredit
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            <a 
              href="#playground" 
              className="border border-outline-variant text-on-surface font-label-caps text-label-caps px-xl py-md rounded-lg hover:border-outline hover:bg-surface-container-low transition-colors flex items-center justify-center"
            >
              Coba Live Demo
            </a>
          </div>
        </section>

        {/* Interactive Playground Section */}
        <section id="playground" className="w-full max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop pb-[120px] relative z-10 scroll-mt-20">
          <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden shadow-2xl flex flex-col">
            {/* Card Header */}
            <div className="flex items-center justify-between px-lg py-md border-b border-outline-variant bg-surface-container-low">
              <div className="flex items-center gap-sm">
                <div className={`w-2 h-2 rounded-full bg-primary ${status !== "idle" ? "animate-pulse" : ""}`}></div>
                <span className="font-label-caps text-label-caps text-on-surface">Live API Playground</span>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-outline-variant/50"></div>
                <div className="w-3 h-3 rounded-full bg-outline-variant/50"></div>
                <div className="w-3 h-3 rounded-full bg-outline-variant/50"></div>
              </div>
            </div>

            {/* Card Body (Split Layout) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[440px]">
              {/* Left: Control Panel */}
              <div className="p-lg flex flex-col gap-lg border-b lg:border-b-0 lg:border-r border-outline-variant bg-zinc-900/20">
                <div>
                  <label className="block font-label-caps text-label-caps text-on-surface-variant mb-sm">Target URL</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">link</span>
                    <input 
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-xl pr-md py-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-code-sm text-code-sm" 
                      placeholder="https://..." 
                      type="url" 
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  <label className="block font-label-caps text-label-caps text-on-surface-variant mb-sm">Extraction Schema (JSON Schema)</label>
                  <textarea 
                    className="w-full flex-1 bg-surface-container-lowest border border-outline-variant rounded-lg p-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-code-sm text-code-sm h-48 resize-none" 
                    placeholder='{"articles": [{"title": "string"}]}'
                    value={schema}
                    onChange={(e) => setSchema(e.target.value)}
                  ></textarea>
                </div>

                <div className="pt-md border-t border-outline-variant/50">
                  <button 
                    onClick={handleExtract}
                    disabled={status !== "idle" && status !== "success"}
                    className="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps px-md py-md rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>⚡</span>
                    {status === "idle" || status === "success" ? "Extract Data" : "Executing Flow..."}
                  </button>
                </div>
              </div>

              {/* Right: Output Terminal */}
              <div className="bg-surface-container-lowest p-lg font-code-sm text-code-sm overflow-x-auto relative group flex flex-col justify-between">
                <div className="absolute top-md right-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(
                        status === "success" 
                          ? JSON.stringify({ status: "success", latency_ms: latency, url, data: { articles: [{ title: "AI-Powered Scraper Release", author: "Dev Team", category: "News" }] } }, null, 2)
                          : "// Waiting for execution..."
                      );
                    }}
                    className="p-xs bg-surface-variant rounded text-on-surface hover:text-primary border border-outline-variant cursor-pointer"
                    title="Copy Output"
                  >
                    <span className="material-symbols-outlined text-[16px]">content_copy</span>
                  </button>
                </div>

                <div className="flex-1 font-mono text-[13px] leading-relaxed select-text">
                  {status === "idle" && (
                    <pre className="text-on-surface-variant">
                      <code>
                        <span className="text-outline">// Masukkan URL di samping untuk melihat hasil JSON...</span>{"\n"}
                        <span className="text-outline">// Menunggu input dari pengguna...</span>{"\n\n"}
                        <span className="text-outline">{"{"}</span>{"\n"}
                        {"  "}<span className="text-primary">&quot;status&quot;</span>: <span className="text-tertiary">&quot;idle&quot;</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;latency_ms&quot;</span>: <span className="text-tertiary">0</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;data&quot;</span>: <span className="text-tertiary">null</span>{"\n"}
                        <span className="text-outline">{"}"}</span>
                      </code>
                    </pre>
                  )}

                  {status === "loading-step-1" && (
                    <pre className="text-warning">
                      <code>
                        <span className="text-warning">// STEP 1: Launching Headless Chromium & bypassing Cloudflare...</span>{"\n"}
                        <span className="text-warning">// Loading proxy rotation... OK</span>{"\n\n"}
                        <span className="text-outline">{"{"}</span>{"\n"}
                        {"  "}<span className="text-primary">&quot;status&quot;</span>: <span className="text-warning">&quot;extracting_dom&quot;</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;progress&quot;</span>: <span className="text-warning">40</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;data&quot;</span>: <span className="text-outline">null</span>{"\n"}
                        <span className="text-outline">{"}"}</span>
                      </code>
                    </pre>
                  )}

                  {status === "loading-step-2" && (
                    <pre className="text-primary">
                      <code>
                        <span className="text-primary">// STEP 2: Feeding DOM markdown into Gemini 1.5 Flash...</span>{"\n"}
                        <span className="text-primary">// Applying JSON Schema transformation...</span>{"\n\n"}
                        <span className="text-outline">{"{"}</span>{"\n"}
                        {"  "}<span className="text-primary">&quot;status&quot;</span>: <span className="text-primary">&quot;ai_stitching&quot;</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;progress&quot;</span>: <span className="text-primary">80</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;data&quot;</span>: <span className="text-outline">null</span>{"\n"}
                        <span className="text-outline">{"}"}</span>
                      </code>
                    </pre>
                  )}

                  {status === "success" && (
                    <pre className="text-[#a8c7fa]">
                      <code>
                        <span className="text-emerald-400">// Status: 200 OK</span>{"\n"}
                        <span className="text-emerald-400">// Execution complete. Payload formatted.</span>{"\n\n"}
                        <span className="text-outline">{"{"}</span>{"\n"}
                        {"  "}<span className="text-primary">&quot;status&quot;</span>: <span className="text-emerald-400">&quot;success&quot;</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;latency_ms&quot;</span>: <span className="text-tertiary">{latency}</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;url&quot;</span>: <span className="text-emerald-400">&quot;{url}&quot;</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;data&quot;</span>: <span className="text-outline">{"{"}</span>{"\n"}
                        {"    "}<span className="text-primary">&quot;articles&quot;</span>: <span className="text-outline">[</span>{"\n"}
                        {"      "}<span className="text-outline">{"{"}</span>{"\n"}
                        {"        "}<span className="text-primary">&quot;title&quot;</span>: <span className="text-emerald-400">&quot;Unlocking Semantic Web Scraping with AI Agents&quot;</span>,{"\n"}
                        {"        "}<span className="text-primary">&quot;author&quot;</span>: <span className="text-emerald-400">&quot;Sarah Jenkins&quot;</span>,{"\n"}
                        {"        "}<span className="text-primary">&quot;category&quot;</span>: <span className="text-emerald-400">&quot;Tech&quot;</span>{"\n"}
                        {"      "}<span className="text-outline">{"}"}</span>,{"\n"}
                        {"      "}<span className="text-outline">{"{"}</span>{"\n"}
                        {"        "}<span className="text-primary">&quot;title&quot;</span>: <span className="text-emerald-400">&quot;Next-Gen REST Endpoints: Schema-to-API Automations&quot;</span>,{"\n"}
                        {"        "}<span className="text-primary">&quot;author&quot;</span>: <span className="text-emerald-400">&quot;David Chen&quot;</span>,{"\n"}
                        {"        "}<span className="text-primary">&quot;category&quot;</span>: <span className="text-emerald-400">&quot;News&quot;</span>{"\n"}
                        {"      "}<span className="text-outline">{"}"}</span>{"\n"}
                        {"    "}<span className="text-outline">]</span>{"\n"}
                        {"  "}<span className="text-outline">{"}"}</span>{"\n"}
                        <span className="text-outline">{"}"}</span>
                      </code>
                    </pre>
                  )}
                </div>

                {status === "success" && (
                  <div className="mt-md pt-sm border-t border-outline-variant/30 flex items-center justify-between text-xs text-on-surface-variant font-mono">
                    <span>Latency: {latency}ms</span>
                    <span className="text-emerald-400">Quota: -1 Credit</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
