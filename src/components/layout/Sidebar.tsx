"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    {
      name: "Control Center",
      href: "/dashboard",
      icon: "dashboard",
    },
    {
      name: "Flow Canvas",
      href: "/canvas",
      icon: "account_tree",
    },
    {
      name: "API Keys",
      href: "/dashboard#api-keys",
      icon: "vpn_key",
    },
    {
      name: "Execution Logs",
      href: "/logs",
      icon: "terminal",
    },
    {
      name: "Billing & Credits",
      href: "/billing",
      icon: "payments",
    },
  ];

  const isActive = (href: string) => {
    if (href === "/dashboard#api-keys") return false; // Handled specially or let it fallback
    return pathname === href;
  };

  const SidebarContent = () => (
    <>
      {/* Brand Header */}
      <div className="mb-lg px-sm pt-sm">
        <Link href="/" className="font-headline-md text-headline-md text-primary flex items-center gap-sm hover:opacity-90 transition-opacity">
          <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            hub
          </span>
          FlowAPI Pro
        </Link>
        <div className="text-on-surface-variant font-label-caps text-label-caps mt-xs pl-8">Developer Workspace</div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto space-y-unit">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-md px-md py-sm rounded-lg transition-all ${
                active
                  ? "bg-secondary-container text-on-secondary-container font-bold shadow-[0_0_15px_rgba(124,58,237,0.2)] translate-x-1"
                  : "text-on-surface-variant hover:bg-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: active ? "'FILL' 1" : undefined }}>
                {item.icon}
              </span>
              <span className="font-label-caps text-label-caps">{item.name}</span>
            </Link>
          );
        })}
        <Link
          href="#"
          className="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-variant hover:text-on-surface rounded-lg transition-all"
        >
          <span className="material-symbols-outlined">description</span>
          <span className="font-label-caps text-label-caps">Documentation</span>
        </Link>
      </div>

      {/* Quota Progress & Footer */}
      <div className="mt-auto pt-lg border-t border-outline-variant/50 space-y-unit">
        <div className="p-md bg-surface-container rounded-lg mb-sm border border-outline-variant/30">
          <p className="font-label-caps text-label-caps text-on-surface-variant mb-2">Usage: 68%</p>
          <div className="w-full bg-background rounded-full h-1.5 mb-3">
            <div
              className="bg-primary h-1.5 rounded-full shadow-[0_0_8px_rgba(124,58,237,0.5)]"
              style={{ width: "68%" }}
            ></div>
          </div>
          <Link
            href="/billing"
            className="block w-full py-2 bg-background border border-outline-variant hover:border-primary text-primary font-label-caps text-label-caps rounded transition-colors text-center"
          >
            Upgrade Plan
          </Link>
        </div>

        <div className="flex items-center justify-between px-xs py-sm">
          <Link href="#" className="flex items-center gap-sm text-on-surface-variant hover:text-on-surface transition-all">
            <span className="material-symbols-outlined text-[20px]">settings</span>
            <span className="font-label-caps text-label-caps text-xs">Settings</span>
          </Link>
          <Link href="#" className="flex items-center gap-sm text-on-surface-variant hover:text-on-surface transition-all">
            <span className="material-symbols-outlined text-[20px]">help</span>
            <span className="font-label-caps text-label-caps text-xs">Support</span>
          </Link>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-gutter h-16 border-b border-outline-variant bg-background/80 backdrop-blur-md sticky top-0 z-40 w-full">
        <Link href="/" className="font-headline-md text-headline-md text-primary flex items-center gap-xs">
          <span className="material-symbols-outlined text-[24px]">hub</span>
          <span className="text-[18px] font-bold">FlowAPI Pro</span>
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-on-surface p-2 hover:bg-surface-variant rounded transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          <span className="material-symbols-outlined">{isOpen ? "close" : "menu"}</span>
        </button>
      </header>

      {/* Mobile Sidebar Slide-out Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-surface-container-low border-r border-outline-variant p-md flex flex-col gap-sm z-50 transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar (Permanent) */}
      <aside className="hidden md:flex flex-col w-64 h-screen bg-surface-container-low border-r border-outline-variant p-md gap-sm fixed left-0 top-0 z-40">
        <SidebarContent />
      </aside>
    </>
  );
}
