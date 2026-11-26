// src/components/proprietaire/sidebar.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  Users,
  Wallet,
  Wrench,
  MessageSquare,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockDemoUsers } from '@/lib/mock-data';

interface SidebarProps {
  onCloseMobile?: () => void;
}

export function ProprietaireSidebar({ onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const owner = mockDemoUsers.owner;

  const links = [
    {
      name: 'Tableau de bord',
      href: '/proprietaire',
      icon: LayoutDashboard,
      exact: true,
    },
    {
      name: 'Bâtiments & Portes',
      href: '/proprietaire/batiments',
      icon: Building2,
      badge: 'Visualiseur',
    },
    {
      name: 'Locataires & Baux',
      href: '/proprietaire/locataires',
      icon: Users,
    },
    {
      name: 'Finances & Loyers',
      href: '/proprietaire/finances',
      icon: Wallet,
      badgeAlert: '1 impayé',
    },
    {
      name: 'Maintenance & Travaux',
      href: '/proprietaire/maintenance',
      icon: Wrench,
      badgeCount: 2,
    },
    {
      name: 'Messagerie',
      href: '/proprietaire/messages',
      icon: MessageSquare,
      badgeCount: 1,
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-full border-r border-slate-800">
      {/* Profil Bailleur En-tête */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 flex items-center justify-center font-bold text-sm text-white shrink-0 shadow-md">
          JD
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-semibold truncate text-white">{owner.full_name}</h2>
          <span className="text-[11px] text-indigo-400 font-medium block truncate">
            Horizon Immobilier (Bailleur)
          </span>
        </div>
      </div>

      {/* Navigation principale */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-3 py-2">
          Gestion de patrimoine
        </div>

        {links.map((link) => {
          const Icon = link.icon;
          const isActive = link.exact
            ? pathname === link.href
            : pathname.startsWith(link.href);

          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={onCloseMobile}
              className={cn(
                'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group',
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn('h-4 w-4', isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400')} />
                <span>{link.name}</span>
              </div>

              {link.badge && (
                <span className="text-[10px] bg-indigo-900/60 text-indigo-300 border border-indigo-700/50 px-2 py-0.5 rounded-md font-semibold">
                  {link.badge}
                </span>
              )}

              {link.badgeAlert && (
                <span className="text-[10px] bg-rose-900/60 text-rose-300 border border-rose-700/50 px-1.5 py-0.5 rounded-md font-semibold animate-pulse">
                  {link.badgeAlert}
                </span>
              )}

              {link.badgeCount && (
                <span className="text-[11px] bg-slate-700 text-slate-200 px-2 py-0.5 rounded-full font-bold">
                  {link.badgeCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Pied de sidebar */}
      <div className="p-4 border-t border-slate-800">
        <Link
          href="/"
          className="flex items-center justify-between text-xs text-slate-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-slate-800"
        >
          <span>Aller au site public</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  );
}
