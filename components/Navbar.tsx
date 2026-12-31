'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, PlayCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onOpenDemoModal: () => void;
}

const primaryLinks = [
  { href: '/solutions', label: 'Platform' },
  { href: '/industries', label: 'Industries' },
  { href: '/security', label: 'Security' },
  { href: '/deployment', label: 'Deployment' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/resources', label: 'Resources' },
];

export default function Navbar({ onOpenDemoModal }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  const itemClass = (href: string) =>
    cn(
      'whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors',
      pathname === href || pathname.startsWith(`${href}/`)
        ? 'bg-teal-50 text-teal-800'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-all duration-200',
        scrolled
          ? 'border-slate-200/90 bg-white/95 py-2.5 shadow-sm backdrop-blur-md'
          : 'border-slate-200/60 bg-white/90 py-3 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="rounded-xl border border-slate-200 bg-white p-0.5 shadow-2xs">
            <Image src="/letssave-logo.jpg" alt="LetsSave" width={144} height={58} className="h-9 w-auto rounded-lg object-contain sm:h-10" />
          </span>
          <span className="min-w-0">
            <span className="block font-heading text-lg font-black leading-none tracking-tight text-slate-900">LetsSave</span>
            <span className="mt-0.5 hidden whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-700 sm:block">Enterprise DMS</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {primaryLinks.map((link) => (
            <Link key={link.href} href={link.href} className={itemClass(link.href)} onClick={closeMenu}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <Link
            href="/demo"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800 transition-colors hover:bg-teal-100"
          >
            <PlayCircle size={15} aria-hidden="true" />
            <span>Live demo</span>
          </Link>
          <Link
            href="/dashboard"
            className="hidden shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:inline-flex"
          >
            Workspace
          </Link>
          <button
            type="button"
            onClick={onOpenDemoModal}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-teal-800"
          >
            <span>Book demo</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="rounded-xl p-2.5 text-slate-800 hover:bg-slate-100 xl:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 xl:hidden" aria-label="Mobile">
          <div className="space-y-1">
            {primaryLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={closeMenu} className="block rounded-xl px-3 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50">
                {link.label}
              </Link>
            ))}
            <Link href="/demo" onClick={closeMenu} className="block rounded-xl px-3 py-3 text-sm font-bold text-teal-800 hover:bg-teal-50">Live prototype</Link>
            <Link href="/dashboard" onClick={closeMenu} className="block rounded-xl px-3 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50">Product workspace</Link>
            <Link href="/contact" onClick={closeMenu} className="block rounded-xl px-3 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50">Contact</Link>
          </div>
          <button type="button" onClick={onOpenDemoModal} className="mt-3 w-full rounded-xl bg-teal-700 py-3.5 text-sm font-bold text-white">
            Schedule a consultation
          </button>
        </nav>
      )}
    </header>
  );
}
