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
