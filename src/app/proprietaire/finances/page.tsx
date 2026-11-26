// src/app/proprietaire/finances/page.tsx
'use client';

import React, { useState } from 'react';
import {
  Wallet,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  Send,
  FileCheck,
  Search,
  Filter
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockPayments, mockTenants, mockLeases, mockApartments } from '@/lib/mock-data';
import { Payment } from '@/types';
import { formatCurrency, formatDate, getStatusBadge } from '@/lib/utils';

export default function ProprietaireFinancesPage() {
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [notification, setNotification] = useState<string | null>(null);

  // Marquer un paiement comme réglé
  const markAsPaid = (paymentId: string) => {
    setPayments((prev) =>
      prev.map((p) => {
        if (p.id === paymentId) {
          return {
            ...p,
            status: 'paid',
            paid_date: new Date().toISOString().split('T')[0],
            payment_method: 'transfer',
            receipt: {
              id: `rcp-gen-${Date.now()}`,
              payment_id: p.id,
              lease_id: p.lease_id,
              receipt_number: `QUIT-2026-03-${Math.floor(Math.random() * 900 + 100)}`,
              issue_date: new Date().toISOString().split('T')[0],
              amount_paid: p.amount,
            },
          };
        }
        return p;
      })
    );
    setNotification('Le règlement a été enregistré et la quittance de loyer a été générée avec succès.');
    setTimeout(() => setNotification(null), 4000);
  };

  const filteredPayments = payments.filter((p) => {
    if (selectedFilter === 'all') return true;
    return p.status === selectedFilter;
  });

  const totalPaid = payments.filter((p) => p.status === 'paid').reduce((acc, p) => acc + p.amount, 0);
  const totalPending = payments.filter((p) => p.status === 'pending').reduce((acc, p) => acc + p.amount, 0);
  const totalLate = payments.filter((p) => p.status === 'late').reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Finances & Suivi des Loyers
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Enregistrez les règlements, éditez les quittances et suivez les impayés.
          </p>
        </div>
      </div>

      {/* Notification Toast */}
      {notification && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in fade-in duration-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Synthèse Financière */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-emerald-200 bg-emerald-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-emerald-700 uppercase">
              Loyers Encaissés
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-emerald-800">
              {formatCurrency(totalPaid)}
            </div>
            <p className="text-xs text-emerald-600 mt-1">Quittances disponibles</p>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-amber-700 uppercase">
              En Attente d'échéance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-amber-800">
              {formatCurrency(totalPending)}
            </div>
            <p className="text-xs text-amber-600 mt-1">Échéance future</p>
          </CardContent>
        </Card>

        <Card className="border-rose-200 bg-rose-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-semibold text-rose-700 uppercase">
              Loyers en Retard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-rose-800">
              {formatCurrency(totalLate)}
            </div>
            <p className="text-xs text-rose-600 mt-1">Relance recommandée</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtres & Table des Règlements */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 gap-4">
          <CardTitle className="text-base font-bold">
            Historique des Échéances et Quittances
          </CardTitle>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                selectedFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setSelectedFilter('paid')}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                selectedFilter === 'paid' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              Payés
            </button>
            <button
              onClick={() => setSelectedFilter('late')}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                selectedFilter === 'late' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-700'
              }`}
            >
              En retard
            </button>
          </div>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] tracking-wider border-y border-slate-100">
                <tr>
                  <th className="py-3 px-4">Locataire & Porte</th>
                  <th className="py-3 px-4">Période</th>
                  <th className="py-3 px-4">Montant</th>
                  <th className="py-3 px-4">Échéance</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPayments.map((pay) => {
                  const tenant = mockTenants.find((t) => t.id === pay.tenant_id);
                  const lease = mockLeases.find((l) => l.id === pay.lease_id);
                  const apt = lease ? mockApartments.find((a) => a.id === lease.apartment_id) : undefined;
                  const statusInfo = getStatusBadge(pay.status);

                  return (
                    <tr key={pay.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">
                          {tenant ? `${tenant.first_name} ${tenant.last_name}` : 'Locataire'}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {apt?.door_number || 'Appartement'}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-700">
                        Mars 2026
                      </td>
                      <td className="py-3.5 px-4 font-black text-slate-900 text-sm">
                        {formatCurrency(pay.amount)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {formatDate(pay.due_date)}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge className={statusInfo.color}>
                          {statusInfo.label}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        {pay.status !== 'paid' ? (
                          <Button
                            size="sm"
                            onClick={() => markAsPaid(pay.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                            Valider reçu
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => alert(`Téléchargement de la quittance : ${pay.receipt?.receipt_number}`)}
                            className="text-xs h-8 text-blue-600 border-blue-200 hover:bg-blue-50"
                          >
                            <Download className="h-3.5 w-3.5 mr-1" />
                            Quittance PDF
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
