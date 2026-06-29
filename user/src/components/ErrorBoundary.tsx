"use client";
import React, { Component, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  sectionName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(`[ErrorBoundary] ${this.props.sectionName || "Unknown"}:`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="flex items-center justify-center min-h-[300px] w-full">
          <div className="glass-panel p-12 rounded-2xl text-center max-w-md mx-auto">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-red-500/30 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-red-400">
                <path d="M12 9v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-red-400/70 uppercase mb-3">
              System Error
            </div>
            <h3 className="font-serif text-2xl text-[#f5efe6] mb-4">
              {this.props.sectionName || "Section"} Unavailable
            </h3>
            <p className="text-sm text-[#f5efe6]/50 mb-6">
              {this.state.error?.message || "An unexpected error occurred while loading this section."}
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-6 py-2 border border-[#c5a880]/30 rounded-sm font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880] hover:bg-[#c5a880] hover:text-black transition-all duration-300"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
