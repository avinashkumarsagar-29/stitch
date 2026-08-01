"use client";

import { useEffect, useState } from "react";
import { showToast } from "./Toast";
import { getCurrentUser, authFetch } from "./profileStorage";
import { API_URL } from "@/app/config";

export default function ReferralNudgeBanner() {
  const [status, setStatus] = useState<{
    referralCode: string;
    completedOrders: number;
    wasReferred: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [isDismissed, setIsDismissed] = useState(true); // default true, set false only if visible

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || !user.id) return;
    const userId = user.id;

    // Check localStorage dismissal timestamp
    const dismissedAt = localStorage.getItem("stitch-referral-nudge-dismissed-at");
    if (dismissedAt) {
      const parsedTime = Number(dismissedAt);
      if (!isNaN(parsedTime)) {
        const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
        if (Date.now() - parsedTime < thirtyDaysMs) {
          // Less than 30 days, do not fetch or show
          return;
        }
      }
    }

    async function checkStatus() {
      try {
        const response = await authFetch(`${API_URL}/api/users/${userId}/referral-nudge-status`);
        if (!response.ok) return;

        const data = await response.json();
        if (data.completedOrders >= 1 && data.wasReferred === false) {
          setStatus(data);
          setIsDismissed(false);
        }
      } catch (err) {
        console.error("Failed to load referral nudge status:", err);
      }
    }

    checkStatus();
  }, []);

  if (isDismissed || !status) return null;

  const { referralCode } = status;

  const handleCopyCode = () => {
    if (!referralCode) return;
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    showToast("Referral code copied to clipboard!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const shareText = `Use my code ${referralCode} to get ₹50 off your first Stitch order!`;
    const shareUrl = typeof window !== "undefined" ? window.location.origin : "https://stitch.org.in";

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Join Stitch",
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        // User cancelling is normal, don't show error
        console.log("Share sheet closed / cancelled:", err);
      }
    } else {
      // Fallback
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setShareCopied(true);
        showToast("Referral message copied — paste it anywhere!", "success");
        setTimeout(() => setShareCopied(false), 2000);
      } catch (err) {
        console.error("Fallback clipboard copy failed:", err);
      }
    }
  };

  const handleDismiss = () => {
    localStorage.setItem("stitch-referral-nudge-dismissed-at", String(Date.now()));
    setIsDismissed(true);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-purple-100 bg-purple-50/20 p-5 md:p-6 shadow-sm animate-fade-in flex flex-col md:flex-row md:items-center justify-between gap-5">
      {/* Top color accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#c322f4] via-[#d779f4] to-[#d2a22e]" />

      {/* Close Button */}
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss referral nudge"
        className="absolute top-3.5 right-3.5 flex h-6 w-6 items-center justify-center rounded-full text-gray-400 hover:text-gray-900 hover:bg-purple-100/50 transition-all cursor-pointer"
      >
        ✕
      </button>

      {/* Info details */}
      <div className="space-y-2 pr-6">
        <h3 className="text-base font-extrabold text-gray-950 flex items-center gap-1.5 leading-tight">
          <span>You just finished your first order! 🎉</span>
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed max-w-[500px]">
          Share your code with friends — they get <span className="text-[#c322f4] font-semibold">₹50 off</span> their first order, and you get <span className="text-emerald-600 font-semibold">₹50 credit</span> when they book.
        </p>
      </div>

      {/* Actions and code copy pill */}
      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <div className="flex items-center gap-1 bg-white border border-purple-200 rounded-xl px-3.5 py-2 font-mono text-xs font-black text-purple-950 tracking-wider shadow-inner select-all">
          {referralCode}
          <button
            type="button"
            onClick={handleCopyCode}
            title="Copy referral code"
            className="ml-2 text-purple-500 hover:text-purple-700 transition-colors p-0.5 rounded cursor-pointer"
          >
            {copied ? (
              <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="h-10 px-4 rounded-xl bg-gradient-to-r from-[#d779f4] to-[#c322f4] text-xs font-bold text-white shadow-md shadow-[#c322f4]/10 hover:shadow-lg hover:shadow-[#c322f4]/25 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 cursor-pointer flex items-center gap-1.5"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 10.742l4.828-2.414m0 0a3 3 0 10-3.62-3.62L5.064 7.122a3 3 0 103.62 3.62zM16.5 19a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
          </svg>
          {shareCopied ? "Copied!" : "Share Link"}
        </button>
      </div>
    </div>
  );
}
