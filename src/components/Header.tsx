'use client';
import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3.5 bg-slate-deep/95 backdrop-blur-md border-b border-white/5'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <AppLogo
            size={34}
            iconName="BeakerIcon"
            text="VERITAS"
            className="text-pearl"
          />
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-10">
          {[
            { label: 'Services', href: '#capabilities' },
            { label: 'Quality', href: '#certifications' },
            { label: 'Results', href: '#case-studies' },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] font-medium text-pearl-dim hover:text-pearl transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#contact"
          className="btn-primary px-5 py-2.5 text-[13px] font-medium rounded-md hidden md:inline-flex items-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Get Technical Guide
        </a>
      </div>
    </header>
  );
}