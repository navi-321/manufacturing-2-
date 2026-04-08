import React from 'react';

const items = [
  'ISO 9001:2015 CERTIFIED',
  'IATF 16949 REGISTERED',
  'ISO 13485 MEDICAL DEVICE',
  'ADVANCED COATING SYSTEMS',
  '±2 MICRON TOLERANCE',
  'AUTOMOTIVE TIER 1 SUPPLIER',
  'MEDICAL DEVICE COMPLIANT',
  'AEROSPACE QUALITY STANDARDS',
  'CUSTOM FORMULATION R&D',
  '48-HOUR TECHNICAL RESPONSE',
];

export default function MarqueeTicker() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-surface-1 border-y border-white/5 py-4 overflow-hidden whitespace-nowrap relative z-10">
      <div className="inline-flex animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-5 px-8">
            <span className="text-[12px] font-semibold uppercase tracking-label text-pearl-dim">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber/70 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}