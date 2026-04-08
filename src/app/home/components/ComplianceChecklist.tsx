'use client';
import React, { useEffect, useRef, useState } from 'react';

interface CheckItem {
  id: string;
  spec: string;
  label: string;
  detail: string;
  category: string;
}

const checkItems: CheckItem[] = [
  {
    id: 'iso9001',
    spec: 'ISO 9001',
    label: 'Quality Management System Certification',
    detail: 'Full certification covering all coating processes, quality control, and continuous improvement systems. Valid through 2027.',
    category: 'Quality',
  },
  {
    id: 'iatf',
    spec: 'IATF 16949',
    label: 'Automotive Quality Standard Registration',
    detail: 'Registered supplier meeting automotive industry quality requirements. Certificate No. VF-2024-0892.',
    category: 'Automotive',
  },
  {
    id: 'iso13485',
    spec: 'ISO 13485',
    label: 'Medical Device Quality Management',
    detail: 'Certified for coating processes supporting medical device manufacturing. Full traceability and validation protocols.',
    category: 'Medical',
  },
  {
    id: 'process1',
    spec: 'PVD-COAT',
    label: 'Physical Vapor Deposition Coatings',
    detail: 'Thin-film coatings for wear resistance, decorative finishes, and functional applications. Thickness 0.5–5 microns.',
    category: 'Process',
  },
  {
    id: 'process2',
    spec: 'CVD-SYS',
    label: 'Chemical Vapor Deposition Systems',
    detail: 'High-purity coatings for extreme environments. Uniform coverage on complex geometries and internal surfaces.',
    category: 'Process',
  },
  {
    id: 'process3',
    spec: 'THERM-SPR',
    label: 'Thermal Spray Coatings',
    detail: 'Thick-film coatings for dimensional restoration and extreme wear resistance. Thickness 50–500 microns.',
    category: 'Process',
  },
  {
    id: 'lab',
    spec: 'ACCRED',
    label: 'In-House Testing Laboratory',
    detail: 'Full metallurgical lab with coating thickness, adhesion, hardness, and corrosion testing capabilities.',
    category: 'Capability',
  },
  {
    id: 'sustain',
    spec: 'ECO-STD',
    label: 'Environmental Compliance Standards',
    detail: 'All processes meet RoHS, REACH, and local environmental regulations. Closed-loop waste management systems.',
    category: 'Compliance',
  },
];

function CheckSVG({ animated }: { animated: boolean }) {
  return (
    <div className={`check-wrapper flex-shrink-0 ${animated ? 'check-animated' : ''}`}>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle
          className="check-circle"
          cx="11"
          cy="11"
          r="9.5"
          stroke="#d97706"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          className="check-path"
          d="M7 11.2L9.8 14L15 8.5"
          stroke="#d97706"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

export default function ComplianceChecklist() {
  const [visibleRows, setVisibleRows] = useState<Set<string>>(new Set());
  const rowRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const sectionRef = useRef<HTMLDivElement>(null);
  const [sectionVisible, setSectionVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-row-id');
            if (id) {
              setTimeout(() => {
                setVisibleRows((prev) => new Set([...prev, id]));
              }, checkItems.findIndex((c) => c.id === id) * 120);
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    rowRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSectionVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) sectionObserver.observe(sectionRef.current);
    return () => sectionObserver.disconnect();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className={`mb-20 section-reveal ${sectionVisible ? 'reveal-visible' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-amber" />
            <span className="text-[11px] font-semibold uppercase tracking-label text-amber">
              Quality Assurance Framework
            </span>
          </div>
          <h2
            className="font-display font-bold text-pearl leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Your supplier qualification
            <br />
            <span className="text-pearl-dim font-normal">simplified from the start.</span>
          </h2>
          <p className="mt-5 text-[15px] text-pearl-dim font-light leading-relaxed max-w-xl">
            We understand that quality documentation precedes production discussions. Our certification matrix covers all the standards your quality team requires — ISO, automotive, medical, and environmental — maintained and ready for review.
          </p>
        </div>

        {/* Checklist */}
        <div className="space-y-0 border-t border-white/5">
          {checkItems.map((item) => {
            const isVisible = visibleRows.has(item.id);
            return (
              <div
                key={item.id}
                ref={(el) => { if (el) rowRefs.current.set(item.id, el); }}
                data-row-id={item.id}
                className={`checklist-row ${isVisible ? 'row-visible' : ''} group`}
              >
                <div className="flex items-start gap-5 py-6 border-b border-white/5 hover:bg-white/[0.02] transition-colors duration-200 px-3 -mx-3 rounded-md">
                  {/* Check */}
                  <CheckSVG animated={isVisible} />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-[11px] font-medium uppercase tracking-label text-pearl-dim/60">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wide px-2.5 py-1 bg-amber/10 text-amber border border-amber/20 rounded-md">
                        {item.spec}
                      </span>
                    </div>
                    <p className="text-[16px] font-medium text-pearl leading-snug mb-2">
                      {item.label}
                    </p>
                    <p className="text-[14px] text-pearl-dim font-light leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quality note */}
        <div className={`mt-12 p-6 border border-amber/20 bg-amber/5 rounded-md section-reveal ${sectionVisible ? 'reveal-visible' : ''}`}
          style={{ transitionDelay: '0.4s' }}
        >
          <div className="flex items-start gap-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <div>
              <p className="text-[15px] font-medium text-pearl mb-1">
                Last External Audit: December 2025 — Zero Non-Conformances
              </p>
              <p className="text-[13px] text-pearl-dim font-light">
                Complete audit reports and quality system documentation available to qualified customers and prospective partners under mutual NDA. Contact our quality team for secure access.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}