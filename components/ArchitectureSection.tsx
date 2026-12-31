'use client';

import React from 'react';
import {
  Server,
  Database,
  Cloud,
  Cpu,
  ShieldCheck,
  Zap,
  Lock,
  GitMerge,
  Layers,
  Terminal,
  Container,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export default function ArchitectureSection() {
  const stackItems = [
    {
      layer: 'Frontend & API Tier',
      tech: 'Next.js 16 & React 19',
      desc: 'App Router, Node.js 20+, REST OpenAPI specs, and Model Context Protocol (MCP) endpoints.',
      icon: Layers
    },
    {
      layer: 'Primary Datastore',
      tech: 'PostgreSQL with RLS',
      desc: 'System of record with row-level tenant isolation for documents, cases, workflows, and permissions.',
      icon: Database
    },
    {
      layer: 'Object Storage & Archive',
      tech: 'S3 / MinIO Object Lock',
      desc: 'Encrypted file storage with WORM retention policies, legal holds, and customer-managed keys.',
      icon: Cloud
    },
    {
      layer: 'Search & Vector Stores',
      tech: 'OpenSearch + Qdrant',
      desc: 'Full-text faceted search paired with dense vector embeddings for citation-backed RAG chat.',
      icon: Zap
    },
    {
      layer: 'Sovereign AI Inference',
      tech: 'Local Ollama (Cloud Optional)',
      desc: 'Default local LLM runtime for document summaries, RAG answers, and MCP assistant tools.',
      icon: Cpu
    },
    {
      layer: 'Events, Audit & Security',
      tech: 'ScyllaDB, Kafka, Flink & Policy Server',
      desc: 'Append-only audit timelines, domain event SLA processing, RabbitMQ workers, and ABAC watermarking.',
      icon: Lock
    }
  ];

  const deploymentModels = [
    {
      title: 'Docker Compose (Eval & Prod)',
      badge: 'Fastest Start',
      desc: 'Run locally with docker compose up -d or enable production profiles for search, office conversion, and containerized Ollama AI.',
      features: ['search / office / ai profiles', 'MinIO & PostgreSQL included', 'Built-in healthchecks']
    },
    {
      title: 'Kubernetes Helm Chart',
      badge: 'Enterprise Scale',
      desc: 'Declarative Helm chart packaged for enterprise Kubernetes, OpenShift, EKS, or AKS with separate worker scaling.',
      features: ['Horizontal ingest scaling', 'External S3 / PostgreSQL support', 'GitOps ready']
    },
    {
      title: 'Air-Gapped Release Bundle',
      badge: 'Sovereign & Regulated',
      desc: 'Offline bundle with local Ollama AI models, LDAP/OIDC identity, and zero runtime calls to public networks.',
      features: ['100% offline execution', 'No external API calls', 'WORM legal hold enforcement']
    }
  ];

  return (
    <section id="architecture" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-700/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-bold uppercase tracking-wider">
            Technical Architecture
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Engineered for Million-Document Scale
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            A multi-store distributed architecture combining Next.js 16, PostgreSQL (RLS), OpenSearch, Qdrant, ScyllaDB, and local Ollama AI.
          </p>
        </div>

        {/* Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {stackItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-indigo-500/60 hover:bg-slate-800 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-xs mb-4">
                  <Icon size={22} />
                </div>
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">
                  {item.layer}
                </span>
                <h4 className="text-lg font-bold text-white mt-1 mb-2">
                  {item.tech}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Deployment Models */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-white">Flexible Enterprise Deployment Models</h3>
            <p className="text-sm sm:text-base text-slate-400 mt-1">Deploy anywhere from public AWS cloud to isolated on-premise infrastructure.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {deploymentModels.map((model, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-indigo-950 text-indigo-300 border border-indigo-800/60 font-bold">
                      {model.badge}
                    </span>
                    <Container size={18} className="text-slate-500" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{model.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                    {model.desc}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-slate-800">
                  {model.features.map((feat, fidx) => (
                    <div key={fidx} className="flex items-center gap-2 text-xs text-slate-300 font-medium">
                      <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
