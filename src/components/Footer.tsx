import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + Copyright */}
        <div className="flex items-center gap-6">
          <AppLogo size={28} iconName="BeakerIcon" text="VERITAS" className="text-pearl-dim" />
          <span className="text-[13px] text-pearl-dim font-normal">
            © 2026 Veritas Finish. All rights reserved.
          </span>
        </div>

        {/* Links */}
        <nav className="flex items-center gap-8">
          {[
            { label: 'Services', href: '#capabilities' },
            { label: 'Quality', href: '#certifications' },
            { label: 'Contact', href: '#contact' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] font-normal text-pearl-dim hover:text-pearl transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            aria-label="LinkedIn"
            className="w-9 h-9 flex items-center justify-center border border-white/10 rounded-md text-pearl-dim hover:text-pearl hover:border-amber/40 hover:bg-amber/5 transition-all duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}