"use client";
import React from "react";

export function SectionLoader() {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full">
      <div className="text-center animate-fade-in">
        {/* Animated rings */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border border-[#c5a880]/20 animate-[spin_3s_linear_infinite]" />
          <div className="absolute inset-2 rounded-full border border-[#c5a880]/30 animate-[spin_2s_linear_infinite_reverse]" />
          <div className="absolute inset-4 rounded-full border border-[#c5a880]/40 animate-[spin_1.5s_linear_infinite]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-[#c5a880] animate-pulse" />
          </div>
        </div>
        <div className="font-mono text-[10px] tracking-[0.4em] text-[#c5a880]/60 uppercase animate-pulse">
          Loading Data
        </div>
      </div>
    </div>
  );
}

export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div className={`glass-panel rounded-xl overflow-hidden animate-pulse ${className}`}>
      <div className="h-48 bg-gradient-to-br from-[#1a1816] to-[#0d0c0c]" />
      <div className="p-6 space-y-3">
        <div className="h-4 bg-[#c5a880]/10 rounded w-3/4" />
        <div className="h-3 bg-[#c5a880]/5 rounded w-full" />
        <div className="h-3 bg-[#c5a880]/5 rounded w-2/3" />
      </div>
    </div>
  );
}

export function SkeletonLine({ width = "w-full" }: { width?: string }) {
  return (
    <div className={`h-4 bg-[#c5a880]/10 rounded animate-pulse ${width}`} />
  );
}
