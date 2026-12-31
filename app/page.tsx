'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, PlayCircle } from 'lucide-react';
import SolutionCatalog from '@/components/SolutionCatalog';
import HowItWorks from '@/components/HowItWorks';
import InteractivePrototype, { PrototypeTab } from '@/components/InteractivePrototype';
import DeploymentSolutions from '@/components/DeploymentSolutions';
import PaperlessArchivingSection from '@/components/PaperlessArchivingSection';
import DmsHighlightsSection from '@/components/DmsHighlightsSection';
import HeroPreviewCard from '@/components/HeroPreviewCard';
import Testimonials from '@/components/Testimonials';
import KnowledgeCenter from '@/components/KnowledgeCenter';
import MarketingShell from '@/components/marketing/MarketingShell';
import { useDemoModal } from '@/components/marketing/DemoModalProvider';

export default function LandingPage() {
  const { openDemo } = useDemoModal();
  const [prototypeTab, setPrototypeTab] = useState<PrototypeTab>('documents');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -84;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleSelectPrototypeTab = (tabId: PrototypeTab) => {
    setPrototypeTab(tabId);
    scrollToSection('prototype-section');
  };

  return (
    <MarketingShell>
    <div className="min-h-screen overflow-x-hidden bg-[#f8fafc] font-sans text-slate-900">
      {/* Executive Obsidian Hero */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-[#070d19] pb-16 pt-28 text-white vyap-radial-bg sm:pb-24 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 text-left lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-teal-300">
                Enterprise DMS · Archiving · Sovereign AI
              </p>

              <h1 className="font-heading text-4xl font-black leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl xl:text-6xl">
                Control every record, workflow, and SAP archive from one vault.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Replace scattered filing systems with PostgreSQL tenant isolation, WORM legal holds, SAP aqilink (ArchiveLink &amp; CMIS 1.1), parallel BPMN 2.0 approvals, and MCP-native AI running locally on Ollama.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  onClick={() => openDemo()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-6 py-3.5 font-heading text-sm font-bold text-slate-950 shadow-lg shadow-teal-950/40 transition-colors hover:bg-teal-400 sm:text-base"
                >
                  <span>Schedule a live demo</span>
                </button>
                <button
                  onClick={() => scrollToSection('prototype-section')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 font-heading text-sm font-bold text-white transition-colors hover:border-teal-400/50 hover:bg-slate-800 sm:text-base"
                >
                  <PlayCircle size={18} className="text-teal-300" />
                  <span>Try live prototype</span>
                </button>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 font-heading text-sm font-semibold text-slate-300 transition-colors hover:text-teal-300"
                >
                  <span>Open workspace →</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-400">
                <Link href="/pricing" className="font-semibold text-teal-300 hover:underline">
                  Plans from $10/user/month
                </Link>
                <span>·</span>
                <Link href="/solutions/sap-aqilink" className="hover:text-white">
                  SAP ArchiveLink 7.00 &amp; CMIS 1.1
                </Link>
                <span>·</span>
                <Link href="/deployment" className="hover:text-white">
                  Cloud, Docker, K8s &amp; Air-Gapped
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroPreviewCard />
            </div>
          </div>

          {/* Proof bar */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-sm md:grid-cols-4">
            {[
              { label: 'Core Capabilities', val: '24+', sub: 'DMS, Cases, BPM & AI' },
              { label: 'Built-In Locales', val: '12', sub: 'EN, AR, HI, ES, JA, ZH+' },
              { label: 'SAP Protocols', val: '2', sub: 'ArchiveLink & CMIS 1.1' },
              { label: 'Deployment Paths', val: '3', sub: 'Cloud, Docker/K8s, Air-Gap' },
            ].map((stat) => (
              <div key={stat.label} className="border-r border-slate-800/80 px-2 py-1 text-center last:border-r-0 md:text-left">
                <p className="font-heading text-2xl font-black tracking-tight text-white sm:text-3xl">{stat.val}</p>
                <p className="mt-0.5 text-xs font-bold text-teal-300">{stat.label}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 0: DMS-Q1 v1.5.17 Production Differentiators */}
      <DmsHighlightsSection />

      {/* SECTION 1: Dedicated Archiving & Paperless Transformation */}
      <PaperlessArchivingSection />

      {/* SECTION 2: How It Works (4-Step Customer Process) */}
      <HowItWorks />

      {/* SECTION 3: Solution Catalog (Searchable & Categorized 24 Features) */}
      <SolutionCatalog onOpenPrototypeTab={handleSelectPrototypeTab} />

      {/* SECTION 4: Interactive Live Prototype (The User-Requested Centerpiece) */}
      <InteractivePrototype initialTab={prototypeTab} />

      {/* SECTION 5: Wide Options of Deployment Available (Cloud, On-Prem, Sovereign Air-Gapped) */}
      <DeploymentSolutions />

      {/* SECTION 6: Customer Testimonials & Social Proof */}
      <Testimonials />

      {/* SECTION 7: Learning Centre & Statutory Guides */}
      <KnowledgeCenter />

      {/* SECTION 8: Call to Action (CTA) */}
      <section id="cta" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-wider font-heading">
            Enterprise Engagement
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight font-heading">
            Accelerate Your Paperless & Archiving Transformation
          </h2>
          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal">
            Schedule a dedicated technical walkthrough with our infrastructure architects. We will customize the evaluation to your exact deployment, archiving, and paperless transformation goals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => openDemo()}
              className="w-full sm:w-auto px-8 py-4 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold text-sm sm:text-base shadow-lg transition-all font-heading"
            >
              Schedule Enterprise Consultation
            </button>
            <a
              href="mailto:sales@letssave.in"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-slate-700 hover:bg-slate-800 text-white font-bold text-sm transition-all font-heading"
            >
              <Mail size={16} />
              <span>sales@letssave.in</span>
            </a>
          </div>
        </div>
      </section>
    </div>
    </MarketingShell>
  );
}
