'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/gamme', label: 'Gamme' },
  { href: '/missions', label: 'Missions' },
  { href: '/technologie', label: 'Technologie' },
  { href: '/technologie#securite', label: 'Sécurité' },
  { href: '/flotte', label: 'Flotte' }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-subtle bg-night">
      <div className="mx-auto flex min-h-[72px] max-w-site items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-16">
        <Link href="/" className="group flex min-h-11 items-center gap-3" aria-label="Robostral, accueil">
          <span className="grid h-8 w-8 grid-cols-2 gap-1" aria-hidden="true">
            <span className="bg-accent" /><span className="border border-line" />
            <span className="border border-line" /><span className="bg-paper" />
          </span>
          <span>
            <span className="block font-display text-sm font-bold tracking-tight text-paper">ROBOSTRAL</span>
            <span className="block font-mono text-[10px] tracking-[0.14em] text-muted">FLEET / CONCEPT 01</span>
          </span>
        </Link>
        <button
          type="button"
          className="btn-secondary md:hidden"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Fermer' : 'Menu'}
        </button>
        <nav
          id="main-navigation"
          aria-label="Navigation principale"
          className={(open ? 'flex' : 'hidden') + ' absolute left-0 right-0 top-full flex-col border-b border-line bg-night p-4 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0'}
        >
          {links.map((link) => {
            const basePath = link.href.split('#')[0];
            const active = pathname === basePath && !link.href.includes('#');
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={'flex min-h-11 items-center border-b border-subtle px-3 font-mono text-xs font-bold uppercase tracking-wider md:border-0 ' + (active ? 'text-accent' : 'text-paper hover:text-accent')}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
