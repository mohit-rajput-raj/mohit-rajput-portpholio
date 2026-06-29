"use client";
import React, { useState } from "react";
import { useCertificates } from "@/hooks/usePortfolioData";
import { ErrorState } from "@/components/ErrorState";
import { SectionLoader } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { ExternalLink, X } from "lucide-react";

function CertificatesInner() {
  const { data: certs, isLoading, isError, error } = useCertificates();
  const [selected, setSelected] = useState<string | null>(null);

  if (isError) return <ErrorState title="Error" message="Failed to load certificates" onRetry={() => window.location.reload()} />;

  const selectedCert = certs?.find((c) => c._id === selected);

  return (
    <div className="relative min-h-screen w-full bg-[#0a0908] border-t border-[#c5a880]/10 py-24 md:py-32 px-8 md:px-24 overflow-hidden">
      <div className="absolute top-10 right-10 font-serif text-[15vw] opacity-[0.02] leading-none pointer-events-none select-none">CERT</div>

      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="font-mono text-[10px] tracking-[0.3em] text-[#c5a880] uppercase mb-4">Verified Credentials</div>
          <h2 className="font-serif text-5xl md:text-7xl">Certificates</h2>
        </div>

        {isLoading ? (
          <SectionLoader />
        ) : !certs?.length ? (
          <EmptyState title="No Certificates Yet" description="Certificates will be displayed here once added." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certs.map((cert, i) => (
              <div
                key={cert._id}
                onClick={() => setSelected(cert._id)}
                className="glass-panel rounded-2xl overflow-hidden cursor-pointer group hover:border-[#c5a880]/40 transition-all duration-500 animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {cert.image ? (
                  <div className="w-full h-48 overflow-hidden">
                    <img src={cert.image} alt={cert.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                ) : (
                  <div className="w-full h-48 bg-gradient-to-br from-[#1a1816] to-[#0d0c0c] flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-[#c5a880]/20 flex items-center justify-center">
                      <span className="font-serif text-2xl text-[#c5a880]/40">{cert.title.charAt(0)}</span>
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <div className="font-mono text-[9px] tracking-[0.2em] text-[#c5a880]/60 uppercase mb-2">{cert.issuer}</div>
                  <h3 className="font-serif text-xl mb-2 group-hover:text-[#c5a880] transition-colors">{cert.title}</h3>
                  {cert.issueDate && (
                    <div className="text-xs opacity-40">
                      {new Date(cert.issueDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex items-center justify-center p-8 animate-fade-in" onClick={() => setSelected(null)}>
          <div className="glass-panel max-w-lg w-full rounded-2xl p-10 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute top-6 right-6 w-10 h-10 rounded-full border border-[#c5a880]/30 flex items-center justify-center hover:bg-[#c5a880] hover:text-black transition-all">
              <X size={18} />
            </button>
            {selectedCert.image && <img src={selectedCert.image} alt={selectedCert.title} className="w-full h-56 object-cover rounded-xl mb-6" />}
            <div className="font-mono text-[9px] tracking-[0.2em] text-[#c5a880] uppercase mb-2">{selectedCert.issuer}</div>
            <h3 className="font-serif text-3xl mb-4">{selectedCert.title}</h3>
            {selectedCert.description && <p className="text-sm opacity-60 leading-relaxed mb-6">{selectedCert.description}</p>}
            {selectedCert.credentialId && <div className="text-xs opacity-40 font-mono mb-4">ID: {selectedCert.credentialId}</div>}
            {selectedCert.credentialUrl && (
              <a href={selectedCert.credentialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2 border border-[#c5a880]/30 rounded-sm font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880] hover:bg-[#c5a880] hover:text-black transition-all">
                Verify <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CertificatesSection() {
  return <CertificatesInner />;
}
