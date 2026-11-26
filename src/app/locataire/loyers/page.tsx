// src/app/locataire/loyers/page.tsx
'use client';

import React from 'react';
import {
  FileText,
  Download,
  CheckCircle2,
  Clock,
  CreditCard,
  Building2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockPayments } from '@/lib/mock-data';
import { formatCurrency, formatDate, getStatusBadge } from '@/lib/utils';

export default function LocataireLoyersPage() {
  // Filtrer les paiements concernant Sophie Martin (tnt-1)
  const tenantPayments = mockPayments.filter((p) => p.tenant_id === 'tnt-1');

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Mes Loyers & Quittances
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Consultez vos historiques de paiements et téléchargez vos quittances de loyer officielles.
          </p>
        </div>
      </div>

      {/* Relevé d'identité bancaire pour virement */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5 mb-1">
            <Building2 className="h-4 w-4 text-emerald-600" />
            <span>Coordonnées de règlement de votre loyer</span>
          </div>
          <p className="text-xs text-slate-500">
            Titulaire du compte : <strong>Horizon Immobilier - Jean Dupont</strong>
          </p>
          <div className="mt-2 font-mono text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200 inline-block text-slate-800">
            IBAN : FR76 3000 4000 5000 6000 7000 123 • BIC : BNPAFRPP
          </div>
        </div>

        <div className="text-xs text-slate-500 space-y-1 md:text-right">
          <div>Échéance : <strong>Le 5 de chaque mois</strong></div>
          <div>Montant total : <strong>780,00 € charges comprises</strong></div>
        </div>
      </div>

      {/* Tableau des échéances et quittances */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-bold">
            Historique des Quittances de Loyer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] tracking-wider border-y border-slate-100">
                <tr>
                  <th className="py-3 px-4">Période</th>
                  <th className="py-3 px-4">Montant payé</th>
                  <th className="py-3 px-4">Date de règlement</th>
                  <th className="py-3 px-4">Statut</th>
                  <th className="py-3 px-4 text-right">Quittance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tenantPayments.map((pay) => {
                  const statusInfo = getStatusBadge(pay.status);

                  return (
                    <tr key={pay.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        {pay.period_month === 3 ? 'Mars 2026' : 'Avril 2026'}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 text-sm">
                        {formatCurrency(pay.amount)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {pay.paid_date ? formatDate(pay.paid_date) : `Échéance le ${formatDate(pay.due_date)}`}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge className={statusInfo.color}>
                          {statusInfo.label}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {pay.status === 'paid' && pay.receipt ? (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => alert(`Téléchargement de votre quittance : ${pay.receipt?.receipt_number}`)}
                            className="text-xs h-8 text-emerald-700 border-emerald-200 hover:bg-emerald-50 gap-1.5"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>PDF ({pay.receipt.receipt_number})</span>
                          </Button>
                        ) : (
                          <span className="text-slate-400 italic text-[11px]">
                            En attente de paiement
                          </span>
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
