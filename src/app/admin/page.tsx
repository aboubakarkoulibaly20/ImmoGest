// src/app/admin/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Users,
  Building2,
  Database,
  Activity,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Server,
  Key
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockDemoUsers, mockBuildings, mockApartments } from '@/lib/mock-data';

export default function AdminPage() {
  const usersList = [
    {
      id: 'usr-1',
      name: 'Alexandre Admin',
      email: 'admin@immogest.fr',
      role: 'admin',
      created_at: '2023-01-01',
      status: 'active',
    },
    {
      id: 'usr-2',
      name: 'Jean Dupont',
      email: 'jean.dupont@immogest.fr',
      role: 'owner',
      created_at: '2023-01-15',
      status: 'active',
    },
    {
      id: 'usr-3',
      name: 'Sophie Martin',
      email: 'sophie.martin@gmail.com',
      role: 'tenant',
      created_at: '2023-04-01',
      status: 'active',
    },
    {
      id: 'usr-4',
      name: 'Thomas Bernard',
      email: 'thomas.bernard@outlook.fr',
      role: 'tenant',
      created_at: '2023-06-15',
      status: 'active',
    },
  ];

  const auditLogs = [
    {
      id: 'log-1',
      action: 'PAYMENT_CONFIRMED',
      entity: 'Payment pay-2026-03-1 (780 €)',
      user: 'Jean Dupont (Bailleur)',
      time: 'Il y a 2 heures',
      status: 'success',
    },
    {
      id: 'log-2',
      action: 'MAINTENANCE_CREATED',
      entity: 'Ticket mnt-1 (Fuite lavabo)',
      user: 'Sophie Martin (Locataire)',
      time: 'Il y a 1 jour',
      status: 'info',
    },
    {
      id: 'log-3',
      action: 'RLS_SECURITY_CHECK',
      entity: '16 tables verified with active RLS',
      user: 'System Automated Sentinel',
      time: 'Il y a 3 jours',
      status: 'success',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-8 space-y-8">
      {/* En-tête Admin */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30 shadow-lg">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black tracking-tight text-white">
                Supervision Administrateur
              </h1>
              <span className="text-xs bg-purple-900/60 text-purple-300 border border-purple-700/50 px-2.5 py-0.5 rounded-full font-bold">
                Master Admin
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Console centrale de gouvernance de la plateforme ImmoGest
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/">
            <Button variant="outline" size="sm" className="text-xs bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white">
              Retour au site
            </Button>
          </Link>
          <Link href="/proprietaire">
            <Button size="sm" className="text-xs bg-purple-600 hover:bg-purple-700 text-white">
              Espace Bailleur
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* KPI Plateforme */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Utilisateurs Inscrits</span>
              <Users className="h-4 w-4 text-purple-400" />
            </div>
            <div className="text-3xl font-black text-white">4</div>
            <div className="text-[11px] text-slate-400">1 Admin • 1 Propriétaire • 2 Locataires</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Immeubles Gérés</span>
              <Building2 className="h-4 w-4 text-blue-400" />
            </div>
            <div className="text-3xl font-black text-white">{mockBuildings.length}</div>
            <div className="text-[11px] text-slate-400">{mockApartments.length} logements au total</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Sécurité RLS Supabase</span>
              <Lock className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-emerald-400">100% Actif</div>
            <div className="text-[11px] text-slate-400">16 tables cloisonnées</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Santé Infrastructure</span>
              <Activity className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-emerald-400">Opérationnel</div>
            <div className="text-[11px] text-slate-400">Next.js App Router • PWA Ready</div>
          </div>
        </div>

        {/* Tableau Utilisateurs & Rôles */}
        <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="h-4 w-4 text-purple-400" />
              <span>Gestion des Profils & Autorisations</span>
            </h2>
            <span className="text-xs text-slate-400">4 comptes actifs</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-900/60 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-y border-slate-700">
                <tr>
                  <th className="py-3 px-4">Utilisateur</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Rôle</th>
                  <th className="py-3 px-4">Date création</th>
                  <th className="py-3 px-4">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-750">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-750/50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-white">{u.name}</td>
                    <td className="py-3.5 px-4 text-slate-300 font-mono text-[11px]">{u.email}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                          u.role === 'admin'
                            ? 'bg-purple-900/60 text-purple-300 border border-purple-700'
                            : u.role === 'owner'
                            ? 'bg-blue-900/60 text-blue-300 border border-blue-700'
                            : 'bg-emerald-900/60 text-emerald-300 border border-emerald-700'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">{u.created_at}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Actif
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Journal d'audit et traçabilité */}
        <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Server className="h-4 w-4 text-purple-400" />
              <span>Journal d'Audit Système (Audit Logs)</span>
            </h2>
            <span className="text-xs text-slate-400">Temps réel</span>
          </div>

          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-750 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  <div>
                    <span className="font-mono font-bold text-purple-300 mr-2">[{log.action}]</span>
                    <span className="text-slate-200">{log.entity}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-slate-400 text-[11px]">
                  <span>Initié par : {log.user}</span>
                  <span>•</span>
                  <span>{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
