"use client";

import { useState } from "react";

interface LogItem {
  id: string;
  timestamp: string;
  endpoint: string;
  type: "api" | "schema";
  status: number;
  statusText: string;
  credits: number;
  latency: string;
  requestPayload: object;
  responsePayload: object;
}

const mockLogs: LogItem[] = [
  {
    id: "log_01",
    timestamp: "2026-05-23 14:32:01",
    endpoint: "/v1/extract/ecommerce",
    type: "api",
    status: 200,
    statusText: "200 OK",
    credits: -3,
    latency: "215 ms",
    requestPayload: {
      url: "https://amazon.com/dp/B08N5WRWNW",
      adapter: "ecommerce_product_api",
      options: { use_residential_proxy: true }
    },
    responsePayload: {
      status: "success",
      execution_time_ms: 215,
      data: {
        title: "UltraFast Developer Keyboard V2",
        price: "$149.99",
        stock: "In Stock"
      }
    }
  },
  {
    id: "log_02",
    timestamp: "2026-05-23 14:31:45",
    endpoint: "User Onboarding Flow",
    type: "schema",
    status: 200,
    statusText: "200 OK",
    credits: -5,
    latency: "840 ms",
    requestPayload: {
      flow_id: "flow_onboard_92",
      trigger: "user_signup",
      variables: { email: "ekaru@example.com", name: "Eka" }
    },
    responsePayload: {
      status: "success",
      flow_execution: "completed",
      steps_executed: 4,
      outputs: { welcome_email_sent: true, database_record_created: true }
    }
  },
  {
    id: "log_03",
    timestamp: "2026-05-23 14:30:12",
    endpoint: "/v1/extract/social",
    type: "api",
    status: 429,
    statusText: "429 LIMIT",
    credits: 0,
    latency: "45 ms",
    requestPayload: {
      url: "https://instagram.com/p/C7X3yZaM",
      adapter: "social_media_scraper"
    },
    responsePayload: {
      error: "RateLimitExceeded",
      message: "You have exceeded your request quota limit of 200 credits. Please top-up.",
      code: 429
    }
  },
  {
    id: "log_04",
    timestamp: "2026-05-23 14:28:55",
    endpoint: "/v1/enrich/profile",
    type: "api",
    status: 200,
    statusText: "200 OK",
    credits: -1,
    latency: "120 ms",
    requestPayload: {
      username: "johndoe_dev",
      provider: "github"
    },
    responsePayload: {
      status: "success",
      profile: {
        github_id: 10429,
        public_repos: 42,
        followers: 1240
      }
    }
  },
  {
    id: "log_05",
    timestamp: "2026-05-23 14:25:30",
    endpoint: "/v1/extract/news",
    type: "api",
    status: 500,
    statusText: "500 ERROR",
    credits: 0,
    latency: "1105 ms",
    requestPayload: {
      url: "https://broken-link-site.com/article",
      adapter: "news_articles_extractor"
    },
    responsePayload: {
      error: "CrawlerCrashError",
      message: "Scraping failed: Connection timed out to remote server. Retries exhausted.",
      code: 500
    }
  }
];

export default function LogsPage() {
  const [logs, setLogs] = useState<LogItem[]>(mockLogs);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedLog, setSelectedLog] = useState<LogItem | null>(null);
  const [modalTab, setModalTab] = useState<"request" | "response">("request");
  const [modalCopied, setModalCopied] = useState(false);

  // Filter logs dynamically
  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.endpoint.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "success" && log.status === 200) ||
      (statusFilter === "error" && log.status !== 200);
    return matchesSearch && matchesStatus;
  });

  const handleExportCSV = () => {
    alert("CSV Export initiated. Download will start shortly!");
  };

  const handleRefresh = () => {
    // Simulate loading fresh logs
    alert("Logs refreshed with latest executions!");
  };

  const handleCopyPayload = (payload: object) => {
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setModalCopied(true);
    setTimeout(() => setModalCopied(false), 2000);
  };

  return (
    <main className="flex-grow p-margin-mobile md:p-gutter max-w-[1440px] mx-auto w-full select-text bg-background">
      {/* Page Header */}
      <div className="mb-lg">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-2 tracking-tight">
          Execution Logs
        </h1>
        <p className="font-body-base text-body-base text-on-surface-variant text-zinc-400">
          Real-time monitoring and historical execution data for your workflows.
        </p>
      </div>

      {/* Filters & Controls Toolbar */}
      <div className="bg-surface border border-outline-variant rounded-xl p-md mb-lg flex flex-col md:flex-row gap-4 items-end md:items-center justify-between">
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <label className="block font-label-caps text-label-caps text-on-surface-variant mb-1 text-[10px] tracking-wider uppercase">
              Search Endpoint
            </label>
            <div className="flex items-center bg-[#09090b] border border-outline-variant rounded px-3 py-2 focus-within:border-primary transition-colors">
              <span className="material-symbols-outlined text-outline mr-2 text-sm">search</span>
              <input
                className="bg-transparent border-none text-on-surface font-body-base text-sm w-full focus:outline-none focus:ring-0 p-0"
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="relative w-full md:w-48">
            <label className="block font-label-caps text-label-caps text-on-surface-variant mb-1 text-[10px] tracking-wider uppercase">
              Status
            </label>
            <div className="flex items-center bg-[#09090b] border border-outline-variant rounded px-3 py-2">
              <span className="material-symbols-outlined text-outline mr-2 text-sm">filter_list</span>
              <select
                className="bg-transparent border-none text-on-surface font-body-base text-sm w-full focus:outline-none focus:ring-0 p-0 appearance-none cursor-pointer"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all" className="bg-surface">All Statuses</option>
                <option value="success" className="bg-surface">Success (200)</option>
                <option value="error" className="bg-surface">Error (4xx/5xx)</option>
              </select>
              <span className="material-symbols-outlined text-outline ml-2 text-sm pointer-events-none">arrow_drop_down</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={handleExportCSV}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-outline-variant bg-transparent text-on-surface hover:border-outline hover:bg-surface-variant transition-colors rounded font-label-caps text-label-caps text-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            Export CSV
          </button>
          <button
            onClick={handleRefresh}
            className="flex items-center justify-center p-2 border border-outline-variant bg-transparent text-on-surface hover:border-outline hover:bg-surface-variant transition-colors rounded cursor-pointer"
            title="Refresh Logs"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-900/50 border-b border-outline-variant">
                <th className="font-label-caps text-label-caps text-on-surface-variant text-[10px] tracking-wider py-3 px-4 w-48">
                  Timestamp
                </th>
                <th className="font-label-caps text-label-caps text-on-surface-variant text-[10px] tracking-wider py-3 px-4">
                  Endpoint / Flow
                </th>
                <th className="font-label-caps text-label-caps text-on-surface-variant text-[10px] tracking-wider py-3 px-4 w-32">
                  Status
                </th>
                <th className="font-label-caps text-label-caps text-on-surface-variant text-[10px] tracking-wider py-3 px-4 w-32 text-right">
                  Kredit
                </th>
                <th className="font-label-caps text-label-caps text-on-surface-variant text-[10px] tracking-wider py-3 px-4 w-32 text-right">
                  Latensi
                </th>
                <th className="font-label-caps text-label-caps text-on-surface-variant py-3 px-4 w-16 text-center"></th>
              </tr>
            </thead>
            <tbody className="font-code-sm text-code-sm text-on-surface font-mono text-[13px]">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-on-surface-variant">
                    No execution logs found matching the filters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr
                    key={log.id}
                    className="border-b border-outline-variant hover:bg-[#1f1f22] transition-colors group cursor-pointer"
                    onClick={() => setSelectedLog(log)}
                  >
                    <td className="py-3 px-4 whitespace-nowrap text-on-surface-variant">
                      {log.timestamp}
                    </td>
                    <td className="py-3 px-4 truncate max-w-xs md:max-w-md">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm text-outline">
                          {log.type === "api" ? "api" : "schema"}
                        </span>
                        <span>{log.endpoint}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-sm border text-[11px] ${
                          log.status === 200
                            ? "bg-emerald-900/20 text-emerald-400 border-emerald-900/30"
                            : log.status === 429
                            ? "bg-amber-900/20 text-amber-400 border-amber-900/30"
                            : "bg-rose-900/20 text-rose-400 border-rose-900/30"
                        }`}
                      >
                        {log.statusText}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-on-surface-variant">
                      {log.credits === 0 ? "0" : log.credits}
                    </td>
                    <td className="py-3 px-4 text-right text-on-surface-variant">
                      {log.latency}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLog(log);
                        }}
                        className="text-outline hover:text-primary transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">visibility</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-outline-variant flex items-center justify-between text-sm">
          <span className="text-on-surface-variant text-zinc-400">
            Showing {filteredLogs.length} of {logs.length} logs
          </span>
          <div className="flex gap-1">
            <button
              className="p-1 border border-outline-variant rounded bg-[#09090b] text-outline disabled:opacity-50 cursor-not-allowed"
              disabled
            >
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button
              className="p-1 border border-outline-variant rounded bg-[#09090b] text-on-surface hover:border-outline hover:bg-surface-variant transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Payload Viewer Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-outline-variant rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden animate-scale-up">
            {/* Modal Header */}
            <div className="px-lg py-md border-b border-outline-variant flex items-center justify-between bg-zinc-900/50">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">analytics</span>
                <h3 className="font-headline-md text-[16px] text-on-surface font-semibold">
                  Payload Inspector: {selectedLog.endpoint}
                </h3>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Tabs & Actions */}
            <div className="px-lg py-sm border-b border-outline-variant bg-zinc-950/20 flex items-center justify-between">
              <div className="flex gap-sm">
                <button
                  onClick={() => setModalTab("request")}
                  className={`px-3 py-1.5 rounded font-label-caps text-label-caps text-xs cursor-pointer ${
                    modalTab === "request"
                      ? "bg-secondary-container text-on-secondary-container font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Request payload
                </button>
                <button
                  onClick={() => setModalTab("response")}
                  className={`px-3 py-1.5 rounded font-label-caps text-label-caps text-xs cursor-pointer ${
                    modalTab === "response"
                      ? "bg-secondary-container text-on-secondary-container font-semibold"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  Response payload
                </button>
              </div>

              <button
                onClick={() =>
                  handleCopyPayload(
                    modalTab === "request" ? selectedLog.requestPayload : selectedLog.responsePayload
                  )
                }
                className="flex items-center gap-1 text-xs text-primary hover:text-surface-tint font-label-caps text-label-caps transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">
                  {modalCopied ? "check" : "content_copy"}
                </span>
                {modalCopied ? "Copied!" : "Copy Payload"}
              </button>
            </div>

            {/* Modal Content - JSON Viewer */}
            <div className="p-lg overflow-y-auto font-mono text-[13px] bg-surface-container-lowest leading-relaxed flex-1 scrollbar-hide select-text">
              <pre className="text-secondary">
                <code>
                  {JSON.stringify(
                    modalTab === "request" ? selectedLog.requestPayload : selectedLog.responsePayload,
                    null,
                    2
                  )}
                </code>
              </pre>
            </div>

            {/* Modal Footer */}
            <div className="px-lg py-sm border-t border-outline-variant flex justify-between items-center bg-zinc-900/20 text-xs text-on-surface-variant">
              <span>Timestamp: {selectedLog.timestamp}</span>
              <span>Latensi: {selectedLog.latency}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
