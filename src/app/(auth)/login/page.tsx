"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";

export default function LoginPage() {
  const router = useRouter();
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
          {/* Logo Header */}
          <Link href="/" className="flex items-center justify-center gap-2 mb-xl hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              dataset
            </span>
            <span className="font-headline-md text-headline-md font-bold text-on-surface tracking-tight">FlowAPI</span>
          </Link>

          {/* Login Card */}
          <div className="bg-surface-container border border-outline-variant rounded-xl p-lg md:p-xl shadow-2xl relative">
            {/* Inner subtle top highlight */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-outline to-transparent opacity-20 rounded-t-xl"></div>
            
            <div className="text-center mb-xl">
              <h1 className="font-headline-md text-headline-md text-on-surface mb-sm">Welcome back</h1>
              <p className="font-body-base text-body-base text-on-surface-variant">Enter your credentials to access your workspace</p>
            </div>

            <div className="flex flex-col gap-lg">
              {/* Social Login */}
              <button 
                type="button" 
                onClick={handleSubmit} 
                className="w-full flex items-center justify-center gap-sm py-3 px-4 rounded-lg border border-outline-variant bg-background hover:bg-surface-variant transition-colors group cursor-pointer"
              >
                <svg aria-hidden="true" className="w-5 h-5 fill-on-surface group-hover:fill-primary transition-colors" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"></path>
                </svg>
                <span className="font-body-base text-body-base font-semibold text-on-surface">Continue with GitHub</span>
              </button>

              {/* Divider */}
              <div className="relative flex items-center">
                <div className="flex-grow border-t border-outline-variant"></div>
                <span className="flex-shrink-0 mx-4 font-label-caps text-label-caps text-outline bg-surface-container px-2">OR</span>
                <div className="flex-grow border-t border-outline-variant"></div>
              </div>

              {/* Form */}
              <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="email">Email</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors text-lg">mail</span>
                    </div>
                    <input 
                      className="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-4 py-3 font-body-base text-body-base text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" 
                      id="email" 
                      type="email"
                      placeholder="name@company.com" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-xs">
                  <div className="flex justify-between items-center">
                    <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="password">Password</label>
                    <Link href="#" className="font-label-caps text-label-caps text-primary hover:text-surface-tint transition-colors">Forgot password?</Link>
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors text-lg">lock</span>
                    </div>
                    <input 
                      className="w-full bg-background border border-outline-variant rounded-lg pl-10 pr-10 py-3 font-body-base text-body-base text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all" 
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

                <button 
                  className="w-full bg-primary-container hover:bg-inverse-primary text-on-primary-container font-body-base text-body-base font-semibold py-3 px-4 rounded-lg transition-all duration-200 mt-sm flex items-center justify-center gap-2 group shadow-[0_0_15px_rgba(124,58,237,0)] hover:shadow-[0_0_15px_rgba(124,58,237,0.4)] cursor-pointer disabled:opacity-50" 
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing In..." : "Sign In"}
                  {!isLoading && (
                    <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-xl text-center">
            <p className="font-body-base text-body-base text-on-surface-variant">
              {"Don't have an account? "}
              <Link className="text-primary hover:text-surface-tint font-semibold transition-colors" href="/register">Sign up</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
