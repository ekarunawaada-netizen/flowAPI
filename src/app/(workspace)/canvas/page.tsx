"use client";

import { useState, useEffect } from "react";

type AdapterType = "social" | "ecom" | "news" | "custom";
type EngineType = "gemini-flash" | "gemini-pro" | "bypass";
type TabType = "json" | "curl" | "node";

export default function CanvasPage() {
  const [adapter, setAdapter] = useState<AdapterType>("social");
  const [sourceUrl, setSourceUrl] = useState("https://instagram.com/p/C7X3yZaM");
  const [proxyRotation, setProxyRotation] = useState(true);
  const [engine, setEngine] = useState<EngineType>("gemini-flash");
  const [prompt, setPrompt] = useState(
    "Extract the core profile metrics and format as strict JSON matching the schema below. Ignore promotional pinned posts."
  );
  
  const [activeTab, setActiveTab] = useState<TabType>("json");
  const [status, setStatus] = useState<"idle" | "running-step-1" | "running-step-2" | "success">("idle");
  const [latency, setLatency] = useState(0);
  const [creditsCost, setCreditsCost] = useState(0);
  const [copied, setCopied] = useState(false);

  // Automatically update source URL placeholder when adapter changes
  useEffect(() => {
    switch (adapter) {
      case "social":
        setSourceUrl("https://instagram.com/p/C7X3yZaM");
        setPrompt("Extract the core profile metrics and format as strict JSON matching the schema below. Ignore promotional pinned posts.");
        break;
      case "ecom":
        setSourceUrl("https://amazon.com/dp/B08N5WRWNW");
        setPrompt("Extract the product title, current price, rating count, stock availability, and main specifications.");
        break;
      case "news":
        setSourceUrl("https://techcrunch.com/2024/05/20/ai-scraping");
        setPrompt("Extract the article headline, author name, publication date, and a bulleted executive summary.");
        break;
      case "custom":
        setSourceUrl("https://api.my-app.com/v1/user-activity");
        setPrompt("Parse raw webhook text into standardized transaction logs schema.");
        break;
    }
  }, [adapter]);

  const handleRunExecution = () => {
    setStatus("running-step-1");
    setLatency(0);

    setTimeout(() => {
      setStatus("running-step-2");

      setTimeout(() => {
        setStatus("success");
        setLatency(Math.floor(Math.random() * 200) + 250); // 250ms - 450ms
        setCreditsCost(engine === "gemini-pro" ? 5 : engine === "gemini-flash" ? 3 : 1);
      }, 1000);
    }, 1000);
  };

  const getCurlCode = () => {
    return `curl -X POST https://api.flowapi.com/v1/flows/execute \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "${sourceUrl}",
    "adapter": "${adapter}",
    "engine": "${engine}",
    "prompt": "${prompt.replace(/\n/g, " ")}"
  }'`;
  };

  const getNodeCode = () => {
    return `const fetch = require('node-fetch');

const runFlow = async () => {
  const response = await fetch('https://api.flowapi.com/v1/flows/execute', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      url: '${sourceUrl}',
      adapter: '${adapter}',
      engine: '${engine}',
      prompt: '${prompt.replace(/\n/g, " ")}'
    })
  });
  
  const result = await response.json();
  console.log(JSON.stringify(result, null, 2));
};

runFlow();`;
  };

  const getJsonOutput = () => {
    switch (adapter) {
      case "social":
        return {
          status: "success",
          execution_time_ms: latency,
          adapter: "social_media_scraper",
          data: {
            username: "johndoe_dev",
            followers: 142500,
            engagement_rate: 4.2,
            bio: "Building automated scraping pipelines. Tech Enthusiast.",
            recent_post: {
              likes: 4210,
              comments: 185,
              caption: "Semantic AI models are changing how we build APIs! #dev #web3"
            }
          }
        };
      case "ecom":
        return {
          status: "success",
          execution_time_ms: latency,
          adapter: "ecommerce_product_api",
          data: {
            title: "UltraFast Developer Keyboard V2",
            price: "$149.99",
            currency: "USD",
            rating: 4.7,
            reviews_count: 1240,
            stock: "In Stock",
            specs: {
              switch_type: "Hot-swappable Mechanical",
              backlight: "RGB customizable",
              connectivity: "USB-C wired / 2.4GHz Wireless"
            }
          }
        };
      case "news":
        return {
          status: "success",
          execution_time_ms: latency,
          adapter: "news_articles_extractor",
          data: {
            title: "Google Gemini 1.5 Flash Sets New Speed Benchmark",
            author: "Sarah Jenkins",
            date: "2024-05-20",
            summary: [
              "Sub-second latency achieved for context windows up to 1M tokens.",
              "Significantly cheaper model costs compared to GPT-4o.",
              "Enables instant schema stitching for semantic scraping applications."
            ]
          }
        };
      case "custom":
        return {
          status: "success",
          execution_time_ms: latency,
          adapter: "custom_webhook_parser",
          data: {
            event: "user.transaction.completed",
            timestamp: "2026-05-23T14:42:00Z",
            amount: 99.00,
            currency: "IDR",
            user: {
              id: "usr_92f3a",
              email: "ekaru@example.com"
            }
          }
        };
    }
  };

  const handleCopy = () => {
    let text = "";
    if (activeTab === "json") {
      text = JSON.stringify(getJsonOutput(), null, 2);
    } else if (activeTab === "curl") {
      text = getCurlCode();
    } else if (activeTab === "node") {
      text = getNodeCode();
    }
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="flex-1 flex flex-col h-screen overflow-hidden bg-background select-text">
      {/* Header */}
      <header className="h-16 border-b border-outline-variant flex items-center justify-between px-gutter shrink-0 bg-background/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
            mediation
          </span>
          <h1 className="font-headline-md text-headline-md text-on-surface m-0 text-[18px]">
            Flow Canvas Builder
          </h1>
          <span className="px-2 py-1 rounded bg-secondary-container/20 text-primary font-code-sm text-[12px] border border-primary/20 ml-2">
            v2.1 Draft
          </span>
        </div>
        <div className="flex items-center gap-sm">
          <button 
            onClick={() => {
              if (window.confirm("Revert layout changes to last saved draft?")) {
                setAdapter("social");
                setEngine("gemini-flash");
                setStatus("idle");
              }
            }}
            className="px-4 py-2 text-on-surface-variant hover:text-on-surface font-label-caps text-label-caps transition-colors flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">history</span> Revert
          </button>
          <button 
            onClick={() => alert("Draft saved successfully!")}
            className="px-4 py-2 bg-surface border border-outline-variant hover:border-outline text-on-surface font-label-caps text-label-caps rounded-md transition-colors flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">save</span> Save Draft
          </button>
        </div>
      </header>

      {/* Canvas Area */}
      <div className="flex-1 overflow-x-auto overflow-y-auto p-gutter bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-surface-container-low to-background">
        <div className="flex flex-col xl:flex-row items-center xl:items-start justify-center gap-lg xl:gap-0 min-w-max h-full pt-lg">
          
          {/* Column 1: Source */}
          <div className="w-[380px] bg-surface-container border border-outline-variant rounded-xl flex flex-col shadow-lg relative z-10 min-h-[460px]">
            <div className="p-md border-b border-outline-variant/50 flex items-center gap-3 bg-zinc-900/50 rounded-t-xl">
              <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-primary border border-outline-variant">
                <span className="font-code-sm font-bold">1</span>
              </div>
              <h2 className="font-headline-md text-[16px] text-on-surface m-0 font-semibold">Data Extraction</h2>
            </div>
            
            <div className="p-md space-y-lg flex-grow flex flex-col justify-between">
              <div className="space-y-lg">
                {/* Adapter Select */}
                <div className="space-y-sm">
                  <label className="font-label-caps text-label-caps text-on-surface-variant block text-xs">Target Adapter</label>
                  <div className="relative">
                    <select 
                      value={adapter}
                      onChange={(e) => setAdapter(e.target.value as AdapterType)}
                      className="w-full bg-background border border-outline-variant text-on-surface rounded-md py-2.5 pl-3 pr-10 focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-colors font-body-base text-body-base cursor-pointer"
                    >
                      <option value="social">Social Media Scraper</option>
                      <option value="ecom">E-commerce Product API</option>
                      <option value="news">News & Articles Extractor</option>
                      <option value="custom">Custom Webhook</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                      expand_more
                    </span>
                  </div>
                </div>
                
                {/* URL Input */}
                <div className="space-y-sm">
                  <label className="font-label-caps text-label-caps text-on-surface-variant block text-xs">Source URL</label>
                  <input 
                    className="w-full bg-background border border-outline-variant text-on-surface rounded-md px-3 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary transition-all font-code-sm text-code-sm shadow-[inset_0_1px_4px_rgba(0,0,0,0.5)]" 
                    placeholder="https://..." 
                    type="text" 
                    value={sourceUrl}
                    onChange={(e) => setSourceUrl(e.target.value)}
                  />
                </div>
              </div>

              {/* Advanced Toggle */}
              <div className="pt-2 border-t border-outline-variant/30 mt-auto">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative">
                    <input 
                      type="checkbox"
                      checked={proxyRotation}
                      onChange={() => setProxyRotation(!proxyRotation)}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container border border-outline-variant"></div>
                  </div>
                  <span className="font-label-caps text-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors text-xs">
                    Enable Proxy Rotation (Residential)
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Connector 1 */}
          <div className="hidden xl:flex items-center justify-center w-[120px] h-[200px] shrink-0">
            <svg fill="none" height="24" viewBox="0 0 120 24" width="100%" xmlns="http://www.w3.org/2000/svg">
              <path className="text-primary/40 flow-line" d="M0 12L110 12" stroke="currentColor" strokeWidth="2"></path>
              <path className="text-primary/60" d="M105 6L115 12L105 18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>

          {/* Column 2: AI Stitching */}
          <div className="w-[380px] bg-surface-container border border-outline-variant rounded-xl flex flex-col shadow-lg relative z-10 min-h-[460px]">
            <div className="p-md border-b border-outline-variant/50 flex items-center gap-3 bg-zinc-900/50 rounded-t-xl">
              <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-primary border border-outline-variant">
                <span className="font-code-sm font-bold">2</span>
              </div>
              <h2 className="font-headline-md text-[16px] text-on-surface m-0 font-semibold">
                AI Stitching <span className="text-on-surface-variant font-normal text-[12px] ml-1">(Optional)</span>
              </h2>
            </div>
            
            <div className="p-md space-y-lg flex-1 flex flex-col justify-between">
              {/* LLM Engine */}
              <div className="space-y-sm">
                <label className="font-label-caps text-label-caps text-on-surface-variant block flex items-center justify-between text-xs">
                  Engine
                  <span className="text-tertiary text-[10px] bg-tertiary-container/20 px-1.5 py-0.5 rounded border border-tertiary-container/30">
                    Auto-Scaling
                  </span>
                </label>
                <div className="relative">
                  <select 
                    value={engine}
                    onChange={(e) => setEngine(e.target.value as EngineType)}
                    className="w-full bg-background border border-outline-variant text-on-surface rounded-md py-2.5 pl-3 pr-10 focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-colors font-body-base text-body-base cursor-pointer"
                  >
                    <option value="gemini-flash">Gemini 1.5 Flash (Fast)</option>
                    <option value="gemini-pro">Gemini 1.5 Pro (Reasoning)</option>
                    <option value="bypass">Bypass / Direct Passthrough</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                    expand_more
                  </span>
                </div>
              </div>

              {/* System Prompt */}
              <div className="space-y-sm flex-1 flex flex-col mt-4">
                <label className="font-label-caps text-label-caps text-on-surface-variant block text-xs">System Prompt & Schema Definition</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full flex-grow bg-background border border-outline-variant text-on-surface rounded-md px-3 py-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all font-code-sm text-code-sm shadow-[inset_0_1px_4px_rgba(0,0,0,0.5)] resize-none min-h-[180px]" 
                  placeholder="System instruction for model schema extraction..."
                />
              </div>
            </div>
          </div>

          {/* Connector 2 */}
          <div className="hidden xl:flex items-center justify-center w-[120px] h-[200px] shrink-0">
            <svg fill="none" height="24" viewBox="0 0 120 24" width="100%" xmlns="http://www.w3.org/2000/svg">
              <path className="text-primary/40 flow-line" d="M0 12L110 12" stroke="currentColor" strokeWidth="2"></path>
              <path className="text-primary/60" d="M105 6L115 12L105 18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>

          {/* Column 3: Output */}
          <div className="w-[420px] bg-surface-container border border-outline-variant rounded-xl flex flex-col shadow-lg relative z-10 min-h-[460px]">
            <div className="p-md border-b border-outline-variant/50 flex items-center gap-3 bg-zinc-900/50 rounded-t-xl">
              <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-primary border border-outline-variant">
                <span className="font-code-sm font-bold">3</span>
              </div>
              <h2 className="font-headline-md text-[16px] text-on-surface m-0 font-semibold">Instant Endpoint</h2>
            </div>

            <div className="p-md space-y-md flex-1 flex flex-col justify-between">
              {/* Action Button */}
              <button 
                onClick={handleRunExecution}
                disabled={status !== "idle" && status !== "success"}
                className="w-full py-4 bg-primary-container hover:bg-primary/95 hover:scale-[1.01] text-on-primary-container font-headline-md text-[16px] font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] border border-primary/30 cursor-pointer disabled:opacity-50 disabled:scale-100 disabled:shadow-none"
              >
                <span className="material-symbols-outlined">bolt</span>
                {status === "idle" || status === "success" ? "Run Flow Execution" : "Executing Flow..."}
              </button>

              {/* Terminal Viewer */}
              <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col overflow-hidden min-h-[280px]">
                {/* Tabs */}
                <div className="flex items-center border-b border-outline-variant/50 bg-zinc-950/50 shrink-0">
                  <button 
                    onClick={() => setActiveTab("json")}
                    className={`px-4 py-2 border-b-2 font-label-caps text-label-caps text-xs cursor-pointer ${
                      activeTab === "json" ? "border-primary text-primary bg-surface-container-lowest" : "border-transparent text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    JSON Output
                  </button>
                  <button 
                    onClick={() => setActiveTab("curl")}
                    className={`px-4 py-2 border-b-2 font-label-caps text-label-caps text-xs cursor-pointer ${
                      activeTab === "curl" ? "border-primary text-primary bg-surface-container-lowest" : "border-transparent text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    cURL
                  </button>
                  <button 
                    onClick={() => setActiveTab("node")}
                    className={`px-4 py-2 border-b-2 font-label-caps text-label-caps text-xs cursor-pointer ${
                      activeTab === "node" ? "border-primary text-primary bg-surface-container-lowest" : "border-transparent text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    Node.js
                  </button>
                  
                  {/* Copy Button */}
                  <div className="ml-auto pr-2">
                    <button 
                      onClick={handleCopy}
                      className="text-on-surface-variant hover:text-on-surface p-1 rounded hover:bg-surface-variant transition-colors cursor-pointer"
                      title="Copy Output"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {copied ? "check" : "content_copy"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Code Content */}
                <div className="p-4 overflow-y-auto font-mono text-[12px] leading-relaxed scrollbar-hide flex-1">
                  {status === "idle" && activeTab === "json" && (
                    <pre className="text-on-surface-variant">
                      <code>
                        <span className="text-outline">// Masukkan URL dan konfigurasi, lalu jalankan eksekusi...</span>{"\n"}
                        <span className="text-outline">// Menunggu trigger...</span>{"\n\n"}
                        <span className="text-outline">{"{"}</span>{"\n"}
                        {"  "}<span className="text-primary">&quot;status&quot;</span>: <span className="text-[#a8c7fa]">&quot;idle&quot;</span>,{"\n"}
                        {"  "}<span className="text-primary">&quot;data&quot;</span>: <span className="text-[#ffb784]">null</span>{"\n"}
                        <span className="text-outline">{"}"}</span>
                      </code>
                    </pre>
                  )}

                  {(status === "running-step-1" || status === "running-step-2") && activeTab === "json" && (
                    <pre className="text-warning">
                      <code>
                        <span className="text-warning">// EXECUTING FLOW WORKFLOW STITCHING...</span>{"\n"}
                        {status === "running-step-1" ? (
                          <>
                            <span className="text-warning">// Step 1: Connecting to Proxy Pool & scraping URL...</span>{"\n"}
                            <span className="text-warning">// Loading residential proxy... OK</span>
                          </>
                        ) : (
                          <>
                            <span className="text-warning">// Step 2: Fetching DOM markdown & feeding to AI...</span>{"\n"}
                            <span className="text-warning">// Engine: {engine} scaling up... OK</span>
                          </>
                        )}
                      </code>
                    </pre>
                  )}

                  {status === "success" && activeTab === "json" && (
                    <pre className="text-[#a8c7fa]">
                      <code>
                        {JSON.stringify(getJsonOutput(), null, 2)}
                      </code>
                    </pre>
                  )}

                  {activeTab === "curl" && (
                    <pre className="text-secondary select-text whitespace-pre-wrap">
                      <code>{getCurlCode()}</code>
                    </pre>
                  )}

                  {activeTab === "node" && (
                    <pre className="text-secondary select-text whitespace-pre-wrap">
                      <code>{getNodeCode()}</code>
                    </pre>
                  )}
                </div>

                {status === "success" && (
                  <div className="mt-auto px-4 py-2 border-t border-outline-variant/30 flex items-center justify-between text-[11px] text-on-surface-variant font-mono bg-zinc-950/20 shrink-0">
                    <span>Latency: {latency}ms</span>
                    <span className="text-emerald-400">Quota: -{creditsCost} Credits</span>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
