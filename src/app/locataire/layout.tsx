// src/app/locataire/layout.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  FileText,
  Wrench,
  MessageSquare,
  Key,
  Bell,
  ArrowLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockDemoUsers } from '@/lib/mock-data';

export default function LocataireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const tenant = mockDemoUsers.tenant;

  const navLinks = [
    { name: 'Mon Logement', href: '/locataire', icon: Home, exact: true },
    { name: 'Mes Loyers & Quittances', href: '/locataire/loyers', icon: FileText },
    { name: 'Signaler un Incident', href: '/locataire/reclamation', icon: Wrench },
    { name: 'Messages Bailleur', href: '/locataire/messages', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Header Locataire */}
      <header className="sticky top-[37px] z-40 bg-white border-b border-slate-200/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Key className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm text-slate-900">
                  Espace Résident
                </span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  Locataire
                </span>
              </div>
              <span className="text-[11px] text-slate-400 block">
                Résidence Les Jardins d'Émeraude • Porte 01
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                SM
              </div>
              <span className="text-xs font-semibold text-slate-800 hidden sm:inline">
                {tenant.full_name}
              </span>
            </div>
          </div>
        </div>

        {/* Barre de navigation horizontale */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto border-t border-slate-100 py-1.5">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = link.exact
              ? pathname === link.href
              : pathname.startsWith(link.href);

            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors',
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>
      </header>

      {/* Contenu */}
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {children}
      </main>
    </div>
  );
}
