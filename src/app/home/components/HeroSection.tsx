import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[720px] flex items-end overflow-hidden bg-slate-deep">
      {/* Background — precision coating facility */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80"
          alt="Advanced coating facility with precision equipment under controlled industrial lighting"
          fill
          priority
          className="object-cover object-center"
          style={{ filter: 'grayscale(60%) brightness(0.5) contrast(1.1)' } as React.CSSProperties}
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-10 hero-overlay" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(248,250,252,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,250,252,0.03) 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }}
      />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-16 md:pb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
        {/* Left — headline */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5 mb-8 px-3.5 py-2 border border-white/10 bg-white/[0.03] backdrop-blur-sm rounded-md">
            <span className="w-2 h-2 rounded-full bg-amber shadow-[0_0_10px_rgba(217,119,6,0.5)]" />
            <span className="text-[11px] font-semibold uppercase tracking-label text-pearl-dim">
              ISO 9001 Certified · IATF 16949 · ISO 13485
            </span>
          </div>
          <h1 className="font-display font-bold leading-[0.95] tracking-tight text-pearl" style={{ fontSize: 'clamp(2.75rem, 6vw, 5.5rem)' }}>
            Surface Engineering
            <br />
            Without Compromise.
            <br />
            <span className="text-pearl-dim font-normal">Precision in Every Layer.</span>
          </h1>
        </div>

        {/* Right — descriptor + CTA */}
        <div className="flex flex-col items-start md:items-end gap-5 md:max-w-sm">
          <p className="text-[15px] font-light text-pearl-dim leading-relaxed md:text-right">
            Advanced coating solutions for critical applications. From medical devices to automotive components, we deliver consistent, validated finishes that meet the most demanding specifications.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <a
              href="#capabilities"
              className="btn-primary px-7 py-3.5 text-[13px] font-medium rounded-md inline-flex items-center justify-center gap-2.5"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Capability Guide
            </a>
            <a
              href="#contact"
              className="btn-outline px-7 py-3.5 text-[13px] font-medium rounded-md inline-flex items-center justify-center"
            >
              Request Technical Review
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] font-medium uppercase tracking-label text-pearl-dim">Explore</span>
        <div className="w-px h-6 bg-gradient-to-b from-pearl-dim to-transparent" />
      </div>
    </section>
  );
}