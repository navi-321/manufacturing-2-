'use client';
import React, { useEffect, useRef, useState } from 'react';

interface ProcessType {
  code: string;
  name: string;
  method: string;
  thickness: string;
  tolerance: string;
  hardness: string;
  applications: string[];
  notes: string;
  variants: string;
}

const processes: ProcessType[] = [
  {
    code: 'PVD',
    name: 'Physical Vapor Deposition',
    method: 'Vacuum Deposition',
    thickness: '0.5 – 5 μm',
    tolerance: '±0.1 μm',
    hardness: '800–3000 HV',
    applications: [
      'Decorative finishes on consumer products',
      'Wear-resistant tooling and cutting inserts',
      'Biocompatible medical device coatings',
      'Electrical contact and barrier layers',
    ],
    notes: 'Thin, dense coatings with exceptional adhesion. Ideal for precision components where dimensional accuracy must be maintained.',
    variants: 'TiN · TiAlN · DLC · CrN',
  },
  {
    code: 'CVD',
    name: 'Chemical Vapor Deposition',
    method: 'Gas-Phase Reaction',
    thickness: '1 – 20 μm',
    tolerance: '±0.2 μm',
    hardness: '2500–3500 HV',
    applications: [
      'Semiconductor manufacturing components',
      'High-temperature aerospace parts',
      'Chemical processing equipment',
      'Diamond-like carbon (DLC) coatings',
    ],
    notes: 'Superior conformal coverage on complex geometries. Excellent for internal surfaces and intricate features.',
    variants: 'SiC · SiO₂ · DLC · TiC',
  },
  {
    code: 'THERMAL',
    name: 'Thermal Spray Coating',
    method: 'Plasma / HVOF / Flame',
    thickness: '50 – 500 μm',
    tolerance: '±5 μm',
    hardness: '400–1200 HV',
    applications: [
      'Dimensional restoration of worn parts',
      'Extreme wear and erosion resistance',
      'Corrosion protection for large structures',
      'Thermal barrier coatings',
    ],
    notes: 'Thick coatings for heavy-duty applications. Used for rebuilding worn components to original specifications.',
    variants: 'WC-Co · CrC · Al₂O₃ · Metal Alloys',
  },
];

export default function ProcessCapabilities() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeProcess, setActiveProcess] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const p = processes[activeProcess];

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 lg:px-8 bg-surface-1 border-t border-b border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`mb-16 section-reveal ${visible ? 'reveal-visible' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-amber" />
            <span className="text-[11px] font-semibold uppercase tracking-label text-amber">
              Technical Capabilities
            </span>
          </div>
          <h2
            className="font-display font-bold text-pearl leading-tight"
            style={{ fontSize: 'clamp(1.875rem, 3.5vw, 3rem)' }}
          >
            Three core technologies.
            <br />
            <span className="text-pearl-dim font-normal">Precision for every application.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-[300px_1fr] gap-0 border border-white/8 rounded-lg overflow-hidden">
          {/* Left — Process selector */}
          <div className="bg-slate-dark border-r border-white/5">
            {processes.map((proc, i) => (
              <button
                key={proc.code}
                onClick={() => setActiveProcess(i)}
                className={`w-full text-left px-6 py-7 border-b border-white/5 transition-all duration-200 group ${
                  activeProcess === i
                    ? 'bg-surface-2 border-l-2 border-l-amber' :'hover:bg-white/[0.03]'
                }`}
              >
                <span
                  className={`block text-[11px] font-bold uppercase tracking-label mb-2 ${
                    activeProcess === i ? 'text-amber' : 'text-pearl-dim/50'
                  }`}
                >
                  {proc.code}
                </span>
                <span
                  className={`block text-[14px] font-medium leading-snug ${
                    activeProcess === i ? 'text-pearl' : 'text-pearl-dim'
                  }`}
                >
                  {proc.name}
                </span>
                <span className="block text-[12px] text-pearl-dim/50 mt-1.5">
                  {proc.method}
                </span>
              </button>
            ))}
          </div>

          {/* Right — Process detail */}
          <div className="bg-surface-2 p-8 md:p-12">
            {/* Spec grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-white/5 mb-10 rounded-lg overflow-hidden">
              {[
                { label: 'Thickness Range', value: p.thickness },
                { label: 'Dimensional Tolerance', value: p.tolerance },
                { label: 'Coating Hardness', value: p.hardness },
                { label: 'Common Variants', value: p.variants },
              ].map((spec, i) => (
                <div
                  key={i}
                  className={`p-5 ${i < 3 ? 'border-r border-white/5' : ''}`}
                >
                  <span className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/50 mb-2">
                    {spec.label}
                  </span>
                  <span className="block text-[15px] font-semibold font-display text-pearl">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Applications */}
            <div className="mb-8">
              <span className="block text-[11px] font-medium uppercase tracking-label text-pearl-dim/50 mb-4">
                Primary Applications
              </span>
              <div className="grid sm:grid-cols-2 gap-3">
                {p.applications.map((app, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <svg width="16" height="16" viewBox="0 0 22 22" fill="none" className="flex-shrink-0 mt-0.5">
                      <circle cx="11" cy="11" r="9.5" stroke="#d97706" strokeWidth="1.5" fill="none" />
                      <path d="M7 11.2L9.8 14L15 8.5" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                    <span className="text-[14px] text-pearl-dim font-light leading-snug">{app}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="p-5 bg-slate-dark/60 border border-white/5 rounded-lg">
              <span className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/50 mb-2">
                Technical Summary
              </span>
              <p className="text-[14px] text-pearl-dim font-light leading-relaxed">
                {p.notes}
              </p>
            </div>

            {/* Request CTA */}
            <div className="mt-8">
              <a
                href="#contact"
                className="btn-outline px-6 py-3 text-[13px] font-medium rounded-md inline-flex items-center gap-2"
              >
                Request {p.code} Technical Review
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}