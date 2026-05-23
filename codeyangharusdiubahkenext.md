<!-- FlowAPI | Landing Page -->
<!DOCTYPE html>

<html class="dark" lang="id"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>FlowAPI - Unified Web Data Platform</title>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Theme Configuration -->
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "error": "#ffb4ab",
                      "inverse-surface": "#e5e1e4",
                      "surface-container": "#201f22",
                      "on-primary-fixed": "#25005a",
                      "tertiary-fixed": "#ffdcc6",
                      "on-primary": "#3f008e",
                      "on-tertiary": "#4f2500",
                      "on-secondary-container": "#bea8ff",
                      "on-secondary": "#381385",
                      "on-error": "#690005",
                      "on-secondary-fixed-variant": "#4f319c",
                      "on-primary-container": "#ede0ff",
                      "primary": "#d2bbff",
                      "on-error-container": "#ffdad6",
                      "background": "#131315",
                      "surface-container-lowest": "#0e0e10",
                      "on-primary-fixed-variant": "#5a00c6",
                      "surface-tint": "#d2bbff",
                      "on-background": "#e5e1e4",
                      "inverse-on-surface": "#313032",
                      "tertiary-container": "#a15100",
                      "surface-variant": "#353437",
                      "error-container": "#93000a",
                      "tertiary": "#ffb784",
                      "on-tertiary-fixed": "#301400",
                      "on-tertiary-fixed-variant": "#713700",
                      "secondary-container": "#4f319c",
                      "tertiary-fixed-dim": "#ffb784",
                      "surface-container-low": "#1c1b1d",
                      "on-secondary-fixed": "#21005e",
                      "primary-fixed": "#eaddff",
                      "primary-container": "#7c3aed",
                      "primary-fixed-dim": "#d2bbff",
                      "on-surface-variant": "#ccc3d8",
                      "on-surface": "#e5e1e4",
                      "secondary-fixed-dim": "#cebdff",
                      "surface-container-highest": "#353437",
                      "inverse-primary": "#732ee4",
                      "surface-container-high": "#2a2a2c",
                      "secondary": "#cebdff",
                      "outline-variant": "#4a4455",
                      "on-tertiary-container": "#ffe0cd",
                      "outline": "#958da1",
                      "surface-dim": "#131315",
                      "secondary-fixed": "#e8ddff",
                      "surface": "#131315",
                      "surface-bright": "#39393b"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "xs": "4px",
                      "unit": "4px",
                      "margin-mobile": "16px",
                      "xl": "32px",
                      "lg": "24px",
                      "md": "16px",
                      "margin-desktop": "40px",
                      "gutter": "24px",
                      "sm": "8px"
              },
              "fontFamily": {
                      "label-caps": ["JetBrains Mono"],
                      "display-lg": ["Inter"],
                      "headline-md": ["Inter"],
                      "display-lg-mobile": ["Inter"],
                      "code-sm": ["JetBrains Mono"],
                      "body-base": ["Inter"]
              },
              "fontSize": {
                      "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                      "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                      "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                      "display-lg-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                      "code-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                      "body-base": ["16px", { "lineHeight": "24px", "letterSpacing": "0em", "fontWeight": "400" }]
              }
            }
          }
        }
    </script>
<style>
        /* Custom syntax highlighting emulation using theme colors */
        .token-keyword { color: theme('colors.primary'); }
        .token-string { color: theme('colors.tertiary'); }
        .token-comment { color: theme('colors.on-surface-variant'); opacity: 0.8; }
        
        /* Ambient Background Glow */
        .ambient-glow {
            position: absolute;
            top: 10%;
            left: 50%;
            transform: translateX(-50%);
            width: 80vw;
            height: 500px;
            background: radial-gradient(ellipse at top, rgba(124,58,237,0.15) 0%, transparent 70%);
            pointer-events: none;
            z-index: 0;
        }
    </style>
</head>
<body class="bg-background text-on-surface font-body-base text-body-base min-h-screen flex flex-col relative overflow-x-hidden">
<div class="ambient-glow"></div>
<!-- TopNavBar Shared Component -->
<header class="flex justify-between items-center w-full px-margin-desktop h-16 z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant sticky top-0 docked full-width">
<div class="font-headline-md text-headline-md font-bold text-on-surface flex items-center gap-2">
<span class="material-symbols-outlined text-primary" data-weight="fill" style="font-variation-settings: 'FILL' 1;">dataset</span>
            FlowAPI
        </div>
<!-- Desktop Nav -->
<nav class="hidden md:flex gap-lg">
<a class="text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps" href="#">Features</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps" href="#">Documentation</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps" href="#">Pricing</a>
<a class="text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps" href="#">Changelog</a>
</nav>
<div class="flex items-center gap-md">
<a class="hidden md:block text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps" href="#">Sign In</a>
<button class="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-md py-sm rounded-lg hover:brightness-110 transition-all shadow-[0_0_15px_rgba(124,58,237,0.2)]">
                Get Started
            </button>
</div>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow z-10 relative">
<!-- Hero Section -->
<section class="w-full max-w-[1200px] mx-auto px-margin-desktop py-[120px] flex flex-col items-center text-center gap-lg">
<div class="inline-flex items-center gap-2 px-md py-xs rounded-full border border-outline-variant bg-surface-container-low text-on-surface-variant font-label-caps text-label-caps">
<span>🚀</span> Versi 1.0 kini dirilis secara publik
            </div>
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg max-w-4xl text-on-surface">
                Flow Web Data, AI Intelligence, and Automated APIs in One Interface.
            </h1>
<p class="max-w-2xl text-on-surface-variant text-body-base">
                Build robust, scalable backend infrastructure in minutes. Extract structural data from any webpage, process it through semantic AI models, and expose it instantly via high-performance REST endpoints. No maintenance required.
            </p>
<div class="flex flex-col sm:flex-row gap-md mt-sm">
<button class="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-xl py-md rounded-lg hover:brightness-110 transition-all shadow-[0_0_15px_rgba(124,58,237,0.2)] flex items-center justify-center gap-2">
                    Start Flowing - Gratis 200 Kredit
                    <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
<button class="border border-outline-variant text-on-surface font-label-caps text-label-caps px-xl py-md rounded-lg hover:border-outline hover:bg-surface-container-low transition-colors flex items-center justify-center">
                    Baca Dokumentasi
                </button>
</div>
</section>
<!-- Interactive Playground Section -->
<section class="w-full max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop pb-[120px]">
<div class="bg-surface border border-outline-variant rounded-xl overflow-hidden shadow-2xl flex flex-col">
<!-- Card Header -->
<div class="flex items-center justify-between px-lg py-md border-b border-outline-variant bg-surface-container-low">
<div class="flex items-center gap-sm">
<div class="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
<span class="font-label-caps text-label-caps text-on-surface">Live API Playground</span>
</div>
<div class="flex gap-2">
<div class="w-3 h-3 rounded-full bg-outline-variant/50"></div>
<div class="w-3 h-3 rounded-full bg-outline-variant/50"></div>
<div class="w-3 h-3 rounded-full bg-outline-variant/50"></div>
</div>
</div>
<!-- Card Body (Split Layout) -->
<div class="grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
<!-- Left: Control Panel -->
<div class="p-lg flex flex-col gap-lg border-b lg:border-b-0 lg:border-r border-outline-variant">
<div>
<label class="block font-label-caps text-label-caps text-on-surface-variant mb-sm">Target URL</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">link</span>
<input class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg pl-xl pr-md py-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-code-sm text-code-sm" placeholder="https://..." type="url" value="https://example-news-site.com/tech"/>
</div>
</div>
<div>
<label class="block font-label-caps text-label-caps text-on-surface-variant mb-sm">Extraction Schema (Optional)</label>
<textarea class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-code-sm text-code-sm h-32 resize-none" placeholder='{
  "articles": [
    { "title": "string", "author": "string" }
  ]
}'></textarea>
</div>
<div class="mt-auto pt-md border-t border-outline-variant/50">
<button class="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps px-md py-md rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2">
                                ⚡ Extract Data
                            </button>
</div>
</div>
<!-- Right: Output Terminal -->
<div class="bg-surface-container-lowest p-lg font-code-sm text-code-sm overflow-x-auto relative group">
<div class="absolute top-md right-md opacity-0 group-hover:opacity-100 transition-opacity">
<button class="p-xs bg-surface-variant rounded text-on-surface hover:text-primary border border-outline-variant">
<span class="material-symbols-outlined text-[16px]">content_copy</span>
</button>
</div>
<pre><code class="language-json">
<span class="token-comment">// Masukkan URL di samping untuk melihat hasil JSON...</span>
<span class="token-comment">// Menunggu input dari pengguna...</span>

<span class="token-keyword">{</span>
  <span class="token-string">"status"</span>: <span class="token-keyword">"idle"</span>,
  <span class="token-string">"latency_ms"</span>: <span class="token-keyword">0</span>,
  <span class="token-string">"data"</span>: <span class="token-keyword">null</span>
<span class="token-keyword">}</span>
                        </code></pre>
</div>
</div>
</div>
</section>
</main>
<!-- Footer Shared Component -->
<footer class="w-full py-xl px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-lg border-t border-outline-variant bg-background z-10">
<div class="font-headline-md text-headline-md font-bold text-on-surface">
            FlowAPI
        </div>
<div class="flex flex-wrap justify-center gap-lg font-label-caps text-label-caps text-on-surface-variant">
<a class="hover:text-primary transition-colors" href="#">Company</a>
<a class="hover:text-primary transition-colors" href="#">Legal</a>
<a class="hover:text-primary transition-colors" href="#">Privacy</a>
<a class="hover:text-primary transition-colors" href="#">Twitter</a>
<a class="hover:text-primary transition-colors" href="#">GitHub</a>
<a class="hover:text-primary transition-colors" href="#">Discord</a>
</div>
<div class="font-body-base text-body-base text-on-surface-variant text-center md:text-right">
            © 2024 FlowAPI Inc. Built for high-performance scraping.
        </div>
</footer>
</body></html>

<!-- FlowAPI | Flow Canvas -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Flow Canvas Builder - FlowAPI</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error": "#ffb4ab",
                        "inverse-surface": "#e5e1e4",
                        "surface-container": "#201f22",
                        "on-primary-fixed": "#25005a",
                        "tertiary-fixed": "#ffdcc6",
                        "on-primary": "#3f008e",
                        "on-tertiary": "#4f2500",
                        "on-secondary-container": "#bea8ff",
                        "on-secondary": "#381385",
                        "on-error": "#690005",
                        "on-secondary-fixed-variant": "#4f319c",
                        "on-primary-container": "#ede0ff",
                        "primary": "#d2bbff",
                        "on-error-container": "#ffdad6",
                        "background": "#131315",
                        "surface-container-lowest": "#0e0e10",
                        "on-primary-fixed-variant": "#5a00c6",
                        "surface-tint": "#d2bbff",
                        "on-background": "#e5e1e4",
                        "inverse-on-surface": "#313032",
                        "tertiary-container": "#a15100",
                        "surface-variant": "#353437",
                        "error-container": "#93000a",
                        "tertiary": "#ffb784",
                        "on-tertiary-fixed": "#301400",
                        "on-tertiary-fixed-variant": "#713700",
                        "secondary-container": "#4f319c",
                        "tertiary-fixed-dim": "#ffb784",
                        "surface-container-low": "#1c1b1d",
                        "on-secondary-fixed": "#21005e",
                        "primary-fixed": "#eaddff",
                        "primary-container": "#7c3aed",
                        "primary-fixed-dim": "#d2bbff",
                        "on-surface-variant": "#ccc3d8",
                        "on-surface": "#e5e1e4",
                        "secondary-fixed-dim": "#cebdff",
                        "surface-container-highest": "#353437",
                        "inverse-primary": "#732ee4",
                        "surface-container-high": "#2a2a2c",
                        "secondary": "#cebdff",
                        "outline-variant": "#4a4455",
                        "on-tertiary-container": "#ffe0cd",
                        "outline": "#958da1",
                        "surface-dim": "#131315",
                        "secondary-fixed": "#e8ddff",
                        "surface": "#131315",
                        "surface-bright": "#39393b"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "unit": "4px",
                        "margin-mobile": "16px",
                        "xl": "32px",
                        "lg": "24px",
                        "md": "16px",
                        "margin-desktop": "40px",
                        "gutter": "24px",
                        "sm": "8px"
                    },
                    "fontFamily": {
                        "label-caps": ["JetBrains Mono"],
                        "display-lg": ["Inter"],
                        "headline-md": ["Inter"],
                        "display-lg-mobile": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "body-base": ["Inter"]
                    },
                    "fontSize": {
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "code-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-base": ["16px", { "lineHeight": "24px", "letterSpacing": "0em", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .material-symbols-outlined[data-weight="fill"] {
            font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        
        /* Custom scrollbar for terminal */
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }

        .flow-line {
            stroke-dasharray: 4 4;
            animation: flowDash 20s linear infinite;
        }

        @keyframes flowDash {
            to {
                stroke-dashoffset: -200;
            }
        }
    </style>
</head>
<body class="bg-background text-on-surface font-body-base antialiased selection:bg-primary-container selection:text-on-primary-container flex min-h-screen">
<!-- SideNavBar (Shared Component) -->
<nav class="bg-surface-container-low border-r border-outline-variant w-64 h-screen fixed left-0 top-0 flex flex-col p-md gap-sm z-40 hidden md:flex">
<div class="mb-lg px-sm pt-sm">
<div class="font-headline-md text-headline-md text-primary flex items-center gap-sm">
<span class="material-symbols-outlined text-[28px]" data-weight="fill">hub</span>
                FlowAPI Pro
            </div>
<div class="text-on-surface-variant font-label-caps text-label-caps mt-xs pl-8">Developer Workspace</div>
</div>
<div class="flex-1 overflow-y-auto space-y-unit">
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-label-caps text-label-caps">Control Center</span>
</a>
<a class="flex items-center gap-md px-md py-sm bg-secondary-container text-on-secondary-container font-bold rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.2)] translate-x-1 transition-transform" href="#">
<span class="material-symbols-outlined">account_tree</span>
<span class="font-label-caps text-label-caps">Flow Canvas</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined">vpn_key</span>
<span class="font-label-caps text-label-caps">API Keys</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined">terminal</span>
<span class="font-label-caps text-label-caps">Execution Logs</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined">payments</span>
<span class="font-label-caps text-label-caps">Billing &amp; Credits</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined">description</span>
<span class="font-label-caps text-label-caps">Documentation</span>
</a>
</div>
<div class="mt-auto pt-lg border-t border-outline-variant/50 space-y-unit">
<div class="p-md bg-surface-container rounded-lg mb-sm border border-outline-variant/30">
<p class="font-label-caps text-label-caps text-on-surface-variant mb-2">Usage: 84%</p>
<div class="w-full bg-background rounded-full h-1.5 mb-3">
<div class="bg-primary h-1.5 rounded-full shadow-[0_0_8px_rgba(124,58,237,0.5)]" style="width: 84%"></div>
</div>
<button class="w-full py-2 bg-background border border-outline-variant hover:border-primary text-primary font-label-caps text-label-caps rounded transition-colors text-center">
                    Upgrade to Enterprise
                </button>
</div>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined">settings</span>
<span class="font-label-caps text-label-caps">Settings</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined">help</span>
<span class="font-label-caps text-label-caps">Support</span>
</a>
</div>
</nav>
<!-- Main Content Area -->
<main class="flex-1 md:ml-64 flex flex-col h-screen overflow-hidden">
<!-- Header -->
<header class="h-16 border-b border-outline-variant flex items-center justify-between px-gutter shrink-0 bg-background/80 backdrop-blur-md z-10">
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-primary" data-weight="fill">mediation</span>
<h1 class="font-headline-md text-headline-md text-on-surface">Flow Canvas Builder</h1>
<span class="px-2 py-1 rounded bg-secondary-container/20 text-primary font-code-sm text-[12px] border border-primary/20 ml-2">v2.1 Draft</span>
</div>
<div class="flex items-center gap-sm">
<button class="px-4 py-2 text-on-surface-variant hover:text-on-surface font-label-caps text-label-caps transition-colors flex items-center gap-2">
<span class="material-symbols-outlined text-[18px]">history</span> Revert
                </button>
<button class="px-4 py-2 bg-surface-container border border-outline-variant hover:border-outline text-on-surface font-label-caps text-label-caps rounded-md transition-colors flex items-center gap-2">
<span class="material-symbols-outlined text-[18px]">save</span> Save Draft
                </button>
</div>
</header>
<!-- Canvas Area -->
<div class="flex-1 overflow-x-auto overflow-y-auto p-gutter bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-surface-container-low to-background">
<div class="flex flex-col xl:flex-row items-start gap-lg xl:gap-0 min-w-max h-full pt-lg">
<!-- Column 1: Source -->
<div class="w-[380px] bg-surface-container-low border border-outline-variant rounded-xl flex flex-col shadow-lg relative z-10">
<div class="p-md border-b border-outline-variant/50 flex items-center gap-3">
<div class="w-8 h-8 rounded-lg bg-surface-variant flex items-center justify-center text-primary border border-outline-variant">
<span class="font-code-sm font-bold">1</span>
</div>
<h2 class="font-headline-md text-[18px] text-on-surface m-0">Data Extraction</h2>
</div>
<div class="p-md space-y-lg flex-1">
<!-- Adapter Select -->
<div class="space-y-sm">
<label class="font-label-caps text-label-caps text-on-surface-variant block">Target Adapter</label>
<div class="relative">
<select class="w-full bg-background border border-outline-variant text-on-surface rounded-md py-2.5 pl-3 pr-10 focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-colors font-body-base text-body-base">
<option value="social">Social Media Scraper</option>
<option value="ecom">E-commerce Product API</option>
<option value="news">News &amp; Articles Extractor</option>
<option value="custom">Custom Webhook</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
</div>
</div>
<!-- URL Input -->
<div class="space-y-sm">
<label class="font-label-caps text-label-caps text-on-surface-variant block">Source URL</label>
<input class="w-full bg-background border border-outline-variant text-on-surface rounded-md px-3 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary transition-all font-code-sm text-code-sm shadow-[inset_0_1px_4px_rgba(0,0,0,0.5)] placeholder-on-surface-variant/50" placeholder="https://..." type="text" value="https://example.com/target-profile"/>
</div>
<!-- Advanced Toggle -->
<div class="pt-2">
<label class="flex items-center gap-3 cursor-pointer group">
<div class="relative">
<input checked="" class="sr-only peer" type="checkbox"/>
<div class="w-10 h-5 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container border border-outline-variant"></div>
</div>
<span class="font-label-caps text-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors">Enable Proxy Rotation (Residential)</span>
</label>
</div>
</div>
</div>
<!-- Connector 1 -->
<div class="hidden xl:flex items-center justify-center w-[120px] h-[200px] shrink-0">
<svg fill="none" height="24" viewbox="0 0 120 24" width="100%" xmlns="http://www.w3.org/2000/svg">
<path class="text-primary/40 flow-line" d="M0 12L110 12" stroke="currentColor" stroke-width="2"></path>
<path class="text-primary/60" d="M105 6L115 12L105 18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
</svg>
</div>
<!-- Column 2: AI Stitching -->
<div class="w-[380px] bg-surface-container-low border border-outline-variant rounded-xl flex flex-col shadow-lg relative z-10">
<div class="p-md border-b border-outline-variant/50 flex items-center gap-3">
<div class="w-8 h-8 rounded-lg bg-surface-variant flex items-center justify-center text-primary border border-outline-variant">
<span class="font-code-sm font-bold">2</span>
</div>
<h2 class="font-headline-md text-[18px] text-on-surface m-0">AI Stitching <span class="text-on-surface-variant font-normal text-[14px] ml-1">(Optional)</span></h2>
</div>
<div class="p-md space-y-lg flex-1 flex flex-col">
<!-- LLM Engine -->
<div class="space-y-sm">
<label class="font-label-caps text-label-caps text-on-surface-variant block flex items-center justify-between">
                                Engine
                                <span class="text-tertiary-fixed text-[10px] bg-tertiary-container/20 px-1.5 py-0.5 rounded border border-tertiary-container/30">Auto-Scaling</span>
</label>
<div class="relative">
<select class="w-full bg-background border border-outline-variant text-on-surface rounded-md py-2.5 pl-3 pr-10 focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-colors font-body-base text-body-base">
<option value="gemini-flash">Gemini 1.5 Flash (Fast)</option>
<option value="gemini-pro">Gemini 1.5 Pro (Reasoning)</option>
<option value="bypass">Bypass / Direct Passthrough</option>
</select>
<span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
</div>
</div>
<!-- System Prompt -->
<div class="space-y-sm flex-1 flex flex-col">
<label class="font-label-caps text-label-caps text-on-surface-variant block">System Prompt &amp; Schema Definition</label>
<textarea class="w-full flex-1 bg-background border border-outline-variant text-on-surface rounded-md px-3 py-3 focus:border-primary focus:ring-1 focus:ring-primary transition-all font-code-sm text-code-sm shadow-[inset_0_1px_4px_rgba(0,0,0,0.5)] resize-none min-h-[160px]" placeholder="Extract the user bio, follower count, and recent posts into a structured JSON array...">Extract the core profile metrics and format as strict JSON matching the schema below. Ignore promotional pinned posts.</textarea>
</div>
</div>
</div>
<!-- Connector 2 -->
<div class="hidden xl:flex items-center justify-center w-[120px] h-[200px] shrink-0">
<svg fill="none" height="24" viewbox="0 0 120 24" width="100%" xmlns="http://www.w3.org/2000/svg">
<path class="text-primary/40 flow-line" d="M0 12L110 12" stroke="currentColor" stroke-width="2"></path>
<path class="text-primary/60" d="M105 6L115 12L105 18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
</svg>
</div>
<!-- Column 3: Output -->
<div class="w-[420px] bg-surface-container-low border border-outline-variant rounded-xl flex flex-col shadow-lg relative z-10">
<div class="p-md border-b border-outline-variant/50 flex items-center justify-between">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-lg bg-surface-variant flex items-center justify-center text-primary border border-outline-variant">
<span class="font-code-sm font-bold">3</span>
</div>
<h2 class="font-headline-md text-[18px] text-on-surface m-0">Instant Endpoint</h2>
</div>
</div>
<div class="p-md space-y-md flex-1 flex flex-col">
<!-- Action Button -->
<button class="w-full py-4 bg-primary-container hover:bg-primary-fixed text-on-primary-container font-headline-md text-[16px] font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] border border-primary/30">
<span class="material-symbols-outlined" data-weight="fill">bolt</span>
                            Run Flow Execution
                        </button>
<!-- Terminal Viewer -->
<div class="flex-1 bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col overflow-hidden min-h-[240px]">
<!-- Tabs -->
<div class="flex items-center border-b border-outline-variant/50 bg-surface-container-low/50">
<button class="px-4 py-2 border-b-2 border-primary text-primary font-label-caps text-label-caps bg-surface-container-lowest">JSON Output</button>
<button class="px-4 py-2 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-caps text-label-caps transition-colors">cURL</button>
<button class="px-4 py-2 border-b-2 border-transparent text-on-surface-variant hover:text-on-surface font-label-caps text-label-caps transition-colors">Node.js</button>
<div class="ml-auto pr-2">
<button class="text-on-surface-variant hover:text-on-surface p-1 rounded hover:bg-surface-variant transition-colors">
<span class="material-symbols-outlined text-[16px]">content_copy</span>
</button>
</div>
</div>
<!-- Code Content -->
<div class="p-4 overflow-y-auto font-code-sm text-[13px] leading-relaxed scrollbar-hide flex-1">
<pre class="m-0"><code class="language-json"><span class="text-outline">{</span>
  <span class="text-primary">"status"</span><span class="text-outline">:</span> <span class="text-[#a8c7fa]">"success"</span><span class="text-outline">,</span>
  <span class="text-primary">"execution_time_ms"</span><span class="text-outline">:</span> <span class="text-[#ffb784]">412</span><span class="text-outline">,</span>
  <span class="text-primary">"data"</span><span class="text-outline">: {</span>
    <span class="text-primary">"id"</span><span class="text-outline">:</span> <span class="text-[#a8c7fa]">"user_8x9a2f"</span><span class="text-outline">,</span>
    <span class="text-primary">"metrics"</span><span class="text-outline">: {</span>
      <span class="text-primary">"followers"</span><span class="text-outline">:</span> <span class="text-[#ffb784]">142500</span><span class="text-outline">,</span>
      <span class="text-primary">"engagement_rate"</span><span class="text-outline">:</span> <span class="text-[#ffb784]">4.2</span>
    <span class="text-outline">},</span>
    <span class="text-primary">"tags"</span><span class="text-outline">: [</span>
      <span class="text-[#a8c7fa]">"tech"</span><span class="text-outline">,</span> <span class="text-[#a8c7fa]">"developer"</span>
    <span class="text-outline">]</span>
  <span class="text-outline">}</span>
<span class="text-outline">}</span></code></pre>
</div>
</div>
</div>
</div>
</div>
</div>
</main>
</body></html>

<!-- FlowAPI | Control Center -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>FlowAPI Control Center</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error": "#ffb4ab",
                        "inverse-surface": "#e5e1e4",
                        "surface-container": "#201f22",
                        "on-primary-fixed": "#25005a",
                        "tertiary-fixed": "#ffdcc6",
                        "on-primary": "#3f008e",
                        "on-tertiary": "#4f2500",
                        "on-secondary-container": "#bea8ff",
                        "on-secondary": "#381385",
                        "on-error": "#690005",
                        "on-secondary-fixed-variant": "#4f319c",
                        "on-primary-container": "#ede0ff",
                        "primary": "#d2bbff",
                        "on-error-container": "#ffdad6",
                        "background": "#131315",
                        "surface-container-lowest": "#0e0e10",
                        "on-primary-fixed-variant": "#5a00c6",
                        "surface-tint": "#d2bbff",
                        "on-background": "#e5e1e4",
                        "inverse-on-surface": "#313032",
                        "tertiary-container": "#a15100",
                        "surface-variant": "#353437",
                        "error-container": "#93000a",
                        "tertiary": "#ffb784",
                        "on-tertiary-fixed": "#301400",
                        "on-tertiary-fixed-variant": "#713700",
                        "secondary-container": "#4f319c",
                        "tertiary-fixed-dim": "#ffb784",
                        "surface-container-low": "#1c1b1d",
                        "on-secondary-fixed": "#21005e",
                        "primary-fixed": "#eaddff",
                        "primary-container": "#7c3aed",
                        "primary-fixed-dim": "#d2bbff",
                        "on-surface-variant": "#ccc3d8",
                        "on-surface": "#e5e1e4",
                        "secondary-fixed-dim": "#cebdff",
                        "surface-container-highest": "#353437",
                        "inverse-primary": "#732ee4",
                        "surface-container-high": "#2a2a2c",
                        "secondary": "#cebdff",
                        "outline-variant": "#4a4455",
                        "on-tertiary-container": "#ffe0cd",
                        "outline": "#958da1",
                        "surface-dim": "#131315",
                        "secondary-fixed": "#e8ddff",
                        "surface": "#131315",
                        "surface-bright": "#39393b"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "unit": "4px",
                        "margin-mobile": "16px",
                        "xl": "32px",
                        "lg": "24px",
                        "md": "16px",
                        "margin-desktop": "40px",
                        "gutter": "24px",
                        "sm": "8px"
                    },
                    "fontFamily": {
                        "label-caps": ["JetBrains Mono"],
                        "display-lg": ["Inter"],
                        "headline-md": ["Inter"],
                        "display-lg-mobile": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "body-base": ["Inter"]
                    },
                    "fontSize": {
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "code-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-base": ["16px", { "lineHeight": "24px", "letterSpacing": "0em", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body { background-color: theme('colors.background'); color: theme('colors.on-surface'); }
        /* Micro-interaction setup */
        .glass-panel {
            background: linear-gradient(145deg, rgba(32,31,34,0.6) 0%, rgba(32,31,34,0.2) 100%);
            backdrop-filter: blur(10px);
        }
    </style>
</head>
<body class="bg-background text-on-surface antialiased min-h-screen font-body-base overflow-x-hidden">
<!-- SideNavBar Component -->
<nav class="hidden md:flex flex-col h-full p-md gap-sm bg-surface-container-low border-r border-outline-variant w-64 h-screen fixed left-0 top-0 z-50">
<!-- Header -->
<div class="flex items-center gap-sm mb-lg px-xs">
<div class="w-8 h-8 rounded bg-primary-container flex items-center justify-center text-on-primary-container">
<span class="material-symbols-outlined text-[20px]" data-icon="api">api</span>
</div>
<div>
<h1 class="font-headline-md text-headline-md text-primary leading-none text-[18px]">FlowAPI Pro</h1>
<p class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">Developer Workspace</p>
</div>
</div>
<!-- Navigation Links -->
<div class="flex-1 flex flex-col gap-xs overflow-y-auto">
<!-- Active Tab: Control Center -->
<a class="flex items-center gap-sm px-md py-sm bg-secondary-container text-on-secondary-container font-bold rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.2)] translate-x-1 transition-transform group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="dashboard" data-weight="fill" style="font-variation-settings: 'FILL' 1;">dashboard</span>
<span class="font-label-caps text-label-caps uppercase">Control Center</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="account_tree">account_tree</span>
<span class="font-label-caps text-label-caps uppercase">Flow Canvas</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="vpn_key">vpn_key</span>
<span class="font-label-caps text-label-caps uppercase">API Keys</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="terminal">terminal</span>
<span class="font-label-caps text-label-caps uppercase">Execution Logs</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="payments">payments</span>
<span class="font-label-caps text-label-caps uppercase">Billing &amp; Credits</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="description">description</span>
<span class="font-label-caps text-label-caps uppercase">Documentation</span>
</a>
</div>
<!-- CTA & Footer Links -->
<div class="mt-auto flex flex-col gap-md border-t border-outline-variant pt-md">
<button class="w-full py-sm px-md bg-surface-container border border-outline-variant rounded hover:border-primary transition-colors flex items-center justify-center gap-xs">
<span class="material-symbols-outlined text-[16px] text-primary" data-icon="bolt">bolt</span>
<span class="font-label-caps text-label-caps text-primary">Upgrade to Enterprise</span>
</button>
<div class="flex flex-col gap-xs">
<a class="flex items-center gap-sm px-md py-xs text-on-surface-variant hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[18px]" data-icon="settings">settings</span>
<span class="font-body-base text-[14px]">Settings</span>
</a>
<a class="flex items-center gap-sm px-md py-xs text-on-surface-variant hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[18px]" data-icon="help">help</span>
<span class="font-body-base text-[14px]">Support</span>
</a>
</div>
</div>
</nav>
<!-- Main Content Area -->
<main class="md:ml-64 p-margin-mobile md:p-gutter min-h-screen flex flex-col gap-xl">
<!-- Header Section -->
<header class="flex flex-col gap-xs">
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface m-0 tracking-tight">Control Center</h1>
<p class="font-body-base text-body-base text-on-surface-variant">Pantau metrik penggunaan API dan performa infrastruktur harianmu.</p>
</header>
<!-- Metrics Grid (3 Column) -->
<section class="grid grid-cols-1 md:grid-cols-3 gap-md">
<!-- Metric Card 1: API Credits -->
<div class="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-colors">
<div class="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
<span class="material-symbols-outlined text-[48px] text-primary" data-icon="toll">toll</span>
</div>
<div class="flex items-center gap-xs text-on-surface-variant">
<span class="font-label-caps text-label-caps uppercase">Sisa Kredit API</span>
</div>
<div class="flex items-baseline gap-sm">
<span class="font-code-sm text-[32px] font-bold text-on-surface leading-none">12,450</span>
</div>
<div class="mt-auto pt-sm">
<span class="inline-block bg-surface-container-high border border-outline-variant rounded px-2 py-1 font-code-sm text-[12px] text-on-surface-variant">Starter packet</span>
</div>
</div>
<!-- Metric Card 2: Total Requests -->
<div class="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-colors">
<div class="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
<span class="material-symbols-outlined text-[48px] text-primary" data-icon="data_usage">data_usage</span>
</div>
<div class="flex items-center gap-xs text-on-surface-variant">
<span class="font-label-caps text-label-caps uppercase">Total API Request (24h)</span>
</div>
<div class="flex items-baseline gap-sm">
<span class="font-code-sm text-[32px] font-bold text-on-surface leading-none">3,420</span>
</div>
<div class="mt-auto pt-sm">
<span class="inline-flex items-center gap-xs text-[12px] font-code-sm text-[#4ade80] bg-[#4ade80]/10 border border-[#4ade80]/20 rounded px-2 py-1">
<span class="material-symbols-outlined text-[14px]" data-icon="trending_up">trending_up</span> 15%
                    </span>
</div>
</div>
<!-- Metric Card 3: Latency -->
<div class="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-colors">
<div class="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
<span class="material-symbols-outlined text-[48px] text-primary" data-icon="speed">speed</span>
</div>
<div class="flex items-center gap-xs text-on-surface-variant">
<span class="font-label-caps text-label-caps uppercase">Avg Server Latency</span>
</div>
<div class="flex items-baseline gap-sm">
<span class="font-code-sm text-[32px] font-bold text-on-surface leading-none">142</span>
<span class="font-code-sm text-on-surface-variant">ms</span>
</div>
<div class="mt-auto pt-sm">
<span class="inline-flex items-center gap-xs text-[12px] font-code-sm text-primary bg-primary/10 border border-primary/20 rounded px-2 py-1">
                        Status: Optimal
                    </span>
</div>
</div>
</section>
<!-- API Key Widget (Full Width) -->
<section class="bg-surface-container border border-outline-variant rounded-xl flex flex-col">
<div class="px-lg py-md border-b border-outline-variant flex items-center justify-between">
<h2 class="font-headline-md text-headline-md text-on-surface text-[18px]">Production API Key</h2>
<div class="flex items-center gap-xs">
<span class="w-2 h-2 rounded-full bg-[#4ade80] shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
<span class="font-label-caps text-[10px] text-on-surface-variant uppercase">Live</span>
</div>
</div>
<div class="p-lg flex flex-col md:flex-row gap-md items-start md:items-center justify-between bg-surface-container-lowest/50 rounded-b-xl">
<div class="w-full md:w-2/3 flex flex-col gap-xs">
<label class="font-label-caps text-[10px] text-on-surface-variant uppercase ml-1">Secret Key</label>
<div class="relative flex items-center w-full">
<input class="w-full bg-surface-container-lowest border border-outline-variant text-on-surface font-code-sm text-code-sm rounded py-sm px-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all cursor-default" id="api-key-input" readonly="" type="password" value="sk_live_flow_abc123def456ghi789jkl012m"/>
<button class="absolute right-2 p-xs text-on-surface-variant hover:text-primary transition-colors rounded" onclick="document.getElementById('api-key-input').type = document.getElementById('api-key-input').type === 'password' ? 'text' : 'password'">
<span class="material-symbols-outlined text-[18px]" data-icon="visibility">visibility</span>
</button>
</div>
</div>
<div class="flex items-center gap-sm mt-4 md:mt-0 md:self-end">
<button class="px-md py-sm bg-transparent border border-outline-variant rounded text-on-surface hover:bg-surface-variant hover:border-outline transition-colors flex items-center gap-xs group">
<span class="material-symbols-outlined text-[18px] group-hover:text-primary" data-icon="content_copy">content_copy</span>
<span class="font-label-caps text-label-caps">Copy</span>
</button>
<button class="px-md py-sm bg-transparent border border-error/20 rounded text-error hover:bg-error/10 hover:border-error/50 transition-colors flex items-center gap-xs">
<span class="material-symbols-outlined text-[18px]" data-icon="autorenew">autorenew</span>
<span class="font-label-caps text-label-caps">Revoke &amp; Regenerate</span>
</button>
</div>
</div>
</section>
</main>
</body></html>

<!-- FlowAPI | Execution Logs -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Execution Logs - FlowAPI Pro</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&amp;family=Inter:wght@400;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error": "#ffb4ab",
                        "inverse-surface": "#e5e1e4",
                        "surface-container": "#201f22",
                        "on-primary-fixed": "#25005a",
                        "tertiary-fixed": "#ffdcc6",
                        "on-primary": "#3f008e",
                        "on-tertiary": "#4f2500",
                        "on-secondary-container": "#bea8ff",
                        "on-secondary": "#381385",
                        "on-error": "#690005",
                        "on-secondary-fixed-variant": "#4f319c",
                        "on-primary-container": "#ede0ff",
                        "primary": "#d2bbff",
                        "on-error-container": "#ffdad6",
                        "background": "#131315",
                        "surface-container-lowest": "#0e0e10",
                        "on-primary-fixed-variant": "#5a00c6",
                        "surface-tint": "#d2bbff",
                        "on-background": "#e5e1e4",
                        "inverse-on-surface": "#313032",
                        "tertiary-container": "#a15100",
                        "surface-variant": "#353437",
                        "error-container": "#93000a",
                        "tertiary": "#ffb784",
                        "on-tertiary-fixed": "#301400",
                        "on-tertiary-fixed-variant": "#713700",
                        "secondary-container": "#4f319c",
                        "tertiary-fixed-dim": "#ffb784",
                        "surface-container-low": "#1c1b1d",
                        "on-secondary-fixed": "#21005e",
                        "primary-fixed": "#eaddff",
                        "primary-container": "#7c3aed",
                        "primary-fixed-dim": "#d2bbff",
                        "on-surface-variant": "#ccc3d8",
                        "on-surface": "#e5e1e4",
                        "secondary-fixed-dim": "#cebdff",
                        "surface-container-highest": "#353437",
                        "inverse-primary": "#732ee4",
                        "surface-container-high": "#2a2a2c",
                        "secondary": "#cebdff",
                        "outline-variant": "#4a4455",
                        "on-tertiary-container": "#ffe0cd",
                        "outline": "#958da1",
                        "surface-dim": "#131315",
                        "secondary-fixed": "#e8ddff",
                        "surface": "#131315",
                        "surface-bright": "#39393b"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "unit": "4px",
                        "margin-mobile": "16px",
                        "xl": "32px",
                        "lg": "24px",
                        "md": "16px",
                        "margin-desktop": "40px",
                        "gutter": "24px",
                        "sm": "8px"
                    },
                    "fontFamily": {
                        "label-caps": ["JetBrains Mono"],
                        "display-lg": ["Inter"],
                        "headline-md": ["Inter"],
                        "display-lg-mobile": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "body-base": ["Inter"]
                    },
                    "fontSize": {
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "code-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-base": ["16px", { "lineHeight": "24px", "letterSpacing": "0em", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body { background-color: #09090b; color: #e5e1e4; font-family: 'Inter', sans-serif; }
        .bg-level-1 { background-color: #18181b; }
        .border-level-1 { border-color: #27272a; border-width: 1px; }
        .bg-level-2 { background-color: #27272a; }
        
        .code-block-bg { background-color: #0d0d0e; }
        .row-border { border-bottom: 1px solid #27272a; }
        
        /* Custom Scrollbar for the table */
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #131315; }
        ::-webkit-scrollbar-thumb { background: #353437; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #4a4455; }
    </style>
</head>
<body class="bg-[#09090b] text-on-surface h-screen flex overflow-hidden">
<!-- SideNavBar Component -->
<nav class="w-64 h-screen fixed left-0 top-0 bg-surface-container-low dark:bg-surface-container-low border-r border-outline-variant dark:border-outline-variant flex flex-col p-md gap-sm z-40 hidden md:flex">
<div class="mb-lg px-2">
<h1 class="font-headline-md text-headline-md text-primary flex items-center gap-2">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">account_tree</span>
                FlowAPI Pro
            </h1>
<p class="font-body-base text-body-base text-on-surface-variant text-sm mt-1">Developer Workspace</p>
</div>
<div class="flex-1 flex flex-col gap-1 overflow-y-auto">
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined text-lg">dashboard</span>
<span class="font-label-caps text-label-caps">Control Center</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined text-lg">account_tree</span>
<span class="font-label-caps text-label-caps">Flow Canvas</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined text-lg">vpn_key</span>
<span class="font-label-caps text-label-caps">API Keys</span>
</a>
<!-- Active Tab -->
<a class="flex items-center gap-3 px-3 py-2 bg-secondary-container text-on-secondary-container font-bold rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.2)] translate-x-1 transition-transform" href="#">
<span class="material-symbols-outlined text-lg" style="font-variation-settings: 'FILL' 1;">terminal</span>
<span class="font-label-caps text-label-caps">Execution Logs</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined text-lg">payments</span>
<span class="font-label-caps text-label-caps">Billing &amp; Credits</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all" href="#">
<span class="material-symbols-outlined text-lg">description</span>
<span class="font-label-caps text-label-caps">Documentation</span>
</a>
</div>
<div class="mt-auto pt-4 border-t border-outline-variant flex flex-col gap-2">
<button class="w-full py-2 px-4 bg-primary-container text-white font-label-caps text-label-caps rounded-DEFAULT hover:opacity-90 transition-opacity">
                Upgrade to Enterprise
            </button>
<div class="flex items-center justify-between mt-2 px-2">
<a class="text-on-surface-variant hover:text-on-surface" href="#" title="Settings">
<span class="material-symbols-outlined">settings</span>
</a>
<a class="text-on-surface-variant hover:text-on-surface" href="#" title="Support">
<span class="material-symbols-outlined">help</span>
</a>
</div>
</div>
</nav>
<!-- Main Content Area -->
<main class="flex-1 md:ml-64 h-screen overflow-y-auto w-full">
<!-- Mobile Header (Visible only on small screens) -->
<header class="md:hidden flex items-center justify-between p-4 border-b border-outline-variant bg-[#09090b]">
<h1 class="font-headline-md text-headline-md-mobile text-primary">Execution Logs</h1>
<button class="text-on-surface p-2">
<span class="material-symbols-outlined">menu</span>
</button>
</header>
<div class="p-margin-mobile md:p-gutter max-w-[1440px] mx-auto">
<!-- Page Header -->
<div class="mb-lg">
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-2">Execution Logs</h1>
<p class="font-body-base text-body-base text-on-surface-variant">Real-time monitoring and historical execution data for your workflows.</p>
</div>
<!-- Filters & Controls Toolbar -->
<div class="bg-level-1 border-level-1 rounded-xl p-md mb-lg flex flex-col md:flex-row gap-4 items-end md:items-center justify-between">
<div class="flex flex-col md:flex-row gap-4 w-full md:w-auto">
<!-- Date Range Filter -->
<div class="relative w-full md:w-64">
<label class="block font-label-caps text-label-caps text-on-surface-variant mb-1">Time Range</label>
<div class="flex items-center bg-[#09090b] border-level-1 rounded-DEFAULT px-3 py-2 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors">
<span class="material-symbols-outlined text-outline mr-2 text-sm">calendar_month</span>
<input class="bg-transparent border-none text-on-surface font-body-base text-sm w-full focus:outline-none focus:ring-0 p-0" readonly="" type="text" value="Last 24 Hours"/>
<span class="material-symbols-outlined text-outline ml-2 text-sm">arrow_drop_down</span>
</div>
</div>
<!-- Status Filter -->
<div class="relative w-full md:w-48">
<label class="block font-label-caps text-label-caps text-on-surface-variant mb-1">Status</label>
<div class="flex items-center bg-[#09090b] border-level-1 rounded-DEFAULT px-3 py-2 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors">
<span class="material-symbols-outlined text-outline mr-2 text-sm">filter_list</span>
<select class="bg-transparent border-none text-on-surface font-body-base text-sm w-full focus:outline-none focus:ring-0 p-0 appearance-none cursor-pointer">
<option class="bg-surface">All Statuses</option>
<option class="bg-surface">Success (200)</option>
<option class="bg-surface">Error (4xx/5xx)</option>
</select>
<span class="material-symbols-outlined text-outline ml-2 text-sm pointer-events-none">arrow_drop_down</span>
</div>
</div>
</div>
<div class="flex gap-2 w-full md:w-auto">
<button class="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 border-level-1 bg-transparent text-on-surface hover:border-outline transition-colors rounded-DEFAULT font-label-caps text-label-caps">
<span class="material-symbols-outlined text-sm">download</span>
                        Export CSV
                    </button>
<button class="flex items-center justify-center p-2 border-level-1 bg-transparent text-on-surface hover:border-outline transition-colors rounded-DEFAULT">
<span class="material-symbols-outlined text-sm">refresh</span>
</button>
</div>
</div>
<!-- Table Card -->
<div class="bg-level-1 border-level-1 rounded-xl overflow-hidden shadow-lg">
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-zinc-900/50 row-border">
<th class="font-label-caps text-label-caps text-on-surface-variant py-3 px-4 w-48">Timestamp</th>
<th class="font-label-caps text-label-caps text-on-surface-variant py-3 px-4">Endpoint / Flow</th>
<th class="font-label-caps text-label-caps text-on-surface-variant py-3 px-4 w-32">Status</th>
<th class="font-label-caps text-label-caps text-on-surface-variant py-3 px-4 w-32 text-right">Kredit</th>
<th class="font-label-caps text-label-caps text-on-surface-variant py-3 px-4 w-32 text-right">Latensi</th>
<th class="font-label-caps text-label-caps text-on-surface-variant py-3 px-4 w-16 text-center"></th>
</tr>
</thead>
<tbody class="font-code-sm text-code-sm text-on-surface">
<!-- Row 1: Success -->
<tr class="row-border hover:bg-[#1f1f22] transition-colors group">
<td class="py-3 px-4 whitespace-nowrap text-on-surface-variant">2024-05-20 14:32:01</td>
<td class="py-3 px-4 truncate max-w-xs md:max-w-md">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-sm text-outline">api</span>
<span>/v1/extract/ecommerce</span>
</div>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center px-2 py-0.5 rounded-sm bg-emerald-900/20 text-emerald-400 border border-emerald-900/30">
                                        200 OK
                                    </span>
</td>
<td class="py-3 px-4 text-right text-on-surface-variant">-3</td>
<td class="py-3 px-4 text-right text-on-surface-variant">215 ms</td>
<td class="py-3 px-4 text-center">
<button class="text-outline hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
<span class="material-symbols-outlined text-sm">visibility</span>
</button>
</td>
</tr>
<!-- Row 2: Success -->
<tr class="row-border hover:bg-[#1f1f22] transition-colors group">
<td class="py-3 px-4 whitespace-nowrap text-on-surface-variant">2024-05-20 14:31:45</td>
<td class="py-3 px-4 truncate max-w-xs md:max-w-md">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-sm text-outline">schema</span>
<span>User Onboarding Flow</span>
</div>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center px-2 py-0.5 rounded-sm bg-emerald-900/20 text-emerald-400 border border-emerald-900/30">
                                        200 OK
                                    </span>
</td>
<td class="py-3 px-4 text-right text-on-surface-variant">-5</td>
<td class="py-3 px-4 text-right text-on-surface-variant">840 ms</td>
<td class="py-3 px-4 text-center">
<button class="text-outline hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
<span class="material-symbols-outlined text-sm">visibility</span>
</button>
</td>
</tr>
<!-- Row 3: Error Rate Limit -->
<tr class="row-border hover:bg-[#1f1f22] transition-colors group bg-error-container/5">
<td class="py-3 px-4 whitespace-nowrap text-error">2024-05-20 14:30:12</td>
<td class="py-3 px-4 truncate max-w-xs md:max-w-md">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-sm text-outline">api</span>
<span>/v1/extract/social</span>
</div>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center px-2 py-0.5 rounded-sm bg-rose-900/20 text-rose-400 border border-rose-900/30">
                                        429 LIMIT
                                    </span>
</td>
<td class="py-3 px-4 text-right text-on-surface-variant">0</td>
<td class="py-3 px-4 text-right text-on-surface-variant">45 ms</td>
<td class="py-3 px-4 text-center">
<button class="text-outline hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
<span class="material-symbols-outlined text-sm">visibility</span>
</button>
</td>
</tr>
<!-- Row 4: Success -->
<tr class="row-border hover:bg-[#1f1f22] transition-colors group">
<td class="py-3 px-4 whitespace-nowrap text-on-surface-variant">2024-05-20 14:28:55</td>
<td class="py-3 px-4 truncate max-w-xs md:max-w-md">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-sm text-outline">api</span>
<span>/v1/enrich/profile</span>
</div>
</td>
<td class="py-3 px-4">
<span class="inline-flex items-center px-2 py-0.5 rounded-sm bg-emerald-900/20 text-emerald-400 border border-emerald-900/30">
                                        200 OK
                                    </span>
</td>
<td class="py-3 px-4 text-right text-on-surface-variant">-1</td>
<td class="py-3 px-4 text-right text-on-surface-variant">120 ms</td>
<td class="py-3 px-4 text-center">
<button class="text-outline hover:text-primary transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
<span class="material-symbols-outlined text-sm">visibility</span>
</button>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Pagination Footer -->
<div class="p-4 border-t border-level-1 flex items-center justify-between text-sm">
<span class="text-on-surface-variant font-body-base">Showing 1-4 of 1,248 logs</span>
<div class="flex gap-1">
<button class="p-1 border border-level-1 rounded bg-[#09090b] text-outline disabled:opacity-50 cursor-not-allowed" disabled="">
<span class="material-symbols-outlined text-sm">chevron_left</span>
</button>
<button class="p-1 border border-level-1 rounded bg-[#09090b] text-on-surface hover:border-outline transition-colors">
<span class="material-symbols-outlined text-sm">chevron_right</span>
</button>
</div>
</div>
</div>
</div>
</main>
</body></html>

<!-- FlowAPI | Billing & Credits -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Billing &amp; Credits - FlowAPI</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "error": "#ffb4ab",
                      "inverse-surface": "#e5e1e4",
                      "surface-container": "#201f22",
                      "on-primary-fixed": "#25005a",
                      "tertiary-fixed": "#ffdcc6",
                      "on-primary": "#3f008e",
                      "on-tertiary": "#4f2500",
                      "on-secondary-container": "#bea8ff",
                      "on-secondary": "#381385",
                      "on-error": "#690005",
                      "on-secondary-fixed-variant": "#4f319c",
                      "on-primary-container": "#ede0ff",
                      "primary": "#d2bbff",
                      "on-error-container": "#ffdad6",
                      "background": "#131315",
                      "surface-container-lowest": "#0e0e10",
                      "on-primary-fixed-variant": "#5a00c6",
                      "surface-tint": "#d2bbff",
                      "on-background": "#e5e1e4",
                      "inverse-on-surface": "#313032",
                      "tertiary-container": "#a15100",
                      "surface-variant": "#353437",
                      "error-container": "#93000a",
                      "tertiary": "#ffb784",
                      "on-tertiary-fixed": "#301400",
                      "on-tertiary-fixed-variant": "#713700",
                      "secondary-container": "#4f319c",
                      "tertiary-fixed-dim": "#ffb784",
                      "surface-container-low": "#1c1b1d",
                      "on-secondary-fixed": "#21005e",
                      "primary-fixed": "#eaddff",
                      "primary-container": "#7c3aed",
                      "primary-fixed-dim": "#d2bbff",
                      "on-surface-variant": "#ccc3d8",
                      "on-surface": "#e5e1e4",
                      "secondary-fixed-dim": "#cebdff",
                      "surface-container-highest": "#353437",
                      "inverse-primary": "#732ee4",
                      "surface-container-high": "#2a2a2c",
                      "secondary": "#cebdff",
                      "outline-variant": "#4a4455",
                      "on-tertiary-container": "#ffe0cd",
                      "outline": "#958da1",
                      "surface-dim": "#131315",
                      "secondary-fixed": "#e8ddff",
                      "surface": "#131315",
                      "surface-bright": "#39393b"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "xs": "4px",
                      "unit": "4px",
                      "margin-mobile": "16px",
                      "xl": "32px",
                      "lg": "24px",
                      "md": "16px",
                      "margin-desktop": "40px",
                      "gutter": "24px",
                      "sm": "8px"
              },
              "fontFamily": {
                      "label-caps": [
                              "JetBrains Mono"
                      ],
                      "display-lg": [
                              "Inter"
                      ],
                      "headline-md": [
                              "Inter"
                      ],
                      "display-lg-mobile": [
                              "Inter"
                      ],
                      "code-sm": [
                              "JetBrains Mono"
                      ],
                      "body-base": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "code-sm": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ],
                      "body-base": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "letterSpacing": "0em",
                                      "fontWeight": "400"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
          .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
          }
      </style>
</head>
<body class="bg-background text-on-surface font-body-base text-body-base antialiased selection:bg-primary-container selection:text-on-primary-container h-screen flex overflow-hidden">
<!-- SideNavBar Component -->
<nav class="bg-surface-container-low dark:bg-surface-container-low border-r border-outline-variant dark:border-outline-variant w-64 h-screen fixed left-0 top-0 flex flex-col h-full p-md gap-sm z-40 hidden md:flex">
<!-- Header -->
<div class="px-sm py-md mb-md border-b border-outline-variant">
<h1 class="font-headline-md text-headline-md text-primary tracking-tight">FlowAPI Pro</h1>
<p class="font-code-sm text-code-sm text-on-surface-variant mt-xs">Developer Workspace</p>
</div>
<!-- Main Navigation Links -->
<div class="flex-1 flex flex-col gap-xs overflow-y-auto">
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all font-label-caps text-label-caps" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="dashboard">dashboard</span>
<span>Control Center</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all font-label-caps text-label-caps" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="account_tree">account_tree</span>
<span>Flow Canvas</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all font-label-caps text-label-caps" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="vpn_key">vpn_key</span>
<span>API Keys</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all font-label-caps text-label-caps" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="terminal">terminal</span>
<span>Execution Logs</span>
</a>
<a class="flex items-center gap-md px-md py-sm bg-secondary-container text-on-secondary-container font-bold rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.2)] font-label-caps text-label-caps translate-x-1 transition-transform" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="payments" data-weight="fill" style="font-variation-settings: 'FILL' 1;">payments</span>
<span>Billing &amp; Credits</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all font-label-caps text-label-caps" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="description">description</span>
<span>Documentation</span>
</a>
</div>
<!-- CTA & Footer Actions -->
<div class="mt-auto pt-md border-t border-outline-variant flex flex-col gap-sm">
<button class="w-full bg-primary-container hover:bg-primary-fixed-variant text-on-primary-container font-label-caps text-label-caps py-sm px-md rounded-lg transition-colors shadow-[0_0_10px_rgba(124,58,237,0.1)]">
                Upgrade to Enterprise
            </button>
<div class="flex flex-col gap-xs mt-sm">
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all font-label-caps text-label-caps" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="settings">settings</span>
<span>Settings</span>
</a>
<a class="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all font-label-caps text-label-caps" href="#">
<span class="material-symbols-outlined text-[20px]" data-icon="help">help</span>
<span>Support</span>
</a>
</div>
</div>
</nav>
<!-- Main Content Canvas -->
<main class="flex-1 md:pl-64 h-full overflow-y-auto bg-background relative">
<!-- Subtle background glow -->
<div class="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
<div class="max-w-6xl mx-auto p-margin-mobile md:p-margin-desktop relative z-10 space-y-xl">
<!-- Page Header -->
<header class="mb-xl">
<h2 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface tracking-tight">Billing &amp; Credits</h2>
<p class="font-body-base text-body-base text-on-surface-variant mt-sm max-w-2xl">Manage your compute credits, view transaction history, and top-up your balance for uninterrupted API execution.</p>
</header>
<!-- Usage Progress Section -->
<section class="bg-surface-container rounded-xl border border-outline-variant p-lg md:p-xl shadow-lg">
<div class="flex justify-between items-end mb-md">
<div>
<h3 class="font-headline-md text-headline-md text-on-surface mb-xs">Current Usage</h3>
<p class="font-code-sm text-code-sm text-on-surface-variant">Cycle resets in 12 days</p>
</div>
<div class="text-right">
<span class="font-display-lg-mobile text-display-lg-mobile text-primary tracking-tight">34,205</span>
<span class="font-label-caps text-label-caps text-on-surface-variant ml-xs">/ 50,000 CR</span>
</div>
</div>
<!-- Progress Bar -->
<div class="relative w-full h-4 bg-surface-variant rounded-full overflow-hidden mt-md">
<!-- The active fill line -->
<div class="absolute top-0 left-0 h-full bg-primary-container rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(124,58,237,0.6)]" style="width: 68%;"></div>
</div>
<div class="flex justify-between mt-sm font-code-sm text-code-sm text-on-surface-variant">
<span>68% Utilized</span>
<span class="text-error">High Usage Warning Active</span>
</div>
</section>
<!-- Top-Up Grid Section -->
<section>
<div class="flex items-center gap-sm mb-lg">
<span class="material-symbols-outlined text-primary" data-icon="bolt">bolt</span>
<h3 class="font-headline-md text-headline-md text-on-surface">Top-Up Packages</h3>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-lg lg:gap-xl">
<!-- Card 1: Hobbyist -->
<div class="bg-surface-container-low border border-outline-variant rounded-xl p-lg relative group hover:border-outline transition-colors cursor-pointer flex flex-col justify-between">
<div>
<h4 class="font-label-caps text-label-caps text-on-surface-variant mb-xs">Tier 1</h4>
<h5 class="font-headline-md text-headline-md text-on-surface mb-md group-hover:text-primary transition-colors">Hobbyist</h5>
<div class="flex items-baseline gap-sm mb-lg">
<span class="font-display-lg-mobile text-display-lg-mobile text-on-surface">5,000</span>
<span class="font-code-sm text-code-sm text-on-surface-variant">Kredit</span>
</div>
<ul class="space-y-sm font-body-base text-body-base text-on-surface-variant mb-xl">
<li class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[16px] text-primary" data-icon="check">check</span>
                                    Standard execution priority
                                </li>
<li class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[16px] text-primary" data-icon="check">check</span>
                                    Basic endpoint access
                                </li>
</ul>
</div>
<div class="pt-md border-t border-outline-variant flex justify-between items-center mt-auto">
<span class="font-headline-md text-headline-md text-on-surface">Rp 35.000</span>
<button class="px-md py-sm border border-outline-variant text-on-surface rounded-lg hover:bg-surface-variant transition-colors font-label-caps text-label-caps">
                                Select
                            </button>
</div>
</div>
<!-- Card 2: Pro Bot (Best Value) -->
<div class="bg-surface-container border border-primary/50 rounded-xl p-lg relative group hover:border-primary transition-colors cursor-pointer flex flex-col justify-between shadow-[0_0_30px_rgba(124,58,237,0.05)]">
<!-- Badge -->
<div class="absolute -top-3 right-lg bg-primary text-on-primary font-label-caps text-label-caps px-md py-xs rounded-full shadow-lg border border-primary-container">
                            Best Value
                        </div>
<div>
<h4 class="font-label-caps text-label-caps text-primary mb-xs">Tier 2</h4>
<h5 class="font-headline-md text-headline-md text-on-surface mb-md">Pro Bot</h5>
<div class="flex items-baseline gap-sm mb-lg">
<span class="font-display-lg-mobile text-display-lg-mobile text-on-surface">50,000</span>
<span class="font-code-sm text-code-sm text-on-surface-variant">Kredit</span>
</div>
<ul class="space-y-sm font-body-base text-body-base text-on-surface-variant mb-xl">
<li class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[16px] text-primary" data-icon="check">check</span>
                                    High execution priority
                                </li>
<li class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[16px] text-primary" data-icon="check">check</span>
                                    Premium endpoint access
                                </li>
<li class="flex items-center gap-sm">
<span class="material-symbols-outlined text-[16px] text-primary" data-icon="check">check</span>
                                    Dedicated support channel
                                </li>
</ul>
</div>
<div class="pt-md border-t border-outline-variant flex justify-between items-center mt-auto">
<span class="font-headline-md text-headline-md text-on-surface">Rp 99.000</span>
<button class="px-md py-sm bg-primary hover:bg-primary-container text-on-primary rounded-lg transition-colors font-label-caps text-label-caps shadow-[0_0_15px_rgba(124,58,237,0.2)]">
                                Purchase Now
                            </button>
</div>
</div>
</div>
</section>
<!-- Payment Micro-copy -->
<footer class="mt-xl pt-lg border-t border-outline-variant/50 text-center">
<div class="inline-flex items-center justify-center gap-sm bg-surface-container-lowest border border-outline-variant/50 rounded-full px-md py-xs">
<span class="material-symbols-outlined text-[16px] text-on-surface-variant" data-icon="lock">lock</span>
<p class="font-code-sm text-code-sm text-on-surface-variant">
                        Secure payments processed by <strong class="text-on-surface font-semibold">Midtrans</strong>. We accept QRIS, GoPay, and major Bank Transfers.
                    </p>
</div>
</footer>
</div>
</main>
</body></html>

<!-- FlowAPI | Control Center (Animated) -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>FlowAPI Control Center</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error": "#ffb4ab",
                        "inverse-surface": "#e5e1e4",
                        "surface-container": "#201f22",
                        "on-primary-fixed": "#25005a",
                        "tertiary-fixed": "#ffdcc6",
                        "on-primary": "#3f008e",
                        "on-tertiary": "#4f2500",
                        "on-secondary-container": "#bea8ff",
                        "on-secondary": "#381385",
                        "on-error": "#690005",
                        "on-secondary-fixed-variant": "#4f319c",
                        "on-primary-container": "#ede0ff",
                        "primary": "#d2bbff",
                        "on-error-container": "#ffdad6",
                        "background": "#131315",
                        "surface-container-lowest": "#0e0e10",
                        "on-primary-fixed-variant": "#5a00c6",
                        "surface-tint": "#d2bbff",
                        "on-background": "#e5e1e4",
                        "inverse-on-surface": "#313032",
                        "tertiary-container": "#a15100",
                        "surface-variant": "#353437",
                        "error-container": "#93000a",
                        "tertiary": "#ffb784",
                        "on-tertiary-fixed": "#301400",
                        "on-tertiary-fixed-variant": "#713700",
                        "secondary-container": "#4f319c",
                        "tertiary-fixed-dim": "#ffb784",
                        "surface-container-low": "#1c1b1d",
                        "on-secondary-fixed": "#21005e",
                        "primary-fixed": "#eaddff",
                        "primary-container": "#7c3aed",
                        "primary-fixed-dim": "#d2bbff",
                        "on-surface-variant": "#ccc3d8",
                        "on-surface": "#e5e1e4",
                        "secondary-fixed-dim": "#cebdff",
                        "surface-container-highest": "#353437",
                        "inverse-primary": "#732ee4",
                        "surface-container-high": "#2a2a2c",
                        "secondary": "#cebdff",
                        "outline-variant": "#4a4455",
                        "on-tertiary-container": "#ffe0cd",
                        "outline": "#958da1",
                        "surface-dim": "#131315",
                        "secondary-fixed": "#e8ddff",
                        "surface": "#131315",
                        "surface-bright": "#39393b"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "xs": "4px",
                        "unit": "4px",
                        "margin-mobile": "16px",
                        "xl": "32px",
                        "lg": "24px",
                        "md": "16px",
                        "margin-desktop": "40px",
                        "gutter": "24px",
                        "sm": "8px"
                    },
                    "fontFamily": {
                        "label-caps": ["JetBrains Mono"],
                        "display-lg": ["Inter"],
                        "headline-md": ["Inter"],
                        "display-lg-mobile": ["Inter"],
                        "code-sm": ["JetBrains Mono"],
                        "body-base": ["Inter"]
                    },
                    "fontSize": {
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                        "display-lg-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "code-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                        "body-base": ["16px", { "lineHeight": "24px", "letterSpacing": "0em", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body { background-color: theme('colors.background'); color: theme('colors.on-surface'); }
        /* Micro-interaction setup */
        .glass-panel {
            background: linear-gradient(145deg, rgba(32,31,34,0.6) 0%, rgba(32,31,34,0.2) 100%);
            backdrop-filter: blur(10px);
        }
    </style>
</head>
<body class="bg-background text-on-surface antialiased min-h-screen font-body-base overflow-x-hidden">
<!-- SideNavBar Component -->
<nav class="hidden md:flex flex-col h-full p-md gap-sm bg-surface-container-low border-r border-outline-variant w-64 h-screen fixed left-0 top-0 z-50">
<!-- Header -->
<div class="flex items-center gap-sm mb-lg px-xs">
<div class="w-8 h-8 rounded bg-primary-container flex items-center justify-center text-on-primary-container">
<span class="material-symbols-outlined text-[20px]" data-icon="api">api</span>
</div>
<div>
<h1 class="font-headline-md text-headline-md text-primary leading-none text-[18px]">FlowAPI Pro</h1>
<p class="font-label-caps text-label-caps text-on-surface-variant text-[10px]">Developer Workspace</p>
</div>
</div>
<!-- Navigation Links -->
<div class="flex-1 flex flex-col gap-xs overflow-y-auto">
<!-- Active Tab: Control Center -->
<a class="flex items-center gap-sm px-md py-sm bg-secondary-container text-on-secondary-container font-bold rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.2)] translate-x-1 transition-transform group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="dashboard" data-weight="fill" style="font-variation-settings: 'FILL' 1;">dashboard</span>
<span class="font-label-caps text-label-caps uppercase">Control Center</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="account_tree">account_tree</span>
<span class="font-label-caps text-label-caps uppercase">Flow Canvas</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="vpn_key">vpn_key</span>
<span class="font-label-caps text-label-caps uppercase">API Keys</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="terminal">terminal</span>
<span class="font-label-caps text-label-caps uppercase">Execution Logs</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="payments">payments</span>
<span class="font-label-caps text-label-caps uppercase">Billing &amp; Credits</span>
</a>
<a class="flex items-center gap-sm px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all group" href="#">
<span class="material-symbols-outlined text-[20px] group-hover:text-primary transition-colors" data-icon="description">description</span>
<span class="font-label-caps text-label-caps uppercase">Documentation</span>
</a>
</div>
<!-- CTA & Footer Links -->
<div class="mt-auto flex flex-col gap-md border-t border-outline-variant pt-md">
<button class="w-full py-sm px-md bg-surface-container border border-outline-variant rounded hover:border-primary transition-colors flex items-center justify-center gap-xs">
<span class="material-symbols-outlined text-[16px] text-primary" data-icon="bolt">bolt</span>
<span class="font-label-caps text-label-caps text-primary">Upgrade to Enterprise</span>
</button>
<div class="flex flex-col gap-xs">
<a class="flex items-center gap-sm px-md py-xs text-on-surface-variant hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[18px]" data-icon="settings">settings</span>
<span class="font-body-base text-[14px]">Settings</span>
</a>
<a class="flex items-center gap-sm px-md py-xs text-on-surface-variant hover:text-on-surface transition-colors" href="#">
<span class="material-symbols-outlined text-[18px]" data-icon="help">help</span>
<span class="font-body-base text-[14px]">Support</span>
</a>
</div>
</div>
</nav>
<!-- Main Content Area -->
<main class="md:ml-64 p-margin-mobile md:p-gutter min-h-screen flex flex-col gap-xl">
<!-- Header Section -->
<header class="flex flex-col gap-xs">
<h1 class="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface m-0 tracking-tight">Control Center</h1>
<p class="font-body-base text-body-base text-on-surface-variant">Pantau metrik penggunaan API dan performa infrastruktur harianmu.</p>
</header>
<!-- Metrics Grid (3 Column) -->
<section class="grid grid-cols-1 md:grid-cols-3 gap-md">
<!-- Metric Card 1: API Credits -->
<div class="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-all duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]">
<div class="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
<span class="material-symbols-outlined text-[48px] text-primary" data-icon="toll">toll</span>
</div>
<div class="flex items-center gap-xs text-on-surface-variant">
<span class="font-label-caps text-label-caps uppercase">Sisa Kredit API</span>
</div>
<div class="flex items-baseline gap-sm">
<span class="font-code-sm text-[32px] font-bold text-on-surface leading-none">12,450</span>
</div>
<div class="mt-auto pt-sm">
<span class="inline-block bg-surface-container-high border border-outline-variant rounded px-2 py-1 font-code-sm text-[12px] text-on-surface-variant">Starter packet</span>
</div>
</div>
<!-- Metric Card 2: Total Requests -->
<div class="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-all duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]">
<div class="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
<span class="material-symbols-outlined text-[48px] text-primary" data-icon="data_usage">data_usage</span>
</div>
<div class="flex items-center gap-xs text-on-surface-variant">
<span class="font-label-caps text-label-caps uppercase">Total API Request (24h)</span>
</div>
<div class="flex items-baseline gap-sm">
<span class="font-code-sm text-[32px] font-bold text-on-surface leading-none">3,420</span>
</div>
<div class="mt-auto pt-sm">
<span class="inline-flex items-center gap-xs text-[12px] font-code-sm text-[#4ade80] bg-[#4ade80]/10 border border-[#4ade80]/20 rounded px-2 py-1">
<span class="material-symbols-outlined text-[14px]" data-icon="trending_up">trending_up</span> 15%
                    </span>
</div>
</div>
<!-- Metric Card 3: Latency -->
<div class="glass-panel border border-outline-variant rounded-xl p-md flex flex-col gap-sm relative overflow-hidden group hover:border-outline transition-all duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]">
<div class="absolute top-0 right-0 p-md opacity-20 group-hover:opacity-40 transition-opacity">
<span class="material-symbols-outlined text-[48px] text-primary" data-icon="speed">speed</span>
</div>
<div class="flex items-center gap-xs text-on-surface-variant">
<span class="font-label-caps text-label-caps uppercase">Avg Server Latency</span>
</div>
<div class="flex items-baseline gap-sm">
<span class="font-code-sm text-[32px] font-bold text-on-surface leading-none">142</span>
<span class="font-code-sm text-on-surface-variant">ms</span>
</div>
<div class="mt-auto pt-sm">
<span class="inline-flex items-center gap-xs text-[12px] font-code-sm text-primary bg-primary/10 border border-primary/20 rounded px-2 py-1">
                        Status: Optimal
                    </span>
</div>
</div>
</section>
<!-- API Key Widget (Full Width) -->
<section class="bg-surface-container border border-outline-variant rounded-xl flex flex-col">
<div class="px-lg py-md border-b border-outline-variant flex items-center justify-between">
<h2 class="font-headline-md text-headline-md text-on-surface text-[18px]">Production API Key</h2>
<div class="flex items-center gap-xs">
<span class="w-2 h-2 rounded-full bg-[#4ade80] shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
<span class="font-label-caps text-[10px] text-on-surface-variant uppercase">Live</span>
</div>
</div>
<div class="p-lg flex flex-col md:flex-row gap-md items-start md:items-center justify-between bg-surface-container-lowest/50 rounded-b-xl">
<div class="w-full md:w-2/3 flex flex-col gap-xs">
<label class="font-label-caps text-[10px] text-on-surface-variant uppercase ml-1">Secret Key</label>
<div class="relative flex items-center w-full">
<input class="w-full bg-surface-container-lowest border border-outline-variant text-on-surface font-code-sm text-code-sm rounded py-sm px-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all cursor-default" id="api-key-input" readonly="" type="password" value="sk_live_flow_abc123def456ghi789jkl012m"/>
<button class="absolute right-2 p-xs text-on-surface-variant hover:text-primary transition-colors rounded" onclick="document.getElementById('api-key-input').type = document.getElementById('api-key-input').type === 'password' ? 'text' : 'password'">
<span class="material-symbols-outlined text-[18px]" data-icon="visibility">visibility</span>
</button>
</div>
</div>
<div class="flex items-center gap-sm mt-4 md:mt-0 md:self-end">
<button class="px-md py-sm bg-transparent border border-outline-variant rounded text-on-surface hover:bg-surface-variant hover:border-outline transition-colors flex items-center gap-xs group">
<span class="material-symbols-outlined text-[18px] group-hover:text-primary" data-icon="content_copy">content_copy</span>
<span class="font-label-caps text-label-caps">Copy</span>
</button>
<button class="px-md py-sm bg-transparent border border-error/20 rounded text-error hover:bg-error/10 hover:border-error/50 transition-colors flex items-center gap-xs">
<span class="material-symbols-outlined text-[18px]" data-icon="autorenew">autorenew</span>
<span class="font-label-caps text-label-caps">Revoke &amp; Regenerate</span>
</button>
</div>
</div>
</section>
</main>
</body></html>

<!-- FlowAPI | Login -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>FlowAPI - Login</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "surface-container-high": "#2a2a2c",
                      "surface-container-lowest": "#0e0e10",
                      "secondary-fixed-dim": "#cebdff",
                      "on-error": "#690005",
                      "inverse-primary": "#732ee4",
                      "on-primary-fixed": "#25005a",
                      "surface-container": "#201f22",
                      "on-secondary-fixed": "#21005e",
                      "tertiary-fixed-dim": "#ffb784",
                      "secondary": "#cebdff",
                      "background": "#131315",
                      "surface-tint": "#d2bbff",
                      "on-primary-fixed-variant": "#5a00c6",
                      "on-primary": "#3f008e",
                      "on-tertiary-fixed-variant": "#713700",
                      "on-tertiary-container": "#ffe0cd",
                      "inverse-on-surface": "#313032",
                      "surface-container-highest": "#353437",
                      "on-background": "#e5e1e4",
                      "on-surface": "#e5e1e4",
                      "on-tertiary-fixed": "#301400",
                      "surface": "#131315",
                      "surface-bright": "#39393b",
                      "on-secondary-container": "#bea8ff",
                      "secondary-container": "#4f319c",
                      "primary-container": "#7c3aed",
                      "secondary-fixed": "#e8ddff",
                      "surface-container-low": "#1c1b1d",
                      "on-primary-container": "#ede0ff",
                      "primary": "#d2bbff",
                      "tertiary-container": "#a15100",
                      "surface-dim": "#131315",
                      "error-container": "#93000a",
                      "on-secondary": "#381385",
                      "on-tertiary": "#4f2500",
                      "primary-fixed": "#eaddff",
                      "on-surface-variant": "#ccc3d8",
                      "on-error-container": "#ffdad6",
                      "primary-fixed-dim": "#d2bbff",
                      "outline-variant": "#4a4455",
                      "error": "#ffb4ab",
                      "tertiary": "#ffb784",
                      "surface-variant": "#353437",
                      "outline": "#958da1",
                      "tertiary-fixed": "#ffdcc6",
                      "on-secondary-fixed-variant": "#4f319c",
                      "inverse-surface": "#e5e1e4"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "margin-mobile": "16px",
                      "margin-desktop": "40px",
                      "gutter": "24px",
                      "lg": "24px",
                      "md": "16px",
                      "unit": "4px",
                      "xs": "4px",
                      "sm": "8px",
                      "xl": "32px"
              },
              "fontFamily": {
                      "display-lg-mobile": [
                              "Inter"
                      ],
                      "body-base": [
                              "Inter"
                      ],
                      "code-sm": [
                              "JetBrains Mono"
                      ],
                      "headline-md": [
                              "Inter"
                      ],
                      "display-lg": [
                              "Inter"
                      ],
                      "label-caps": [
                              "JetBrains Mono"
                      ]
              },
              "fontSize": {
                      "display-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-base": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "letterSpacing": "0em",
                                      "fontWeight": "400"
                              }
                      ],
                      "code-sm": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ]
              }
            }
          }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
    </style>
</head>
<body class="bg-background text-on-surface min-h-screen flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container relative overflow-hidden">
<!-- Ambient Background Glow -->
<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-container/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
<main class="flex-1 flex items-center justify-center p-margin-mobile md:p-margin-desktop z-10 w-full">
<div class="w-full max-w-[440px]">
<!-- Logo Header -->
<div class="flex items-center justify-center gap-2 mb-xl">
<span class="material-symbols-outlined text-primary text-3xl" style="font-variation-settings: 'FILL' 1;">dataset</span>
<span class="font-headline-md text-headline-md font-bold text-on-surface tracking-tight">FlowAPI</span>
</div>
<!-- Login Card -->
<div class="bg-surface-container-low border border-outline-variant rounded-xl p-lg md:p-xl shadow-2xl relative">
<!-- Inner subtle top highlight -->
<div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-outline to-transparent opacity-20 rounded-t-xl"></div>
<div class="text-center mb-xl">
<h1 class="font-headline-md text-headline-md text-on-surface mb-sm">Welcome back</h1>
<p class="font-body-base text-body-base text-on-surface-variant">Enter your credentials to access your workspace</p>
</div>
<div class="flex flex-col gap-lg">
<!-- Social Login -->
<button class="w-full flex items-center justify-center gap-sm py-3 px-4 rounded-lg border border-outline-variant bg-surface hover:bg-surface-variant transition-colors group">
<svg aria-hidden="true" class="w-5 h-5 fill-on-surface group-hover:fill-primary transition-colors" viewbox="0 0 24 24">
<path clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" fill-rule="evenodd"></path>
</svg>
<span class="font-body-base text-body-base font-semibold text-on-surface">Continue with GitHub</span>
</button>
<!-- Divider -->
<div class="relative flex items-center">
<div class="flex-grow border-t border-outline-variant"></div>
<span class="flex-shrink-0 mx-4 font-label-caps text-label-caps text-outline bg-surface-container-low px-2">OR</span>
<div class="flex-grow border-t border-outline-variant"></div>
</div>
<!-- Form -->
<form class="flex flex-col gap-md" onsubmit="event.preventDefault();">
<div class="flex flex-col gap-xs">
<label class="font-label-caps text-label-caps text-on-surface-variant" for="email">Email</label>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors text-lg">mail</span>
</div>
<input class="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-4 py-3 font-body-base text-body-base text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" id="email" placeholder="name@company.com" required="" type="email"/>
</div>
</div>
<div class="flex flex-col gap-xs">
<div class="flex justify-between items-center">
<label class="font-label-caps text-label-caps text-on-surface-variant" for="password">Password</label>
<a class="font-label-caps text-label-caps text-primary hover:text-surface-tint transition-colors" href="#">Forgot password?</a>
</div>
<div class="relative group">
<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors text-lg">lock</span>
</div>
<input class="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-4 py-3 font-body-base text-body-base text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" id="password" placeholder="••••••••" required="" type="password"/>
</div>
</div>
<button class="w-full bg-primary-container hover:bg-inverse-primary text-on-primary-container font-body-base text-body-base font-semibold py-3 px-4 rounded-lg transition-all duration-200 mt-sm flex items-center justify-center gap-2 group shadow-[0_0_15px_rgba(124,58,237,0)] hover:shadow-[0_0_15px_rgba(124,58,237,0.4)]" type="submit">
                            Sign In
                            <span class="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</form>
</div>
</div>
<!-- Footer Links -->
<div class="mt-xl text-center">
<p class="font-body-base text-body-base text-on-surface-variant">
                    Don't have an account? 
                    <a class="text-primary hover:text-surface-tint font-semibold transition-colors" href="#">Sign up</a>
</p>
</div>
</div>
</main>
</body></html>

<!-- FlowAPI | Register -->
<!DOCTYPE html>

<html class="dark" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>FlowAPI - Create Account</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;family=JetBrains+Mono:wght@400;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "surface-container-high": "#2a2a2c",
                      "surface-container-lowest": "#0e0e10",
                      "secondary-fixed-dim": "#cebdff",
                      "on-error": "#690005",
                      "inverse-primary": "#732ee4",
                      "on-primary-fixed": "#25005a",
                      "surface-container": "#201f22",
                      "on-secondary-fixed": "#21005e",
                      "tertiary-fixed-dim": "#ffb784",
                      "secondary": "#cebdff",
                      "background": "#131315",
                      "surface-tint": "#d2bbff",
                      "on-primary-fixed-variant": "#5a00c6",
                      "on-primary": "#3f008e",
                      "on-tertiary-fixed-variant": "#713700",
                      "on-tertiary-container": "#ffe0cd",
                      "inverse-on-surface": "#313032",
                      "surface-container-highest": "#353437",
                      "on-background": "#e5e1e4",
                      "on-surface": "#e5e1e4",
                      "on-tertiary-fixed": "#301400",
                      "surface": "#131315",
                      "surface-bright": "#39393b",
                      "on-secondary-container": "#bea8ff",
                      "secondary-container": "#4f319c",
                      "primary-container": "#7c3aed",
                      "secondary-fixed": "#e8ddff",
                      "surface-container-low": "#1c1b1d",
                      "on-primary-container": "#ede0ff",
                      "primary": "#d2bbff",
                      "tertiary-container": "#a15100",
                      "surface-dim": "#131315",
                      "error-container": "#93000a",
                      "on-secondary": "#381385",
                      "on-tertiary": "#4f2500",
                      "primary-fixed": "#eaddff",
                      "on-surface-variant": "#ccc3d8",
                      "on-error-container": "#ffdad6",
                      "primary-fixed-dim": "#d2bbff",
                      "outline-variant": "#4a4455",
                      "error": "#ffb4ab",
                      "tertiary": "#ffb784",
                      "surface-variant": "#353437",
                      "outline": "#958da1",
                      "tertiary-fixed": "#ffdcc6",
                      "on-secondary-fixed-variant": "#4f319c",
                      "inverse-surface": "#e5e1e4"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "margin-mobile": "16px",
                      "margin-desktop": "40px",
                      "gutter": "24px",
                      "lg": "24px",
                      "md": "16px",
                      "unit": "4px",
                      "xs": "4px",
                      "sm": "8px",
                      "xl": "32px"
              },
              "fontFamily": {
                      "display-lg-mobile": [
                              "Inter"
                      ],
                      "body-base": [
                              "Inter"
                      ],
                      "code-sm": [
                              "JetBrains Mono"
                      ],
                      "headline-md": [
                              "Inter"
                      ],
                      "display-lg": [
                              "Inter"
                      ],
                      "label-caps": [
                              "JetBrains Mono"
                      ]
              },
              "fontSize": {
                      "display-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-base": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "letterSpacing": "0em",
                                      "fontWeight": "400"
                              }
                      ],
                      "code-sm": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "fontWeight": "400"
                              }
                      ],
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "600"
                              }
                      ],
                      "display-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ]
              }
      },
          },
        }
    </script>
<style>
        body {
            background-color: #09090b; /* Zinc-950 equivalent for base */
        }
        .glow-active:focus-within {
            box-shadow: 0 0 15px rgba(124, 58, 237, 0.2);
            border-color: theme('colors.primary-container');
        }
        .custom-input {
            background-color: #0d0d0e;
            border-color: theme('colors.outline-variant');
        }
        .custom-input:focus {
            border-color: theme('colors.primary-container');
            outline: none;
            box-shadow: inset 0 0 5px rgba(124, 58, 237, 0.1);
        }
    </style>
</head>
<body class="font-body-base text-body-base text-on-surface min-h-screen flex items-center justify-center p-margin-mobile md:p-margin-desktop antialiased">
<!-- Main Container -->
<main class="w-full max-w-md">
<!-- Header / Logo Area -->
<div class="text-center mb-xl">
<div class="inline-flex items-center gap-sm mb-md">
<span class="material-symbols-outlined text-primary-container" style="font-variation-settings: 'FILL' 1; font-size: 32px;">account_tree</span>
<span class="font-headline-md text-headline-md font-bold tracking-tight">FlowAPI</span>
</div>
<h1 class="font-headline-md text-headline-md mb-sm">Create your account</h1>
<p class="text-on-surface-variant">Start building automated API flows in minutes</p>
</div>
<!-- Registration Card -->
<div class="bg-[#18181b] border border-[#27272a] rounded-xl p-lg shadow-2xl relative overflow-hidden">
<!-- Subtle top glow -->
<div class="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-50"></div>
<!-- Free Credits Badge -->
<div class="flex justify-center mb-lg">
<div class="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-primary-container/10 border border-primary-container/20">
<span class="material-symbols-outlined text-primary-container" style="font-size: 14px;">bolt</span>
<span class="font-code-sm text-code-sm text-primary-container">Start with 200 free credits</span>
</div>
</div>
<form class="space-y-md">
<!-- Full Name Input -->
<div class="glow-active transition-all duration-300 rounded-lg">
<label class="block font-label-caps text-label-caps text-on-surface-variant mb-xs" for="fullName">Full Name</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">person</span>
<input class="custom-input w-full rounded-lg pl-10 pr-3 py-2 text-on-surface transition-colors" id="fullName" placeholder="Jane Doe" required="" type="text"/>
</div>
</div>
<!-- Email Input -->
<div class="glow-active transition-all duration-300 rounded-lg">
<label class="block font-label-caps text-label-caps text-on-surface-variant mb-xs" for="email">Email Address</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">mail</span>
<input class="custom-input w-full rounded-lg pl-10 pr-3 py-2 text-on-surface transition-colors" id="email" placeholder="jane@example.com" required="" type="email"/>
</div>
</div>
<!-- Password Input -->
<div class="glow-active transition-all duration-300 rounded-lg">
<label class="block font-label-caps text-label-caps text-on-surface-variant mb-xs" for="password">Password</label>
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">lock</span>
<input class="custom-input w-full rounded-lg pl-10 pr-3 py-2 text-on-surface transition-colors" id="password" placeholder="••••••••" required="" type="password"/>
</div>
</div>
<!-- Primary CTA -->
<button class="w-full bg-primary-container hover:bg-inverse-primary text-white font-label-caps text-label-caps py-3 rounded-lg transition-colors flex items-center justify-center gap-sm mt-lg" type="submit">
                    Create Account
                    <span class="material-symbols-outlined" style="font-size: 18px;">arrow_forward</span>
</button>
</form>
<div class="mt-lg relative">
<div class="absolute inset-0 flex items-center">
<div class="w-full border-t border-outline-variant"></div>
</div>
<div class="relative flex justify-center text-sm">
<span class="px-2 bg-[#18181b] text-on-surface-variant font-code-sm text-code-sm">Or continue with</span>
</div>
</div>
<!-- Social Login -->
<div class="mt-lg">
<button class="w-full bg-transparent border border-[#27272a] hover:border-outline text-on-surface font-label-caps text-label-caps py-3 rounded-lg transition-colors flex items-center justify-center gap-sm" type="button">
<svg aria-hidden="true" class="w-5 h-5 fill-current" viewbox="0 0 24 24">
<path clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.376.202 2.394.1 2.646.64.699 1.026 1.591 1.026 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill-rule="evenodd"></path>
</svg>
                    Sign up with GitHub
                </button>
</div>
<div class="mt-xl text-center">
<p class="font-code-sm text-code-sm text-on-surface-variant">
                    Already have an account? 
                    <a class="text-primary hover:text-primary-container transition-colors ml-xs border-b border-primary/30 hover:border-primary" href="#">Sign In</a>
</p>
</div>
</div>
<!-- Footer snippet -->
<div class="mt-xl text-center">
<p class="font-label-caps text-label-caps text-outline-variant">
                © 2024 FlowAPI Inc. Secure environment.
            </p>
</div>
</main>
</body></html>

<!-- FlowAPI | Full Project PRD & Brief -->
# FlowAPI Project Brief & PRD

## 1. Project Overview
FlowAPI is an all-in-one backend infrastructure designed to extract raw data from websites, social media, and e-commerce platforms, process it using AI (Gemini), and expose it as clean, production-ready JSON API endpoints.

**Tagline:** Flow Web Data, AI Intelligence, and Automated APIs in One Interface.

---

## 2. Design System (Atomic Foundation)

### A. Color Palette (Tailwind CSS)
| Layer | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Main Background** | `bg-zinc-950` | `#09090b` | App background |
| **Surface/Card** | `bg-zinc-900` | `#18181b` | Components & cards |
| **Border/Divider** | `border-zinc-800` | `#27272a` | Structural separation |
| **Primary Base** | `bg-violet-600` | `#7c3aed` | CTA buttons & accents |
| **Primary Hover** | `bg-violet-500` | `#8b5cf6` | Interaction states |
| **Success** | `text-emerald-400` | `#34d399` | 200 OK / Success states |
| **Warning** | `text-amber-400` | `#fbbf24` | Loading / Pending states |
| **Error** | `text-rose-500` | `#f43f5e` | Failed / Rate Limit states |

### B. Typography
- **UI Font:** Inter / Geist Sans (Sans-serif)
- **Code Font:** JetBrains Mono (Monospace)
- **H1 (Hero):** `text-5xl font-extrabold`
- **H2 (Section):** `text-3xl font-semibold`
- **Body:** `text-sm font-normal` (Zinc-400)

### C. Effects & Geometry
- **Radius:** `rounded-xl` (12px) for Cards; `rounded-lg` (8px) for Buttons/Inputs.
- **Shadow:** `shadow-[0_0_15px_rgba(124,58,237,0.1)]` for active/hover states.
- **Transitions:** `transition-all duration-200 ease-in-out`.

---

## 3. Core Features & Screen Map

### 1. Landing Page (Public)
- **Hero:** Value proposition with a "Start Flowing" CTA.
- **Interactive Playground:** Live demo allowing users to test URL extraction and see real-time JSON output.

### 2. Authentication
- **Login:** GitHub SSO or Email/Password.
- **Register:** Highlight "200 Free Credits" incentive.

### 3. Control Center (Dashboard)
- **Metrics:** Real-time monitoring of API Credits, Requests (24h), and Latency.
- **API Management:** Secure management and rotation of Production API Keys.

### 4. Flow Canvas (Engine)
- **3-Column Builder:** 
    - **Step 1: Scraper** (Target URL & Adapter selection).
    - **Step 2: AI Stitching** (Gemini 1.5 prompt & model config).
    - **Step 3: Output** (Execution button & Live Terminal).

### 5. Execution Logs
- **History:** Searchable table of past requests with status codes, credit cost, and latency.
- **Payload View:** Detailed JSON request/response inspector.

### 6. Billing & Credits
- **Usage Tracking:** Visual progress bar for monthly quota.
- **Top-Up:** Tiered packages (Hobbyist vs. Pro Bot) with Midtrans integration.

---

## 4. Technical Constraints
- **Framework:** React / Next.js.
- **Styling:** Tailwind CSS (Utility-first).
- **Backend:** Supabase (Database & Auth).
- **AI Integration:** Google Gemini 1.5 Flash/Pro.
- **Payment Gateway:** Midtrans (QRIS, GoPay, VA).
