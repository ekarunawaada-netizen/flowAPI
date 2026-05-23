"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex justify-between items-center w-full px-margin-desktop h-16 z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant sticky top-0">
      <Link href="/" className="font-headline-md text-headline-md font-bold text-on-surface flex items-center gap-2 hover:opacity-90 transition-opacity">
        <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
          dataset
        </span>
        FlowAPI
      </Link>
      
      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-lg">
        <Link href="#features" className="text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps">
          Features
        </Link>
        <Link href="#playground" className="text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps">
          Playground
        </Link>
        <Link href="/dashboard" className="text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps">
          Workspace
        </Link>
        <Link href="/billing" className="text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps">
          Pricing
        </Link>
      </nav>

      <div className="flex items-center gap-md">
        <Link href="/login" className="hidden md:block text-on-surface-variant hover:text-primary transition-all duration-200 font-label-caps text-label-caps">
          Sign In
        </Link>
        <Link href="/register" className="bg-primary-container text-on-primary-container font-label-caps text-label-caps px-md py-sm rounded-lg hover:brightness-110 transition-all shadow-[0_0_15px_rgba(124,58,237,0.2)]">
          Get Started
        </Link>
      </div>
    </header>
  );
}
