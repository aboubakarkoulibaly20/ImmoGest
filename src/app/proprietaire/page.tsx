// src/app/proprietaire/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import {
  Building2,
  Wallet,
  Users,
  AlertTriangle,
  ArrowUpRight,
  Plus,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  mockBuildings,
  mockApartments,
  mockPayments,
  mockMaintenanceRequests,
  mockRentalInquiries,
  mockTenants
} from '@/lib/mock-data';
import { formatCurrency, formatDate, getStatusBadge } from '@/lib/utils';

export default function ProprietaireDashboardPage() {
  const totalApartments = mockApartments.length;
  const rentedCount = mockApartments.filter((a) => a.status === 'rented').length;
  const availableCount = mockApartments.filter((a) => a.status === 'available').length;
  const maintenanceCount = mockApartments.filter((a) => a.status === 'maintenance').length;
  const occupancyRate = Math.round((rentedCount / totalApartments) * 100);

  // Calcul financier du mois en cours
  const marchPayments = mockPayments.filter((p) => p.period_month === 3 && p.period_year === 2026);
  const totalExpected = marchPayments.reduce((acc, p) => acc + p.amount, 0);
  const totalCollected = marchPayments
    .filter((p) => p.status === 'paid')
    .reduce((acc, p) => acc + p.amount, 0);
  const latePayments = marchPayments.filter((p) => p.status === 'late');

  return (
    <div className="space-y-6">
      {/* En-tête de bienvenue & Actions rapides */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Tableau de bord de gestion
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Supervision de votre portefeuille immobilier pour Mars 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link href="/proprietaire/batiments">
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-sm text-xs h-9">
              <Building2 className="h-4 w-4" />
              Visualiseur des Portes
            </Button>
          </Link>
          <Link href="/proprietaire/locataires">
            <Button variant="outline" className="gap-2 text-xs h-9">
              <Plus className="h-3.5 w-3.5" />
              Nouveau Bail
            </Button>
          </Link>
        </div>
      </div>

      {/* Alerte impayé prioritaire si applicable */}
      {latePayments.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-rose-900">
                1 loyer en retard de paiement (Mars 2026)
              </h2>
              <p className="text-xs text-rose-700">
                Appartement Porte 11 (Thomas Bernard) - Montant dû : {formatCurrency(latePayments[0].amount)}
              </p>
            </div>
          </div>
          <Link href="/proprietaire/finances">
            <Button size="sm" className="bg-rose-600 hover:bg-rose-700 text-white text-xs whitespace-nowrap">
              Gérer la relance
            </Button>
          </Link>
        </div>
      )}

      {/* Cartes KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 : Loyers encaissés */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Loyers perçus (Mars)
            </CardTitle>
            <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Wallet className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-slate-900">
              {formatCurrency(totalCollected)}
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
              <span>Attendu : {formatCurrency(totalExpected)}</span>
              <span className="font-semibold text-emerald-600">
                {Math.round((totalCollected / totalExpected) * 100)}% encaissé
              </span>
            </div>
          </CardContent>
        </Card>

        {/* KPI 2 : Taux d'occupation */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Taux d'occupation
            </CardTitle>
            <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <TrendingUp className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-slate-900">
              {occupancyRate}%
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
              <span className="text-blue-600 font-semibold">{rentedCount} loués</span>
              <span>•</span>
              <span className="text-emerald-600 font-semibold">{availableCount} vacants</span>
              <span>•</span>
              <span className="text-amber-600 font-semibold">{maintenanceCount} travaux</span>
            </div>
          </CardContent>
        </Card>

        {/* KPI 3 : Patrimoine géré */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Patrimoine géré
            </CardTitle>
            <div className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Building2 className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-slate-900">
              {mockBuildings.length} Immeubles
            </div>
            <div className="text-xs text-slate-500 mt-2">
              Total de <strong>{totalApartments} logements</strong> (Lyon & Paris)
            </div>
          </CardContent>
        </Card>

        {/* KPI 4 : Réclamations en cours */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Tickets d'intervention
            </CardTitle>
            <div className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-black text-slate-900">
              {mockMaintenanceRequests.length} actifs
            </div>
            <div className="text-xs text-slate-500 mt-2">
              1 plomberie urgente • 1 électricité
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grille Contenu : 2 Colonnes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne Gauche (2 cols) : Suivi des règlements du mois */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-bold">Règlements de loyer (Mars 2026)</CardTitle>
                <p className="text-xs text-slate-500 mt-0.5">Suivi en direct des encaissements par locataire</p>
              </div>
              <Link href="/proprietaire/finances">
                <Button variant="ghost" size="sm" className="text-xs text-blue-600 gap-1">
                  Voir tout
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-slate-100">
                {marchPayments.map((pay) => {
                  const statusInfo = getStatusBadge(pay.status);
                  const tenant = mockTenants.find((t) => t.id === pay.tenant_id);

                  return (
                    <div key={pay.id} className="py-3.5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs shrink-0">
                          {tenant ? tenant.first_name[0] + tenant.last_name[0] : 'LOC'}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {tenant ? `${tenant.first_name} ${tenant.last_name}` : 'Locataire'}
                          </div>
                          <div className="text-xs text-slate-400">
                            Échéance : {formatDate(pay.due_date)} {pay.paid_date ? `• Réglé le ${formatDate(pay.paid_date)}` : ''}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-right">
                        <div>
                          <div className="text-sm font-bold text-slate-900">
                            {formatCurrency(pay.amount)}
                          </div>
                          <div className="text-[11px] text-slate-400 capitalize">
                            {pay.payment_method ? `Via ${pay.payment_method}` : 'Non spécifié'}
                          </div>
                        </div>
                        <Badge className={statusInfo.color}>
                          {statusInfo.label}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Candidatures en attente provenant du site public */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-bold">Candidatures reçues (Site public)</CardTitle>
                <p className="text-xs text-slate-500 mt-0.5">Demandes de visite transmises depuis la vitrine web</p>
              </div>
              <Badge variant="secondary" className="text-xs">
                {mockRentalInquiries.length} nouvelle(s)
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockRentalInquiries.map((inq) => {
                  const apt = mockApartments.find((a) => a.id === inq.apartment_id);
                  return (
                    <div
                      key={inq.id}
                      className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-slate-900">{inq.candidate_name}</span>
                          <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md font-medium">
                            {apt?.door_number} ({apt?.type})
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2 italic">
                          "{inq.message}"
                        </p>
                        <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-2">
                          <span>Revenus : {inq.monthly_income ? `${inq.monthly_income} €/mois` : 'N/C'}</span>
                          <span>•</span>
                          <span>Contact : {inq.candidate_phone || inq.candidate_email}</span>
                        </div>
                      </div>

                      <Button size="sm" variant="outline" className="text-xs self-start sm:self-auto shrink-0">
                        Étudier le dossier
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Colonne Droite (1 col) : Incidents & Raccourci vers les portes */}
        <div className="space-y-6">
          {/* Raccourci Visualiseur */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-900 text-white space-y-4 shadow-lg shadow-indigo-950/20">
            <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-300">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Visualiseur des Immeubles</h3>
              <p className="text-xs text-blue-200 mt-1 leading-relaxed">
                Représentation interactive en grille 2D de tous vos étages et de chaque porte avec statut temps réel.
              </p>
            </div>
            <Link href="/proprietaire/batiments" className="block">
              <Button className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold text-xs h-10">
                Ouvrir la vue interactive
              </Button>
            </Link>
          </div>

          {/* Incidents en cours */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-bold flex items-center justify-between">
                <span>Tickets de réparation</span>
                <span className="text-xs font-normal text-slate-500">2 réclamations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockMaintenanceRequests.map((req) => (
                  <div key={req.id} className="p-3 rounded-xl border border-slate-200/80 bg-white space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 truncate max-w-[180px]">
                        {req.title}
                      </span>
                      <Badge variant={req.priority === 'high' ? 'destructive' : 'warning'} className="text-[10px]">
                        {req.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {req.description}
                    </p>
                    <div className="text-[11px] text-blue-600 font-medium pt-1">
                      Statut : {req.status === 'in_progress' ? 'Intervention programmée' : 'À traiter'}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
