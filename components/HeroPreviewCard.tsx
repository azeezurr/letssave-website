'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Lock,
  Plug,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type PreviewTab = 'sap' | 'mcp' | 'bpm';

const tabs: { id: PreviewTab; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { id: 'sap', label: 'SAP aqilink', icon: Plug },
  { id: 'mcp', label: 'MCP & AI', icon: Cpu },
  { id: 'bpm', label: 'Parallel BPM', icon: Workflow },
];

export default function HeroPreviewCard() {
  const [active, setActive] = useState<PreviewTab>('sap');

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0b1324] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.65)]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-teal-500/80" />
          <span className="ml-2 font-mono text-[11px] text-slate-400">
            dms.enterprise.internal
          </span>
        </div>
        <span className="rounded-md bg-teal-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
          v1.5.17
        </span>
      </div>

      {/* Mode tabs */}
      <div className="grid grid-cols-3 gap-1 border-b border-slate-800/80 bg-slate-900/60 p-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={cn(
                'flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-all',
                isActive
                  ? 'bg-teal-600/20 text-teal-200 ring-1 ring-teal-400/40'
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
              )}
            >
              <Icon size={13} />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live panel content */}
      <div className="space-y-4 p-5 text-left">
        {active === 'sap' && (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                  ArchiveLink 7.00 · CMIS 1.1
                </p>
                <h3 className="mt-1 font-heading text-base font-bold text-white">
                  SAP Content Repository <span className="font-mono text-teal-300">DM</span>
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Online
              </span>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 font-mono text-[11px]">
              <div className="flex items-center justify-between text-slate-300">
                <span>OAC0 · Protocol 0046</span>
                <span className="text-emerald-300">CSADMIN Verified</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>BUS2014 · Contract PDF</span>
                <span className="text-slate-400">TOA01 linked</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>S/4HANA Cloud CMIS</span>
                <span className="text-teal-300">SAP_COM_0552</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
                  <Lock size={12} className="text-teal-400" />
                  secKey HMAC
                </div>
                <p className="mt-1 font-mono text-xs font-bold text-white">Enforced</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
                  <ShieldCheck size={12} className="text-teal-400" />
                  Legal Hold
                </div>
                <p className="mt-1 font-mono text-xs font-bold text-white">Delete blocked</p>
              </div>
            </div>
          </>
        )}

        {active === 'mcp' && (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                  Model Context Protocol · Local Ollama
                </p>
                <h3 className="mt-1 font-heading text-base font-bold text-white">
                  Sovereign AI Retrieval
                </h3>
              </div>
              <span className="rounded-full bg-teal-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-teal-300">
                0 external calls
              </span>
            </div>

            <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs">
              <p className="text-slate-400">Query</p>
              <p className="font-medium text-white">
                &ldquo;Summarize termination notice clauses across active vendor contracts.&rdquo;
              </p>
              <div className="h-px bg-slate-800" />
              <p className="leading-relaxed text-slate-300">
                3 of 4 master agreements require <span className="font-semibold text-teal-300">60-day written notice</span>. Renewal window closes Oct 14.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1 font-mono text-[10px]">
                <span className="rounded-md bg-slate-800 px-2 py-0.5 text-teal-300">MSA-2025.pdf · p.14</span>
                <span className="rounded-md bg-slate-800 px-2 py-0.5 text-teal-300">SOW-09.pdf · p.3</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 font-mono text-[11px] text-slate-300">
              <span>Transports: HTTP · SSE · Stdio CLI</span>
              <CheckCircle2 size={14} className="text-emerald-400" />
            </div>
          </>
        )}

        {active === 'bpm' && (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                  BPMN 2.0 · Process Cockpit
                </p>
                <h3 className="mt-1 font-heading text-base font-bold text-white">
                  CapEx Approval Flow
                </h3>
              </div>
              <span className="rounded-full bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-amber-300">
                PT48H timer
              </span>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-200">1. Intake &amp; OCR Extraction</span>
                <span className="font-mono text-[10px] text-emerald-300">Completed</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="rounded-lg border border-teal-500/30 bg-teal-500/10 p-2.5">
                  <p className="text-[11px] font-bold text-teal-200">Legal Review</p>
                  <p className="mt-0.5 text-[10px] text-slate-300">Parallel branch A · Approved</p>
                </div>
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5">
                  <p className="text-[11px] font-bold text-amber-200">Finance Sign-off</p>
                  <p className="mt-0.5 text-[10px] text-slate-300">Parallel branch B · Due 14h</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-semibold text-slate-400">3. WORM Archive &amp; Audit Log</span>
                <span className="font-mono text-[10px] text-slate-500">Waiting join</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5 font-mono text-[11px] text-slate-300">
              <span>ISO-8601 timers · BPMN import ready</span>
              <CheckCircle2 size={14} className="text-emerald-400" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
