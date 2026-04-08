'use client';
import React, { useEffect, useRef, useState } from 'react';

export default function ComplianceCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // Form state — capability guide
  const [pkgForm, setPkgForm] = useState({
    name: '',
    company: '',
    email: '',
    industry: '',
  });
  const [pkgSubmitted, setPkgSubmitted] = useState(false);

  // Form state — technical review
  const [reviewForm, setReviewForm] = useState({
    material: '',
    coatingType: '',
    volume: '',
    notes: '',
    fileName: '',
  });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.06 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handlePkgSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend integration point: POST to /api/compliance-package
    setPkgSubmitted(true);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend integration point: POST to /api/process-review with multipart/form-data
    setReviewSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setReviewForm((prev) => ({ ...prev, fileName: file.name }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 lg:px-8 bg-surface-1 border-t border-white/5"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className={`mb-20 section-reveal ${visible ? 'reveal-visible' : ''}`}>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-amber" />
            <span className="text-[11px] font-semibold uppercase tracking-label text-amber">
              Get Started
            </span>
          </div>
          <h2
            className="font-display font-bold text-pearl leading-tight"
            style={{ fontSize: 'clamp(1.875rem, 3.5vw, 3rem)' }}
          >
            Ready to discuss your coating requirements?
            <br />
            <span className="text-pearl-dim font-normal">We are here to help.</span>
          </h2>
          <p className="mt-5 text-[15px] text-pearl-dim font-light leading-relaxed max-w-2xl">
            Whether you need a comprehensive capability guide for your supplier qualification process or a technical review of your specific application, our engineering team is ready to assist. Documentation and initial assessments provided promptly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* ─── PRIMARY: Capability Guide Download ─── */}
          <div
            className={`section-reveal ${visible ? 'reveal-visible' : ''} border border-white/8 rounded-lg overflow-hidden`}
            style={{ transitionDelay: '0.1s' }}
          >
            {/* Card header */}
            <div className="bg-slate-dark px-8 py-6 border-b border-white/5 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-label text-amber mb-1">
                  Documentation
                </p>
                <h3 className="text-[18px] font-semibold font-display text-pearl">
                  Download Capability Guide
                </h3>
              </div>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12" y2="12"/>
                <line x1="9" y1="15" x2="15" y2="15"/>
              </svg>
            </div>

            <div className="bg-surface-2 px-8 py-7">
              {/* Package contents */}
              <div className="mb-7 space-y-3">
                {[
                  'ISO 9001:2015 Certificate & Scope',
                  'IATF 16949 Registration Details',
                  'ISO 13485 Medical Device Compliance',
                  'Process Capability Sheets (PVD/CVD/Thermal)',
                  'Environmental & Safety Certifications',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <svg width="14" height="14" viewBox="0 0 22 22" fill="none">
                      <circle cx="11" cy="11" r="9.5" stroke="#d97706" strokeWidth="1.5" fill="none"/>
                      <path d="M7 11.2L9.8 14L15 8.5" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    </svg>
                    <span className="text-[13px] text-pearl-dim font-light">{item}</span>
                  </div>
                ))}
              </div>

              {pkgSubmitted ? (
                <div className="py-10 flex flex-col items-center text-center gap-4">
                  <svg width="44" height="44" viewBox="0 0 22 22" fill="none">
                    <circle cx="11" cy="11" r="9.5" stroke="#d97706" strokeWidth="1.5" fill="none"/>
                    <path d="M7 11.2L9.8 14L15 8.5" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                  <p className="text-[16px] font-medium text-pearl">Request Received</p>
                  <p className="text-[13px] text-pearl-dim font-light">
                    Your capability guide will be sent to {pkgForm.email} within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePkgSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/60 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Chen"
                        className="field-input w-full px-4 py-3 text-[14px] rounded-md"
                        value={pkgForm.name}
                        onChange={(e) => setPkgForm((p) => ({ ...p, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/60 mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Precision Components Inc."
                        className="field-input w-full px-4 py-3 text-[14px] rounded-md"
                        value={pkgForm.company}
                        onChange={(e) => setPkgForm((p) => ({ ...p, company: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/60 mb-2">
                      Business Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex.chen@precisioncomponents.com"
                      className="field-input w-full px-4 py-3 text-[14px] rounded-md"
                      value={pkgForm.email}
                      onChange={(e) => setPkgForm((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/60 mb-2">
                      Your Industry
                    </label>
                    <select
                      required
                      className="field-input w-full px-4 py-3 text-[14px] rounded-md appearance-none"
                      value={pkgForm.industry}
                      onChange={(e) => setPkgForm((p) => ({ ...p, industry: e.target.value }))}
                    >
                      <option value="" disabled>Select industry</option>
                      <option value="medical">Medical Devices</option>
                      <option value="automotive">Automotive</option>
                      <option value="aerospace">Aerospace</option>
                      <option value="industrial">Industrial Equipment</option>
                      <option value="consumer">Consumer Electronics</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="btn-primary w-full py-4 text-[14px] font-medium rounded-md mt-3 flex items-center justify-center gap-2.5"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Download Capability Guide
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* ─── SECONDARY: Technical Review ─── */}
          <div
            className={`section-reveal ${visible ? 'reveal-visible' : ''} border border-white/8 rounded-lg overflow-hidden`}
            style={{ transitionDelay: '0.2s' }}
          >
            {/* Card header */}
            <div className="bg-slate-dark px-8 py-6 border-b border-white/5 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-label text-pearl-dim/60 mb-1">
                  Engineering Support
                </p>
                <h3 className="text-[18px] font-semibold font-display text-pearl">
                  Request Technical Review
                </h3>
              </div>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>

            <div className="bg-surface-2 px-8 py-7">
              <p className="text-[14px] text-pearl-dim font-light leading-relaxed mb-6">
                Submit your part specifications and application requirements. Our coating engineers will assess feasibility, recommend optimal processes, and provide lead time estimates within two business days.
              </p>

              {reviewSubmitted ? (
                <div className="py-10 flex flex-col items-center text-center gap-4">
                  <svg width="44" height="44" viewBox="0 0 22 22" fill="none">
                    <circle cx="11" cy="11" r="9.5" stroke="#d97706" strokeWidth="1.5" fill="none"/>
                    <path d="M7 11.2L9.8 14L15 8.5" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                  <p className="text-[16px] font-medium text-pearl">Review Request Submitted</p>
                  <p className="text-[13px] text-pearl-dim font-light">
                    Our engineering team will respond within two business days with a technical assessment.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/60 mb-2">
                      Substrate Material
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 316 Stainless, Ti-6Al-4V, H13 Tool Steel"
                      className="field-input w-full px-4 py-3 text-[14px] rounded-md"
                      value={reviewForm.material}
                      onChange={(e) => setReviewForm((p) => ({ ...p, material: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/60 mb-2">
                      Coating Technology
                    </label>
                    <select
                      required
                      className="field-input w-full px-4 py-3 text-[14px] rounded-md appearance-none"
                      value={reviewForm.coatingType}
                      onChange={(e) => setReviewForm((p) => ({ ...p, coatingType: e.target.value }))}
                    >
                      <option value="" disabled>Select coating type</option>
                      <option value="pvd">PVD — Physical Vapor Deposition</option>
                      <option value="cvd">CVD — Chemical Vapor Deposition</option>
                      <option value="thermal">Thermal Spray (HVOF / Plasma)</option>
                      <option value="unsure">Unsure — Need Recommendation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/60 mb-2">
                      Estimated Annual Volume
                    </label>
                    <select
                      required
                      className="field-input w-full px-4 py-3 text-[14px] rounded-md appearance-none"
                      value={reviewForm.volume}
                      onChange={(e) => setReviewForm((p) => ({ ...p, volume: e.target.value }))}
                    >
                      <option value="" disabled>Select volume range</option>
                      <option value="proto">Prototype / Sample quantities</option>
                      <option value="low">Low volume (1–500 / year)</option>
                      <option value="mid">Medium volume (500–10K / year)</option>
                      <option value="high">High volume (10K+ / year)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wide text-pearl-dim/60 mb-2">
                      Upload Specification (PDF, STEP, CAD)
                    </label>
                    <label className="file-drop w-full px-4 py-6 rounded-md flex flex-col items-center gap-3 text-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-50">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="17 8 12 3 7 8"/>
                        <line x1="12" y1="3" x2="12" y2="15"/>
                      </svg>
                      <span className="text-[13px] text-pearl-dim/60 font-light">
                        {reviewForm.fileName || 'Drop file or click to upload'}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.step,.stp,.dwg,.dxf"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="btn-outline w-full py-4 text-[14px] font-medium rounded-md mt-3 flex items-center justify-center gap-2.5"
                  >
                    Submit for Technical Review
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom trust strip */}
        <div className={`mt-14 pt-10 border-t border-white/5 section-reveal ${visible ? 'reveal-visible' : ''}`}
          style={{ transitionDelay: '0.35s' }}
        >
          <div className="flex flex-wrap items-center justify-center gap-10">
            {[
              { icon: '✓', label: 'ISO 9001 Certified' },
              { icon: '✓', label: 'IATF 16949 Registered' },
              { icon: '✓', label: 'ISO 13485 Compliant' },
              { icon: '✓', label: '48-Hour Response' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-pearl-dim">
                <span className="text-amber text-[16px]">✓</span>
                <span className="text-[13px] font-medium tracking-wide">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}