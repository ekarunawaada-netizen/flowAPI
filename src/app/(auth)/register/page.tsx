"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API request
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 800);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-container/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <main className="flex-1 flex items-center justify-center p-margin-mobile md:p-margin-desktop z-10 w-full">
        <div className="w-full max-w-[440px]">
          {/* Header / Logo Area */}
          <div className="text-center mb-xl">
            <Link href="/" className="inline-flex items-center gap-2 mb-md hover:opacity-90 transition-opacity">
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                account_tree
              </span>
              <span className="font-headline-md text-headline-md font-bold tracking-tight">FlowAPI</span>
            </Link>
            <h1 className="font-headline-md text-headline-md text-on-surface mb-xs">Create your account</h1>
            <p className="text-on-surface-variant">Start building automated API flows in minutes</p>
          </div>

          {/* Registration Card */}
          <div className="bg-surface-container border border-outline-variant rounded-xl p-lg shadow-2xl relative overflow-hidden">
            {/* Subtle top glow */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-50"></div>
            
            {/* Free Credits Badge */}
            <div className="flex justify-center mb-lg">
              <div className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-primary-container/10 border border-primary-container/20">
                <span className="material-symbols-outlined text-primary-container" style={{ fontSize: "14px" }}>bolt</span>
                <span className="font-code-sm text-code-sm text-primary-container">Start with 200 free credits</span>
              </div>
            </div>

            <form className="space-y-md" onSubmit={handleSubmit}>
              {/* Full Name Input */}
              <div className="glow-active transition-all duration-300 rounded-lg">
                <label className="block font-label-caps text-label-caps text-on-surface-variant mb-xs" htmlFor="fullName">Full Name</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">person</span>
                  <input 
                    className="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-3 py-2 text-on-surface focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" 
                    id="fullName" 
                    type="text"
                    placeholder="Jane Doe" 
                    required 
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </div>

              {/* Email Input */}
              <div className="glow-active transition-all duration-300 rounded-lg">
                <label className="block font-label-caps text-label-caps text-on-surface-variant mb-xs" htmlFor="email">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">mail</span>
                  <input 
                    className="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-3 py-2 text-on-surface focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" 
                    id="email" 
                    type="email"
                    placeholder="jane@example.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="glow-active transition-all duration-300 rounded-lg">
                <label className="block font-label-caps text-label-caps text-on-surface-variant mb-xs" htmlFor="password">Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">lock</span>
                  <input 
                    className="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-10 py-2 text-on-surface focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" 
                    id="password" 
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-on-surface-variant hover:text-on-surface"
                  >
                    <span className="material-symbols-outlined text-lg">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Primary CTA */}
              <button 
                className="w-full bg-primary-container hover:bg-inverse-primary text-white font-label-caps text-label-caps py-3 rounded-lg transition-colors flex items-center justify-center gap-sm mt-lg cursor-pointer disabled:opacity-50" 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
                {!isLoading && (
                  <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
                )}
              </button>
            </form>

            <div className="mt-lg relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-surface text-on-surface-variant font-code-sm text-code-sm">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="mt-lg">
              <button 
                type="button"
                onClick={handleSubmit}
                className="w-full bg-transparent border border-[#27272a] hover:border-outline text-on-surface font-label-caps text-label-caps py-3 rounded-lg transition-colors flex items-center justify-center gap-sm cursor-pointer"
              >
                <svg aria-hidden="true" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.447-1.27.098-2.646 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.376.202 2.394.1 2.646.64.699 1.026 1.591 1.026 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z"></path>
                </svg>
                Sign up with GitHub
              </button>
            </div>

            <div className="mt-xl text-center">
              <p className="font-code-sm text-code-sm text-on-surface-variant">
                Already have an account? 
                <Link className="text-primary hover:text-primary-container transition-colors ml-xs border-b border-primary/30 hover:border-primary" href="/login">Sign In</Link>
              </p>
            </div>
          </div>

          {/* Footer snippet */}
          <div className="mt-xl text-center">
            <p className="font-label-caps text-label-caps text-outline-variant">
              © 2024 FlowAPI Inc. Secure environment.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
