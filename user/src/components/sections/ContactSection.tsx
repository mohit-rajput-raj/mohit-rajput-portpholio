"use client";
import React, { useEffect, useRef, useState } from "react";
import { useSocialLinks } from "@/hooks/usePortfolioData";
import { sendMessage } from "@/lib/api";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

function ContactInner({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const { data: socialLinks } = useSocialLinks();

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.max(0, Math.min(1, (vh - rect.top) / vh));
    setProgress(p);
  }, [scrollY]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    try {
      await sendMessage(form);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err.message || "Failed to send message. Please try again.");
    }
  };

  const unfoldRotation = (1 - progress) * -60;
  const unfoldOpacity = progress;

  return (
    <div ref={ref} className="relative min-h-screen w-full bg-[#050505] perspective-container overflow-hidden">
      <div
        className="w-full min-h-screen flex flex-col items-center justify-center px-8 py-24 transform-3d origin-bottom"
        style={{ transform: `rotateX(${unfoldRotation}deg)`, opacity: unfoldOpacity }}
      >
        <div className="max-w-4xl w-full relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-serif text-6xl md:text-8xl mb-4 leading-tight">
              Initiate a<br />New Protocol.
            </h2>
            <p className="font-sans text-sm md:text-lg opacity-70 max-w-md mx-auto">
              Currently accepting commissions. Send a message through the secure channel below.
            </p>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="glass-panel p-10 md:p-14 rounded-2xl max-w-2xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="font-mono text-[9px] tracking-[0.2em] text-[#c5a880]/70 uppercase mb-2 block">Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-[#c5a880]/20 py-3 text-sm outline-none focus:border-[#c5a880] transition-colors placeholder:opacity-30"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="font-mono text-[9px] tracking-[0.2em] text-[#c5a880]/70 uppercase mb-2 block">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-[#c5a880]/20 py-3 text-sm outline-none focus:border-[#c5a880] transition-colors placeholder:opacity-30"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="font-mono text-[9px] tracking-[0.2em] text-[#c5a880]/70 uppercase mb-2 block">Subject</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full bg-transparent border-b border-[#c5a880]/20 py-3 text-sm outline-none focus:border-[#c5a880] transition-colors placeholder:opacity-30"
                placeholder="Project inquiry"
              />
            </div>

            <div className="mb-8">
              <label className="font-mono text-[9px] tracking-[0.2em] text-[#c5a880]/70 uppercase mb-2 block">Message *</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full bg-transparent border-b border-[#c5a880]/20 py-3 text-sm outline-none focus:border-[#c5a880] transition-colors placeholder:opacity-30 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {status === "error" && (
              <div className="flex items-center gap-2 text-red-400 text-sm mb-4 animate-fade-in">
                <AlertCircle size={16} /> {errorMsg}
              </div>
            )}

            {status === "success" && (
              <div className="flex items-center gap-2 text-green-400 text-sm mb-4 animate-fade-in">
                <CheckCircle size={16} /> Message sent successfully!
              </div>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-[#c5a880] text-black py-4 rounded-sm font-mono text-[10px] tracking-[0.3em] uppercase hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {status === "sending" ? (
                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <><Send size={14} /> Transmit</>
              )}
            </button>
          </form>
        </div>

        {/* Footer with social links */}
        <div className="w-full max-w-4xl flex flex-col md:flex-row justify-between items-center px-12 font-mono text-[10px] tracking-[0.2em] uppercase opacity-40 gap-4">
          <div className="flex gap-8">
            {socialLinks?.filter((l) => l.isActive).map((link) => (
              <a key={link._id} href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#c5a880] transition-colors">
                {link.platform}
              </a>
            ))}
          </div>
          <div>&copy; {new Date().getFullYear()} // ALL RIGHTS RESERVED</div>
        </div>
      </div>
    </div>
  );
}

export default function ContactSection({ scrollY }: { scrollY: number }) {
  return (
    <ErrorBoundary sectionName="Contact">
      <ContactInner scrollY={scrollY} />
    </ErrorBoundary>
  );
}
