"use client";
import React from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title, description, icon }: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center min-h-[250px] w-full">
      <div className="text-center max-w-md mx-auto px-8 animate-fade-in">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full border border-[#c5a880]/20 flex items-center justify-center bg-[#c5a880]/5">
          {icon || (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#c5a880]/40">
              <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          )}
        </div>
        <div className="font-mono text-[10px] tracking-[0.3em] text-[#c5a880]/50 uppercase mb-3">
          No Data
        </div>
        <h3 className="font-serif text-xl text-[#f5efe6]/80 mb-3">{title}</h3>
        {description && (
          <p className="text-sm text-[#f5efe6]/40 leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  );
}
