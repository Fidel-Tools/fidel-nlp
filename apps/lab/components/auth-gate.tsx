"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, Key, ShieldAlert, Eye, EyeOff, ArrowLeft } from "lucide-react";

export function AuthGateProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null);
  const [inputPasskey, setInputPasskey] = useState("");
  const [inputPassphrase, setInputPassphrase] = useState("");
  const [showPasskey, setShowPasskey] = useState(false);
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const originalFetch = window.fetch;
    window.fetch = async (input, init) => {
      const pk = sessionStorage.getItem("fidel-passkey") || "";
      const pp = sessionStorage.getItem("fidel-passphrase") || "";

      let targetUrl = "";
      if (typeof input === "string") {
        targetUrl = input;
      } else if (input instanceof URL) {
        targetUrl = input.pathname;
      } else if (input instanceof Request) {
        targetUrl = input.url;
      }

      if (pk && pp && (targetUrl.startsWith("/api/") || targetUrl.includes("/api/"))) {
        const newInit = { ...init };
        const headersObj = new Headers(newInit.headers || {});
        headersObj.set("x-passkey", pk);
        headersObj.set("x-passphrase", pp);
        newInit.headers = headersObj;
        return originalFetch(input, newInit);
      }

      return originalFetch(input, init);
    };

    const savedPk = sessionStorage.getItem("fidel-passkey");
    const savedPp = sessionStorage.getItem("fidel-passphrase");

    setIsUnlocked(Boolean(savedPk && savedPp));
  }, []);

  const handleUnlockSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputPasskey || !inputPassphrase) {
      setErrorMsg("Both Passkey and Passphrase are required.");
      return;
    }

    setIsVerifying(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          passkey: inputPasskey,
          passphrase: inputPassphrase,
        }),
      });

      if (res.ok) {
        sessionStorage.setItem("fidel-passkey", inputPasskey);
        sessionStorage.setItem("fidel-passphrase", inputPassphrase);
        setIsUnlocked(true);
      } else {
        const json = await res.json().catch(() => ({}));
        setErrorMsg(json.message || json.error || "Invalid passkey or passphrase. Access denied.");
      }
    } catch {
      setErrorMsg("Failed to verify access. Ensure the API server is listening.");
    } finally {
      setIsVerifying(false);
    }
  };

  // Landing page is always public before entering the gated console
  if (pathname === "/") {
    return <>{children}</>;
  }

  if (isUnlocked === null) {
    return null;
  }

  if (!isUnlocked) {
    return (
      <div className="fixed inset-0 z-[150000] bg-[#fafaf9] dark:bg-[#080809] flex items-center justify-center font-sans overflow-y-auto px-4 py-8 transition-colors duration-200">
        <div className="w-full max-w-md rounded-lg border border-[var(--hairline)] bg-white dark:bg-[#0d0d0f] p-7 sm:p-8">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors duration-150 mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Lab</span>
            </Link>

            <div className="flex items-baseline gap-2.5 mb-2">
              <span className="font-loga text-2xl font-light text-[var(--fg)]">ፊደል</span>
              <span className="text-xs text-[var(--fg-secondary)]">fidel lab</span>
            </div>

            <h1 className="text-lg font-semibold text-[var(--fg)]">Developer Console Access</h1>
            <p className="text-sm text-[var(--fg-secondary)] mt-1 leading-relaxed">
              Enter your API key and developer passphrase to unlock the sandbox.
            </p>
          </div>

          <form onSubmit={handleUnlockSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--fg)] flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-[var(--fg-secondary)]" />
                <span>Passkey or API Key</span>
              </label>
              <div className="relative">
                <input
                  type={showPasskey ? "text" : "password"}
                  value={inputPasskey}
                  onChange={(e) => setInputPasskey(e.target.value)}
                  placeholder="fidel_dev_key_... or ft_..."
                  className="w-full bg-[#fafaf9] dark:bg-[#080809] border border-[var(--hairline)] rounded-md py-2.5 pl-3 pr-10 text-xs font-mono text-[var(--fg)] placeholder:text-[var(--fg-tertiary)] focus:outline-none focus:border-blue-600 transition-colors duration-150"
                />
                <button
                  type="button"
                  onClick={() => setShowPasskey(!showPasskey)}
                  aria-label={showPasskey ? "Hide passkey" : "Show passkey"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors cursor-pointer"
                >
                  {showPasskey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--fg)] flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[var(--fg-secondary)]" />
                <span>Passphrase</span>
              </label>
              <div className="relative">
                <input
                  type={showPassphrase ? "text" : "password"}
                  value={inputPassphrase}
                  onChange={(e) => setInputPassphrase(e.target.value)}
                  placeholder="Enter developer passphrase"
                  className="w-full bg-[#fafaf9] dark:bg-[#080809] border border-[var(--hairline)] rounded-md py-2.5 pl-3 pr-10 text-xs font-mono text-[var(--fg)] placeholder:text-[var(--fg-tertiary)] focus:outline-none focus:border-blue-600 transition-colors duration-150"
                />
                <button
                  type="button"
                  onClick={() => setShowPassphrase(!showPassphrase)}
                  aria-label={showPassphrase ? "Hide passphrase" : "Show passphrase"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors cursor-pointer"
                >
                  {showPassphrase ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-md p-3 text-xs text-red-700 dark:text-red-400 leading-relaxed">
                <ShieldAlert className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full min-h-10 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-md py-2.5 text-sm font-medium transition-all duration-150 ease-out active:scale-[0.97] cursor-pointer flex items-center justify-center"
            >
              {isVerifying ? "Verifying..." : "Unlock Console"}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-[var(--hairline)] text-center">
            <a
              href="/login"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors underline underline-offset-4"
            >
              Get API key from Fidel NLP Console
            </a>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
