"use client";

import { useState } from "react";

interface Package {
  id: string;
  name: string;
  tier: string;
  credits: number;
  price: string;
  priceRaw: number;
  features: string[];
  bestValue?: boolean;
}

const packages: Package[] = [
  {
    id: "pkg_hobbyist",
    tier: "Tier 1",
    name: "Hobbyist",
    credits: 5000,
    price: "Rp 35.000",
    priceRaw: 35000,
    features: [
      "Standard execution priority",
      "Basic endpoint access",
      "Community support access",
      "Standard rate limiting"
    ]
  },
  {
    id: "pkg_pro",
    tier: "Tier 2",
    name: "Pro Bot",
    credits: 50000,
    price: "Rp 99.000",
    priceRaw: 99000,
    features: [
      "High execution priority",
      "Premium endpoint access",
      "Dedicated Discord support channel",
      "Custom rate limits (up to 60 req/min)",
      "Advanced proxy routing customization"
    ],
    bestValue: true
  }
];

export default function BillingPage() {
  const [credits, setCredits] = useState(34205);
  const [quota, setQuota] = useState(50000);
  const [checkoutPkg, setCheckoutPkg] = useState<Package | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"qris" | "gopay" | "va">("qris");
  const [paymentStep, setPaymentStep] = useState<"select_method" | "qr_display" | "success">("select_method");
  const [isProcessing, setIsProcessing] = useState(false);

  const usagePercent = Math.min(100, Math.round((credits / quota) * 100));

  const handlePurchaseInit = (pkg: Package) => {
    setCheckoutPkg(pkg);
    setPaymentStep("select_method");
  };

  const handlePay = () => {
    setIsProcessing(true);
    // Simulate loading QR / redirecting
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentStep("qr_display");
    }, 1000);
  };

  const handleConfirmSuccess = () => {
    if (!checkoutPkg) return;
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      // Add credits and increase quota
      setCredits((prev) => prev + checkoutPkg.credits);
      if (checkoutPkg.id === "pkg_pro") {
        setQuota((prev) => prev + 50000);
      } else {
        setQuota((prev) => prev + 5000);
      }
      setPaymentStep("success");
    }, 1200);
  };

  return (
    <main className="flex-1 max-w-6xl mx-auto p-margin-mobile md:p-margin-desktop relative z-10 space-y-xl bg-background select-text min-h-screen">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Page Header */}
      <header className="mb-xl relative z-10">
        <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface tracking-tight m-0">
          Billing & Credits
        </h2>
        <p className="font-body-base text-body-base text-on-surface-variant text-zinc-400 mt-sm max-w-2xl">
          Manage your compute credits, view transaction history, and top-up your balance for uninterrupted API execution.
        </p>
      </header>

      {/* Usage Progress Section */}
      <section className="bg-surface border border-outline-variant p-lg md:p-xl rounded-xl shadow-lg relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-sm mb-md">
          <div>
            <h3 className="font-headline-md text-[18px] font-semibold text-on-surface mb-xs">Current Usage</h3>
            <p className="font-code-sm text-code-sm text-on-surface-variant">Cycle resets in 12 days</p>
          </div>
          <div className="text-left md:text-right w-full md:w-auto">
            <span className="font-display-lg-mobile text-[32px] md:text-[40px] text-primary tracking-tight font-bold">
              {credits.toLocaleString()}
            </span>
            <span className="font-label-caps text-label-caps text-on-surface-variant ml-xs text-sm">
              / {quota.toLocaleString()} CR
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative w-full h-4 bg-surface-variant rounded-full overflow-hidden mt-md">
          <div 
            className="absolute top-0 left-0 h-full bg-primary-container rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(124,58,237,0.6)]" 
            style={{ width: `${usagePercent}%` }}
          ></div>
        </div>

        <div className="flex justify-between mt-sm font-code-sm text-code-sm text-on-surface-variant">
          <span>{usagePercent}% Utilized</span>
          {usagePercent >= 80 ? (
            <span className="text-error font-semibold animate-pulse">Critical: High Usage Warning Active</span>
          ) : usagePercent >= 60 ? (
            <span className="text-warning font-semibold">Warning: Quota Approaching Limit</span>
          ) : (
            <span className="text-emerald-400">Quota status: Optimal</span>
          )}
        </div>
      </section>

      {/* Top-Up Grid Section */}
      <section className="relative z-10">
        <div className="flex items-center gap-sm mb-lg">
          <span className="material-symbols-outlined text-primary">bolt</span>
          <h3 className="font-headline-md text-headline-md text-on-surface m-0 text-[18px] font-semibold">
            Top-Up Packages
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg lg:gap-xl">
          {packages.map((pkg) => (
            <div 
              key={pkg.id}
              onClick={() => handlePurchaseInit(pkg)}
              className={`border rounded-xl p-lg relative group transition-colors cursor-pointer flex flex-col justify-between hover:border-primary hover:shadow-[0_0_20px_rgba(124,58,237,0.05)] ${
                pkg.bestValue 
                  ? "bg-surface border-primary/40 shadow-[0_0_30px_rgba(124,58,237,0.02)]" 
                  : "bg-surface border-outline-variant"
              }`}
            >
              {pkg.bestValue && (
                <div className="absolute -top-3 right-lg bg-primary text-on-primary font-label-caps text-label-caps px-md py-xs rounded-full shadow-lg border border-primary-container text-[11px] font-semibold">
                  Best Value
                </div>
              )}
              
              <div>
                <h4 className={`font-label-caps text-label-caps text-[10px] tracking-wider mb-xs ${pkg.bestValue ? "text-primary" : "text-on-surface-variant"}`}>
                  {pkg.tier}
                </h4>
                <h5 className="font-headline-md text-headline-md text-on-surface mb-md group-hover:text-primary transition-colors text-[20px] font-semibold">
                  {pkg.name}
                </h5>
                <div className="flex items-baseline gap-sm mb-lg">
                  <span className="font-display-lg-mobile text-[36px] font-bold text-on-surface">
                    {pkg.credits.toLocaleString()}
                  </span>
                  <span className="font-code-sm text-code-sm text-on-surface-variant font-mono">Kredit</span>
                </div>
                <ul className="space-y-sm font-body-base text-body-base text-zinc-400 mb-xl text-[14px]">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-sm">
                      <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5">check</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-md border-t border-outline-variant/50 flex justify-between items-center mt-auto">
                <span className="font-headline-md text-[18px] font-bold text-on-surface">{pkg.price}</span>
                <button 
                  className={`px-md py-sm rounded-lg transition-colors font-label-caps text-label-caps text-xs cursor-pointer ${
                    pkg.bestValue
                      ? "bg-primary hover:bg-primary/95 text-white shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                      : "border border-outline-variant text-on-surface hover:bg-surface-variant"
                  }`}
                >
                  Purchase Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Payment Micro-copy */}
      <footer className="mt-xl pt-lg border-t border-outline-variant/50 text-center relative z-10">
        <div className="inline-flex items-center justify-center gap-sm bg-[#09090b] border border-outline-variant/50 rounded-full px-md py-xs">
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant">lock</span>
          <p className="font-code-sm text-code-sm text-on-surface-variant font-mono text-[12px]">
            Secure payments processed by <strong className="text-on-surface font-semibold">Midtrans</strong>. We accept QRIS, GoPay, and major Bank Transfers.
          </p>
        </div>
      </footer>

      {/* Midtrans Simulation Modal */}
      {checkoutPkg && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-outline-variant rounded-xl shadow-2xl max-w-md w-full flex flex-col overflow-hidden animate-scale-up">
            {/* Modal Header */}
            <div className="px-lg py-md border-b border-outline-variant bg-zinc-900/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">security</span>
                <h3 className="font-headline-md text-[16px] text-on-surface font-semibold">
                  Midtrans Secure Checkout
                </h3>
              </div>
              <button 
                onClick={() => setCheckoutPkg(null)}
                className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                disabled={isProcessing}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-lg space-y-lg select-none">
              <div className="bg-background border border-outline-variant rounded-lg p-md flex justify-between items-center">
                <div>
                  <p className="font-label-caps text-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider">Order Summary</p>
                  <h4 className="font-semibold text-on-surface">{checkoutPkg.name} ({checkoutPkg.credits.toLocaleString()} Credits)</h4>
                </div>
                <div className="text-right">
                  <span className="font-bold text-primary">{checkoutPkg.price}</span>
                </div>
              </div>

              {paymentStep === "select_method" && (
                <div className="space-y-md">
                  <p className="font-body-base text-sm text-zinc-400">Choose your payment method:</p>
                  
                  <div className="space-y-sm">
                    {/* QRIS */}
                    <label className="flex items-center justify-between p-md border border-outline-variant hover:border-primary rounded-lg cursor-pointer transition-colors bg-zinc-950/20">
                      <div className="flex items-center gap-sm">
                        <input 
                          type="radio" 
                          name="payment_method" 
                          checked={paymentMethod === "qris"}
                          onChange={() => setPaymentMethod("qris")}
                          className="text-primary focus:ring-primary"
                        />
                        <span className="font-semibold text-on-surface">QRIS / GoPay</span>
                      </div>
                      <span className="font-label-caps text-label-caps text-[10px] bg-emerald-900/20 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-900/30 font-semibold">
                        Instant
                      </span>
                    </label>

                    {/* Virtual Account */}
                    <label className="flex items-center justify-between p-md border border-outline-variant hover:border-primary rounded-lg cursor-pointer transition-colors bg-zinc-950/20">
                      <div className="flex items-center gap-sm">
                        <input 
                          type="radio" 
                          name="payment_method" 
                          checked={paymentMethod === "va"}
                          onChange={() => setPaymentMethod("va")}
                          className="text-primary focus:ring-primary"
                        />
                        <span className="font-semibold text-on-surface">Virtual Account (Bank Transfer)</span>
                      </div>
                      <span className="font-label-caps text-label-caps text-[10px] text-zinc-400 px-1.5 py-0.5 rounded border border-outline-variant">
                        5 Mins
                      </span>
                    </label>
                  </div>

                  <button
                    onClick={handlePay}
                    disabled={isProcessing}
                    className="w-full bg-primary-container hover:bg-primary text-white py-3 rounded-lg font-label-caps text-label-caps text-xs flex justify-center items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isProcessing ? "Processing..." : "Pay Now"}</span>
                  </button>
                </div>
              )}

              {paymentStep === "qr_display" && (
                <div className="flex flex-col items-center justify-center py-md text-center space-y-md">
                  <p className="font-body-base text-sm text-zinc-400">Scan this QR Code using GoPay, OVO, LinkAja or your bank app:</p>
                  
                  {/* Generated QR Code simulation */}
                  <div className="w-48 h-48 bg-white p-2 rounded-lg border border-outline-variant shadow-lg flex items-center justify-center relative">
                    {/* Simulated QR Code blocks */}
                    <div className="w-full h-full border-4 border-black relative flex items-center justify-center font-mono text-[10px] text-black">
                      <div className="grid grid-cols-5 gap-2 w-full h-full p-2">
                        {Array.from({ length: 25 }).map((_, i) => (
                          <div 
                            key={i} 
                            className={`rounded-sm ${(i % 3 === 0 || i % 7 === 0 || i === 0 || i === 4 || i === 20 || i === 24) ? "bg-black" : "bg-transparent"}`}
                          />
                        ))}
                      </div>
                      <span className="absolute bg-white px-2 py-1 text-[11px] font-bold tracking-tighter">FLOW-QRIS</span>
                    </div>
                  </div>

                  <button
                    onClick={handleConfirmSuccess}
                    disabled={isProcessing}
                    className="w-full bg-[#4ade80] hover:bg-[#22c55e] text-black py-3 rounded-lg font-label-caps text-label-caps text-xs flex justify-center items-center gap-2 cursor-pointer disabled:opacity-50 font-bold"
                  >
                    <span>{isProcessing ? "Verifying..." : "Simulate Payment Success"}</span>
                  </button>
                </div>
              )}

              {paymentStep === "success" && (
                <div className="flex flex-col items-center justify-center text-center py-lg space-y-md">
                  <div className="w-16 h-16 bg-emerald-950/40 border border-emerald-500/50 rounded-full flex items-center justify-center text-emerald-400">
                    <span className="material-symbols-outlined text-[36px]">check_circle</span>
                  </div>
                  <div className="space-y-sm">
                    <h4 className="font-headline-md text-on-surface text-[18px] font-semibold">Payment Successful!</h4>
                    <p className="text-sm text-zinc-400">
                      We have successfully added <strong>{checkoutPkg.credits.toLocaleString()} Credits</strong> to your quota.
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setCheckoutPkg(null)}
                    className="w-full bg-primary-container hover:bg-primary text-white py-3 rounded-lg font-label-caps text-label-caps text-xs cursor-pointer"
                  >
                    Close & Return
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
