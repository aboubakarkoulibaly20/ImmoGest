// src/components/shared/role-switcher.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Building2, Key, ShieldCheck, LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';

export function RoleSwitcher() {
  const pathname = usePathname();

  const spaces = [
    {
      name: 'Site Public',
      href: '/',
      active: pathname === '/' || pathname.startsWith('/appartements') || pathname.startsWith('/contact'),
      icon: Globe,
      color: 'hover:text-blue-600',
      activeColor: 'bg-blue-600 text-white',
    },
    {
      name: 'Propriétaire',
      href: '/proprietaire',
      active: pathname.startsWith('/proprietaire'),
      icon: Building2,
      color: 'hover:text-indigo-600',
      activeColor: 'bg-indigo-600 text-white',
    },
    {
      name: 'Locataire',
      href: '/locataire',
      active: pathname.startsWith('/locataire'),
      icon: Key,
      color: 'hover:text-emerald-600',
      activeColor: 'bg-emerald-600 text-white',
    },
    {
      name: 'Admin',
      href: '/admin',
      active: pathname.startsWith('/admin'),
      icon: ShieldCheck,
      color: 'hover:text-purple-600',
      activeColor: 'bg-purple-600 text-white',
    },
    {
      name: 'Connexion',
      href: '/login',
      active: pathname === '/login',
      icon: LogIn,
      color: 'hover:text-slate-600',
      activeColor: 'bg-slate-800 text-white',
    },
  ];

  return (
    <aside aria-label="Sélecteur d'espace" className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-900/95 backdrop-blur-md text-white text-xs py-2 px-4 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold tracking-wide text-slate-300">
            IMMOGEST <span className="text-slate-500 font-normal">| Navigation Espaces :</span>
          </span>
        </div>

        <nav aria-label="Navigation des espaces" className="flex items-center gap-1 overflow-x-auto py-0.5">
          {spaces.map((space) => {
            const Icon = space.icon;
            const isCurrent = space.active;

            return (
              <Link
                key={space.name}
                href={space.href}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition-all whitespace-nowrap',
                  isCurrent
                    ? space.activeColor + ' shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 ' + space.color
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{space.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
