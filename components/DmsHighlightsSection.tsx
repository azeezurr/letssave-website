'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Blocks,
  Cpu,
  Globe,
  Plug,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { useDemoModal } from '@/components/marketing/DemoModalProvider';

const highlights = [
  {
    eyebrow: 'Enterprise ERP',
    title: 'SAP S/4HANA & ECC aqilink',
    description:
      'ArchiveLink HTTP 7.00 / 0046 content server and Clean Core OASIS CMIS 1.1 (SAP_COM_0552 / SAP_COM_0204) with zero custom Z-code, HMAC secKey verification, and legal-hold protection.',
    href: '/solutions/sap-aqilink',
    cta: 'Explore SAP integration',
    icon: Plug,
    metric: 'OAC0 · CSADMIN · CMIS 1.1',
  },
  {
    eyebrow: 'Sovereign AI',
    title: 'MCP Protocol & Local Ollama',
    description:
      'Expose document tools, resources, and prompts over standard Model Context Protocol (HTTP POST, SSE, Stdio CLI). Run locally on Ollama with no public API dependency.',
    href: '/solutions/mcp-protocol',
    cta: 'Explore MCP & AI',
    icon: Cpu,
    metric: 'HTTP · SSE · Stdio CLI',
  },
  {
    eyebrow: 'Process Automation',
    title: 'Parallel BPM & ISO Timers',
    description:
      'Model BPMN 2.0 approvals with parallel branches running side by side, ISO-8601 duration timers, high-fidelity BPMN import, and a live process cockpit.',
    href: '/solutions/visual-bpm',
    cta: 'Explore BPM designer',
    icon: Workflow,
    metric: 'BPMN 2.0 · Parallel Gateways',
  },
  {
    eyebrow: 'Audit Readiness',
    title: 'Policy Version Diff & Evidence Export',
    description:
      'Enforce policy review lifecycles, inspect changes with side-by-side version diffs, collect employee attestations, and export auditor-ready compliance evidence packs.',
    href: '/solutions/policy-lifecycle',
    cta: 'Explore governance',
    icon: ShieldCheck,
    metric: 'Diff · Attest · Export',
  },
  {
    eyebrow: 'Extensibility',
    title: 'Plugin Studio & OpenAPI',
    description:
      'Extend viewers, menus, and ERP hooks through structured plugin slots, webhooks, and versioned OpenAPI specs — including dedicated Cases API scoping.',
    href: '/solutions/plugin-studio',
    cta: 'Explore Plugin Studio',
    icon: Blocks,
    metric: 'Slots · OpenAPI · Webhooks',
  },
  {
    eyebrow: 'Global Rollout',
    title: '12-Language Enterprise UI',
    description:
      'Built for multinational and regional teams with localization across English (US/GB), Arabic, Bengali, Hindi, Spanish, Japanese, Chinese, Kannada, Tamil, and Telugu.',
    href: '/solutions/multi-language',
    cta: 'Explore localization',
    icon: Globe,
    metric: '12 Built-in Locales',
  },
];

const dataStores = [
  { name: 'PostgreSQL (RLS)', role: 'System of record & tenant isolation' },
  { name: 'S3 / MinIO', role: 'Encrypted files & WORM lock' },
  { name: 'OpenSearch', role: 'Full-text & faceted search' },
  { name: 'Qdrant', role: 'Vector embeddings for RAG' },
  { name: 'ScyllaDB', role: 'Append-only audit timelines' },
  { name: 'Kafka & Flink', role: 'Domain events & SLA clocks' },
  { name: 'RabbitMQ', role: 'Async OCR, conversion & timers' },
  { name: 'Redis', role: 'Sessions, locks & revocation' },
];

export default function DmsHighlightsSection() {
  const { openDemo } = useDemoModal();

  return (
    <section
      id="dms-highlights"
      className="border-b border-slate-200 bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">
              Built on DMS-Q1 v1.5.17
            </p>
            <h2 className="font-heading text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Enterprise capabilities shipped for production teams
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Every capability below runs in the production LetsSave platform — from SAP aqilink archiving and MCP-native AI to parallel BPM workflows and immutable compliance records.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openDemo()}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-slate-800"
          >
            <span>Book an architecture review</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/40 p-6 transition-all hover:border-teal-400 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800">
                      {item.eyebrow}
                    </span>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors group-hover:bg-teal-700 group-hover:text-white">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <span className="font-mono text-[11px] font-medium text-slate-500">
                    {item.metric}
                  </span>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 font-heading text-xs font-bold text-teal-800 hover:underline"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">
                Purpose-built multi-store architecture
              </p>
              <h3 className="mt-1 font-heading text-2xl font-black text-white">
                Each workload scales independently
              </h3>
            </div>
            <Link
              href="/resources/architecture-data-model"
              className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-teal-300 hover:text-white"
            >
              <span>Read the data model whitepaper</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {dataStores.map((store) => (
              <div
                key={store.name}
                className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5"
              >
                <p className="font-heading text-sm font-bold text-white">
                  {store.name}
                </p>
                <p className="mt-1 text-xs leading-snug text-slate-400">
                  {store.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
