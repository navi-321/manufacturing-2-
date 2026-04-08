'use client';
import React, { useEffect, useRef, useState } from 'react';

interface Stat {
  value: string;
  label: string;
  sub: string;
}

const stats: Stat[] = [
  { value: '100%', label: 'On-Time Delivery Rate', sub: 'Average over last 24 months' },
  { value: '48hr', label: 'Technical Response Time', sub: 'Initial engineering feedback' },
  { value: '<0.5%', label: 'Customer Rejection Rate', sub: 'Quality complaints per shipment' },
  { value: '15+', label: 'Years Average Tenure', sub: 'Core engineering team experience' },
];

interface CaseStudy {
  industry: string;
  type: string;
  process: string;
  volume: string;
  outcome: string;
  detail: string;
}

const caseStudies: CaseStudy[] = [
  {
    industry: 'Medical Device Manufacturer',
    type: 'Surgical Instruments',
    process: 'PVD Titanium Nitride (TiN)',
    volume: '50,000 parts / year',
    outcome: 'Zero biocompatibility failures in 3 years of production',
    detail: 'Gold-colored decorative and functional coating for high-end surgical tools. Required full biocompatibility testing per ISO 10993. Coating hardness of 2300 HV provides excellent wear resistance during sterilization cycles. Complete lot traceability maintained.',
  },
  {
    industry: 'Automotive Tier 1 Supplier',
    type: 'Engine Components',
    process: 'PVD CrN + DLC Multi-Layer',
    volume: '200,000 parts / year',
    outcome: '99.8% process yield maintained for 18 months',
    detail: 'Low-friction coating system for fuel injection components. Reduced wear by 85% compared to uncoated parts. IATF 16949 compliant process controls with SPC monitoring. Customer-qualified process with no field failures reported.',
  },
  {
    industry: 'Aerospace Components Division',
    type: 'Turbine Blade Restoration',
    process: 'Thermal Spray HVOF WC-Co',
    volume: '5,000 blades / year',
    outcome: 'All parts meeting OEM dimensional specifications',
    detail: 'Dimensional restoration of worn turbine blade tips. HVOF coating applied and precision ground to ±25 μm tolerance. High-velocity process ensures dense, low-porosity coating with excellent bond strength. Full dimensional reports provided per batch.',
  },
];

export default function AuditPerformance() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [openCase, setOpenCase] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleCase = (i: number) => setOpenCase(openCase === i ? null : i);

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className={`mb-20 section-reveal ${visible ? 'reveal-visible' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-amber" />
            <span className="text-[11px] font-semibold uppercase tracking-label text-amber">
              Performance Metrics & Customer Success
            </span>
          </div>
          <h2
            className="font-display font-bold text-pearl leading-tight"
            style={{ fontSize: 'clamp(1.875rem, 3.5vw, 3rem)' }}
          >
            Results that speak
            <br />
            <span className="text-pearl-dim font-normal">for themselves.</span>
          </h2>
        </div>

        {/* Stats bar */}
        <div className={`grid grid-cols-2 md:grid-cols-4 border border-white/8 mb-20 rounded-lg overflow-hidden section-reveal ${visible ? 'reveal-visible' : ''}`}
          style={{ transitionDelay: '0.15s' }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`p-6 md:p-8 stat-reveal ${visible ? 'stat-visible' : ''} ${i < stats.length - 1 ? 'border-r border-white/5' : ''}`}
              style={{ transitionDelay: `${0.2 + i * 0.1}s` }}
            >
              <div
                className="font-display font-bold text-pearl mb-2"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                {stat.value}
              </div>
              <div className="text-[14px] font-medium text-pearl mb-1 leading-snug">
                {stat.label}
              </div>
              <div className="text-[12px] text-pearl-dim/60 font-light">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className={`section-reveal ${visible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[11px] font-semibold uppercase tracking-label text-pearl-dim/60">
              Featured Customer Applications
            </span>
          </div>

          <div className="space-y-0 border-t border-white/5">
            {caseStudies.map((cs, i) => {
              const isOpen = openCase === i;
              return (
                <div key={i} className="border-b border-white/5">
                  <button
                    className="w-full text-left py-7 flex items-start justify-between gap-6 hover:bg-white/[0.02] transition-colors duration-200 px-3 -mx-3 rounded-md group"
                    onClick={() => toggleCase(i)}
                    aria-expanded={isOpen}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-label px-2.5 py-1 bg-amber/10 text-amber border border-amber/20 rounded-md">
                          {cs.type}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-wide text-pearl-dim/50">
                          {cs.process}
                        </span>
                      </div>
                      <p className="text-[17px] font-medium text-pearl leading-snug mb-2">
                        {cs.industry}
                      </p>
                      <p className="text-[13px] text-amber font-medium">
                        ✓ {cs.outcome}
                      </p>
                    </div>
                    <div className={`accordion-icon flex-shrink-0 mt-1 ${isOpen ? 'rotated' : ''}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pearl-dim/50">
                        <path d="M5 12h14"/><path d="M12 5v14"/>
                      </svg>
                    </div>
                  </button>

                  <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                    <div className="pb-7 px-3 -mx-3">
                      <div className="grid sm:grid-cols-2 gap-4 mb-5">
                        <div className="p-5 bg-surface-1 border border-white/5 rounded-lg">
                          <span className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/50 mb-1.5">Annual Volume</span>
                          <span className="text-[15px] font-medium text-pearl">{cs.volume}</span>
                        </div>
                        <div className="p-5 bg-surface-1 border border-white/5 rounded-lg">
                          <span className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/50 mb-1.5">Process Applied</span>
                          <span className="text-[15px] font-medium text-pearl">{cs.process}</span>
                        </div>
                      </div>
                      <p className="text-[14px] text-pearl-dim font-light leading-relaxed">
                        {cs.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Industry segments */}
        <div className={`mt-16 section-reveal ${visible ? 'reveal-visible' : ''}`} style={{ transitionDelay: '0.45s' }}>
          <span className="block text-[11px] font-semibold uppercase tracking-label text-pearl-dim/50 mb-6">
            Industries We Serve
          </span>
          <div className="flex flex-wrap gap-3">
            {[
              'Medical Devices',
              'Automotive Tier 1',
              'Aerospace Components',
              'Industrial Equipment',
              'Consumer Electronics',
              'Oil & Gas',
            ].map((industry) => (
              <div key={industry} className="cert-badge px-4 py-2.5 rounded-md flex items-center gap-2.5">
                <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="9.5" stroke="#d97706" strokeWidth="1.5" fill="none" />
                  <path d="M7 11.2L9.8 14L15 8.5" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
                <span className="text-[13px] font-medium text-pearl-dim">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}