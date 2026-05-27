"use client";
import React, { useState } from "react";

export default function CvGraphic() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative w-[420px] h-[380px] flex items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Main CV card */}
      <div
        className={`absolute inset-0 m-auto w-[320px] h-[340px] bg-white rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col gap-3 transition-all duration-500 ${
          hovered ? "shadow-smartcv-primary/20 shadow-2xl -translate-y-1" : ""
        }`}
      >
        {/* Header skeleton */}
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-full bg-smartcv-bg-light flex items-center justify-center text-smartcv-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="h-2.5 w-28 bg-smartcv-bg-light rounded-full" />
            <div className="h-2 w-20 bg-gray-100 rounded-full" />
          </div>
        </div>

        <div className="h-px bg-gray-100 w-full" />

        {/* Skeleton lines with staggered shimmer */}
        <div className="flex flex-col gap-2 mt-1">
          <div className="h-2 w-full bg-smartcv-bg-light rounded-full overflow-hidden relative">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>
          <div className="h-2 w-5/6 bg-gray-100 rounded-full overflow-hidden relative">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_0.3s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>
          <div className="h-2 w-4/6 bg-gray-100 rounded-full overflow-hidden relative">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_0.6s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>
        </div>

        {/* AI Enhanced badge */}
        <div className="flex justify-end mt-1">
          <span className="text-[10px] font-bold tracking-wide bg-smartcv-primary/15 text-smartcv-primary-dark px-2.5 py-1 rounded-md animate-pulse">
            AI ENHANCED
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <div className="h-2 w-full bg-smartcv-bg-light rounded-full overflow-hidden relative">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_0.9s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>
          <div className="h-2 w-3/4 bg-gray-100 rounded-full" />
        </div>

        <div className="h-px bg-gray-100 w-full mt-1" />

        <div className="flex flex-col gap-2">
          <div className="h-2 w-full bg-smartcv-bg-light rounded-full overflow-hidden relative">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_1.2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>
          <div className="h-2 w-5/6 bg-gray-100 rounded-full" />
          <div className="h-2 w-2/3 bg-gray-100 rounded-full" />
        </div>
      </div>

      {/* Floating: AI Summary chip — top right */}
      <div
        className={`absolute top-2 right-0 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 flex items-center gap-2.5 w-fit transition-all duration-500 ${
          hovered
            ? "translate-x-2 -translate-y-1 shadow-xl"
            : "animate-[float_3s_ease-in-out_infinite]"
        }`}
      >
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-smartcv-primary to-smartcv-secondary flex items-center justify-center shrink-0">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="white">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.93V17a1 1 0 0 1-2 0v-.07A8 8 0 0 1 4.07 9h.01a1 1 0 1 1 0 2A6 6 0 0 0 11 16.93zM18 12a6 6 0 0 0-5-5.92V6a1 1 0 0 1 2 0v.08A8 8 0 0 1 19.93 13H20a1 1 0 1 1 0 2h-.07A6 6 0 0 0 18 12z" />
          </svg>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-smartcv-accent-deep leading-none">
            AI Summary
          </p>
          <p className="text-[10px] text-gray-400 mt-0.5 leading-none">
            Optimized for tech roles
          </p>
        </div>
      </div>

      {/* Floating: ATS Score chip — bottom left */}
      <div
        className={`absolute bottom-4 -left-2 bg-white rounded-xl shadow-lg border border-gray-100 px-3 py-2 flex items-center gap-2.5 transition-all duration-500 ${
          hovered
            ? "-translate-x-2 translate-y-1 shadow-xl"
            : "animate-[float_3s_ease-in-out_1.5s_infinite]"
        }`}
      >
        <div className="w-8 h-8 rounded-full bg-smartcv-bg-light flex items-center justify-center shrink-0">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#41bebc"
            strokeWidth="2.2"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-smartcv-accent-deep leading-none">
            ATS Score
          </p>
          <p className="text-[10px] text-smartcv-primary font-bold mt-0.5 leading-none">
            94 / 100
          </p>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}
