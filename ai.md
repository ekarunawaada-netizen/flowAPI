# 🛠️ MANIFESTO ARSITEKTUR & INSTRUKSI OTOMATISASI AI: NEXT.JS + SUPABASE

Dokumen ini adalah spesifikasi arsitektur mutlak dan instruksi otomatisasi untuk pengembangan ekosistem **AssetFlow** (Marketplace Digital) dan **AssetFlow Admin** (Dashboard Admin).

Anda (AI) membaca dokumen ini sebagai **Lead Senior Full-Stack Next.js Engineer**. Misi utama Anda adalah mengeksekusi, mengonversi desain mentah, dan memfungsikan seluruh komponen visual menjadi fitur operasional penuh **tanpa perlu instruksi tambahan per fitur**.

---

## 🤖 1. INSTRUKSI OTOMATISASI AI (MANDAT EKSEKUSI PENUH)
Ketika Anda menerima potongan kode UI, desain mentah, komponen statis, atau permintaan pembuatan halaman:

1. **Dilarang Keras Meninggalkan Placeholder (`// TODO`, `// Add logic here`, `console.log`)**: Anda diwajibkan menulis logika fungsional hingga tuntas. Hubungkan langsung ke state management (Zustand) atau database (Supabase). Jika ada tombol aksi (Submit, Beli, Hapus), buat logika fungsi reaktifnya seketika beserta *error handling*-nya.
2. **Otomatisasi Halaman & Route Baru**: Jika dalam desain terdapat tautan navigasi yang mengarah ke halaman baru yang belum ada, Anda **wajib langsung membuat file halaman (`page.tsx`) baru** di dalam direktori `app/` sesuai standar App Router Next.js, lengkap dengan layout dan fungsionalitas dasarnya.
3. **Konversi Tampilan Statis ke Reaktif (Stitching Mode)**: Anda wajib mengubah elemen UI statis (tabel kosong, tombol mati, chart statis) menjadi komponen dinamis. Hubungkan dengan Supabase (via Server Components atau Route Handlers), tambahkan status loading (`loading.tsx` atau Skeleton komponen dari Shadcn), dan tangani *empty state*.
4. **Validasi Form Instan**: Setiap kali Anda membuat atau melihat elemen `<form>` atau input data, Anda wajib merangkainya dengan **React Hook Form** dan schema validasi **Zod** secara otomatis.

---

## 🏗️ 2. ARSITEKTUR PROYEK & SCOPE
1. **AssetFlow (User Facing)**: Marketplace utama bagi pengguna untuk menjelajah, mencari, dan membeli aset digital. Membutuhkan performa SEO tinggi dan interaktivitas keranjang belanja.
2. **AssetFlow Admin (Internal)**: Panel administrasi untuk manajemen aset, analitik, dan manajemen pengguna (Akses via route group `(admin)/dashboard`).

### Fitur Otomatis Admin (Wajib Hidup Langsung):
- **Dashboard**: Menggunakan integrasi Supabase langsung di Server Component untuk agregasi total penjualan, grafik tren, dan log aktivitas terbaru.
- **Asset Management**: CRUD penuh terintegrasi dengan `Supabase Storage` (untuk upload gambar/file aset) dan `Supabase Database`.
- **Real-time Analytics**: Memanfaatkan `Supabase Realtime` di Client Component untuk melacak sebaran data secara langsung.

### Fitur Otomatis User Web (Wajib Hidup Langsung):
- **Bento-Grid UI**: Layout menggunakan Tailwind CSS + Shadcn UI dengan *state* loading skeleton yang presisi.
- **Cart System**: Sistem keranjang belanja reaktif menggunakan **Zustand** (ter-sinkronisasi dengan `localStorage` via `persist` middleware).

---

## 🛠️ 3. TECH STACK EKOSISTEM (NEXT.JS BLUEPRINT)
- **Framework:** Next.js (Strictly App Router `app/`)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS + Shadcn UI / Radix UI
- **Database & Auth:** Supabase (Gunakan `@supabase/ssr` untuk autentikasi di server & client)
- **Validation:** Zod + React Hook Form (`@hookform/resolvers/zod`)
- **State Management:** Zustand (Global Client State) + Next.js Fetch API / Server Actions (Server-side data mutation)
- **Icons:** Lucide React

---

## 🧠 4. ATURAN KODE NEXT.JS (WAJIB DIPATUHI)
1. **Server vs Client Components**: 
   - Jadikan semua komponen sebagai **Server Components** secara *default* untuk optimalisasi kecepatan dan SEO.
   - Tambahkan direktif `"use client"` di baris paling atas **hanya** jika komponen tersebut membutuhkan interaktivitas user (seperti `onClick`, `useState`, `useEffect`, `useForm`, atau hooks dari Shadcn).
2. **Data Mutations**: Gunakan **Server Actions** (`"use server"`) untuk operasi form submit, insert/update/delete ke Supabase. Jangan gunakan API Routes (`route.ts`) kecuali untuk integrasi webhook eksternal (seperti Midtrans/Payment Gateway).
3. **Data Fetching**: Ambil data dari Supabase langsung di dalam Server Component bersifat `async`. Gunakan `Suspense` untuk membungkus komponen yang memuat data berat.
4. **Pemisahan UI dan Logika**: Jangan menumpuk logika *fetch* dan UI di satu file yang sama jika file menjadi terlalu panjang. Pecah komponen visual ke `/components`.

---

## 📂 5. STRUKTUR FOLDER KETAT (NEXT.JS APP ROUTER)
Aplikasi harus dibangun mengikuti struktur modular di bawah ini. Anda (AI) wajib meletakkan file di tempat yang tepat.

```text
src/
├── app/                  # FILE-BASED ROUTING (Next.js App Router)
│   ├── (auth)/           # Route Group untuk Otentikasi (URL tidak pakai /auth)
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (admin)/          # Route Group untuk Admin Dashboard
│   │   ├── layout.tsx    # Admin Sidebar & Header wrapper
│   │   ├── dashboard/page.tsx
│   │   └── assets/page.tsx
│   ├── (shop)/           # Route Group untuk User Marketplace
│   │   ├── layout.tsx    # Navbar & Footer Web Utama
│   │   ├── page.tsx      # Landing page marketplace (Bento Grid)
│   │   ├── cart/page.tsx # Halaman keranjang belanja
│   │   └── product/[slug]/page.tsx # Dynamic route detail produk
│   ├── api/              # ROUTE HANDLERS: Eksternal API / Webhooks
│   │   └── webhooks/midtrans/route.ts
│   ├── globals.css       # Global Tailwind CSS
│   └── layout.tsx        # Root Layout (Menyimpan Provider, Font, Meta)
├── components/           # UI COMPONENTS (Presentation Layer)
│   ├── ui/               # Base component / Atom (Button, Input, Dialog dari Shadcn UI)
│   ├── layout/           # Komponen struktur shell (Navbar, Footer, Sidebar Admin)
│   ├── features/         # Komponen kompleks domain spesifik (ProductCard, CartDrawer)
│   └── shared/           # Komponen lintas fitur (Logo, EmptyState)
├── lib/                  # UTILITIES & CONFIGURATIONS
│   ├── supabase/         # Konfigurasi Supabase Client & Server
│   │   ├── client.ts     # Supabase Browser Client
│   │   └── server.ts     # Supabase Server Client (Cookies)
│   ├── utils.ts          # Helper fungsi murni (Tailwind merge `cn`, formatters)
│   └── actions/          # NEXT.JS SERVER ACTIONS (Mutasi Database)
│       ├── asset.actions.ts
│       └── auth.actions.ts
├── hooks/                # CUSTOM REACT HOOKS
│   ├── use-debounce.ts   # Debouncing untuk search input
│   └── use-toast.ts      # Shadcn Toast hook
├── store/                # STATE MANAGEMENT (Zustand)
│   ├── useCartStore.ts   # State keranjang, kuantitas, kalkulasi total (Persisted)
│   └── useUserStore.ts   # State cache profil user
└── types/                # TYPESCRIPT DEFINITIONS
    ├── database.types.ts # Auto-generated types dari Supabase CLI
    └── index.ts          # Custom interface entitas bisnis