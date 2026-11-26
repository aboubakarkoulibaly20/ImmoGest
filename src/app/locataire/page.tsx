// src/app/locataire/page.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Home,
  CheckCircle2,
  Calendar,
  Download,
  AlertTriangle,
  MessageSquare,
  FileText,
  Phone,
  Mail,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockApartments, mockBuildings, mockLeases, mockPayments, mockDemoUsers } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function LocataireHomePage() {
  const apartment = mockApartments[0]; // Apt 101 - Sophie Martin
  const building = mockBuildings[0];
  const lease = mockLeases[0];
  const latestPayment = mockPayments[0]; // Mars 2026 - Paid

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Bonjour Sophie 👋
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Bienvenue sur votre espace résident ImmoGest.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/locataire/reclamation">
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
              Signaler un incident
            </Button>
          </Link>
          <Link href="/locataire/loyers">
            <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs">
              <FileText className="h-3.5 w-3.5" />
              Mes quittances
            </Button>
          </Link>
        </div>
      </div>

      {/* Bannière Statut Loyer du Mois */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0">
            <CheckCircle2 className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-100 uppercase tracking-wider block">
              Loyer de Mars 2026
            </span>
            <div className="text-xl sm:text-2xl font-black">
              Loyer à jour ({formatCurrency(latestPayment.amount)})
            </div>
            <p className="text-xs text-emerald-100 mt-0.5">
              Règlement validé le {formatDate(latestPayment.paid_date)}. Quittance disponible au téléchargement.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Button
            size="sm"
            onClick={() => alert('Téléchargement de la quittance QUIT-2026-03-001')}
            className="bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-bold shadow-sm"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Télécharger Quittance (PDF)
          </Button>
        </div>
      </div>

      {/* Grille 2 Colonnes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne Gauche : Détails du Logement & Bail */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-base font-bold">Mon Appartement</CardTitle>
                <p className="text-xs text-slate-500">Informations contractuelles de votre bail de location</p>
              </div>
              <Badge variant="success" className="text-xs">
                Bail Actif
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative aspect-[16/10] sm:w-48 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                  <Image
                    src={apartment.images?.[0] || ''}
                    alt="Mon logement"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-2 text-xs flex-1">
                  <div className="font-bold text-sm text-slate-900">
                    {apartment.door_number} • {apartment.type} ({apartment.surface_sqm} m²)
                  </div>
                  <div className="text-slate-500">
                    {building.name} • {building.address}, {building.postal_code} {building.city}
                  </div>
                  <div className="pt-2 grid grid-cols-2 gap-2 text-slate-700">
                    <div className="p-2 rounded-lg bg-slate-50">
                      <span className="text-[10px] text-slate-400 block">Loyer net :</span>
                      <span className="font-bold">{formatCurrency(apartment.rent_amount)}</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50">
                      <span className="text-[10px] text-slate-400 block">Charges mensuelles :</span>
                      <span className="font-bold">{formatCurrency(apartment.charges_amount)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block text-[11px]">Début du bail :</span>
                  <span className="font-semibold text-slate-800">{formatDate(lease.start_date)}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Échéance mensuelle :</span>
                  <span className="font-semibold text-slate-800">Le {lease.payment_day} du mois</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Dépôt versé :</span>
                  <span className="font-semibold text-slate-800">{formatCurrency(lease.deposit_amount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Incident en cours */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base font-bold">Réclamation en cours de traitement</CardTitle>
              <Badge variant="secondary" className="text-xs">1 ticket</Badge>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">Fuite sous le lavabo de la salle d'eau</span>
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">Intervention en cours</Badge>
                </div>
                <p className="text-slate-600">
                  Le propriétaire a mandaté un plombier. Rendez-vous confirmé pour ce mercredi à 14h00.
                </p>
                <div className="pt-2 flex justify-end">
                  <Link href="/locataire/messages">
                    <Button variant="ghost" size="sm" className="text-xs text-blue-600 gap-1">
                      <MessageSquare className="h-3.5 w-3.5" />
                      Échanger avec le bailleur
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Colonne Droite : Contacts Bailleur & Urgences */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold">Votre Bailleur</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                  JD
                </div>
                <div>
                  <div className="font-bold text-slate-900">M. Jean Dupont</div>
                  <div className="text-slate-400">Cabinet Horizon Immobilier</div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 text-slate-600">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <span>+33 6 12 34 56 78</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  <span>jean.dupont@immogest.fr</span>
                </div>
              </div>

              <div className="pt-2">
                <Link href="/locataire/messages" className="block">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs">
                    <MessageSquare className="h-3.5 w-3.5 mr-1.5" />
                    Envoyer un message
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Numéros d'urgence */}
          <Card className="bg-slate-900 text-white border-slate-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-rose-400" />
                <span>Urgences Logement</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between items-center py-1 border-b border-slate-800">
                <span>Pompiers (Incendie/Secours) :</span>
                <span className="font-bold text-white">18</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-800">
                <span>Urgence Sécurité Gaz (GRDF) :</span>
                <span className="font-bold text-white">0 800 47 33 33</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Urgence Électricité (Enedis) :</span>
                <span className="font-bold text-white">09 72 67 50 XX</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
