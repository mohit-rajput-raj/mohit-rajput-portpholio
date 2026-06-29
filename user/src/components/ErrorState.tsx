"use client";
import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({ title, message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex items-center justify-center min-h-[250px] w-full">
      <div className="text-center max-w-md mx-auto px-8 animate-fade-in">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full border border-red-500/20 flex items-center justify-center bg-red-500/5">
          <AlertCircle size={28} className="text-red-400/60" />
        </div>
        <div className="font-mono text-[10px] tracking-[0.3em] text-red-400/50 uppercase mb-3">
          Connection Error
        </div>
        <h3 className="font-serif text-xl text-[#f5efe6]/80 mb-3">{title}</h3>
        {message && (
          <p className="text-sm text-[#f5efe6]/40 leading-relaxed mb-6">{message}</p>
        )}
        {onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#c5a880]/30 rounded-sm font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880] hover:bg-[#c5a880] hover:text-black transition-all duration-300"
          >
            <RefreshCw size={12} /> Retry
          </button>
        )}
      </div>
    </div>
  );
}
