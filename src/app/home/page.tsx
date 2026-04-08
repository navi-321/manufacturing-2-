import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import MarqueeTicker from './components/MarqueeTicker';
import ComplianceChecklist from './components/ComplianceChecklist';
import ProcessCapabilities from './components/ProcessCapabilities';
import AuditPerformance from './components/AuditPerformance';
import ComplianceCTA from './components/ComplianceCTA';

export default function HomePage() {
  return (
    <main className="bg-slate-deep min-h-screen scan-lines">
      <Header />
      <HeroSection />
      <MarqueeTicker />
      <ComplianceChecklist />
      <ProcessCapabilities />
      <AuditPerformance />
      <ComplianceCTA />
      <Footer />
    </main>
  );
}