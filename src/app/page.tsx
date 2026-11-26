// src/app/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Building2,
  Key,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Clock,
  Sparkles,
  ArrowRight,
  Send
} from 'lucide-react';
import { PublicNavbar } from '@/components/public/navbar';
import { PublicFooter } from '@/components/public/footer';
import { ApartmentCard } from '@/components/public/apartment-card';
import { Button } from '@/components/ui/button';
import { mockApartments, mockBuildings } from '@/lib/mock-data';

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  // Enrichir les appartements avec leur immeuble
  const apartmentsWithBuilding = mockApartments.map((apt) => ({
    ...apt,
    building: mockBuildings.find((b) => b.id === apt.building_id),
  }));

  // Filtrer les appartements disponibles
  const availableApartments = apartmentsWithBuilding.filter((apt) => {
    const isAvailable = apt.status === 'available';
    const matchCity = selectedCity === 'all' || apt.building?.city.toLowerCase() === selectedCity.toLowerCase();
    const matchType = selectedType === 'all' || apt.type === selectedType;
    return isAvailable && matchCity && matchType;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-slate-50 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.08]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 border border-blue-200 text-blue-700 text-xs font-semibold shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Plateforme Immobilière & Gestion Locative Tout-en-un</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Trouvez votre logement, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
                gérez votre patrimoine en direct.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Une seule plateforme connectée pour les candidats locataires, les locataires résidents et les propriétaires bailleurs.
            </p>

            {/* Moteur de Recherche Rapide */}
            <div className="mt-8 p-3 sm:p-4 rounded-2xl bg-white shadow-xl shadow-slate-200/60 border border-slate-200 max-w-4xl mx-auto text-left">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Ville */}
                <div className="space-y-1">
                  <label htmlFor="search-city" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Localisation
                  </label>
                  <select
                    id="search-city"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full text-sm font-medium text-slate-800 bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">Toutes les villes (France)</option>
                    <option value="lyon">Lyon (69)</option>
                    <option value="paris">Paris (75)</option>
                  </select>
                </div>

                {/* Type de bien */}
                <div className="space-y-1">
                  <label htmlFor="search-type" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Type de bien
                  </label>
                  <select
                    id="search-type"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full text-sm font-medium text-slate-800 bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">Tous types</option>
                    <option value="Studio">Studio</option>
                    <option value="T2">T2 (2 pièces)</option>
                    <option value="T3">T3 (3 pièces)</option>
                    <option value="T4">T4 (4 pièces)</option>
                  </select>
                </div>

                {/* Bouton recherche */}
                <div className="flex items-end">
                  <Link href="/appartements" className="w-full">
                    <Button className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl gap-2 shadow-md shadow-blue-500/20">
                      <Search className="h-4 w-4" />
                      Explorer ({availableApartments.length} dispos)
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Quick counters */}
            <div className="pt-6 flex flex-wrap justify-center items-center gap-6 sm:gap-12 text-slate-600 text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Baux conformes & quittances automatiques</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Paiements sécurisés & traçabilité</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Suivi d'incidents & messagerie directe</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Appartements Disponibles */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                Opportunités de location
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Appartements actuellement disponibles
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Postulez en ligne et recevez une réponse rapide de nos gestionnaires.
              </p>
            </div>

            <Link href="/appartements">
              <Button variant="outline" className="gap-2">
                Voir toutes les annonces
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {availableApartments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableApartments.map((apt) => (
                <ApartmentCard key={apt.id} apartment={apt} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
              <Building2 className="h-10 w-10 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-600 font-medium">Aucun logement ne correspond à vos filtres actuels.</p>
              <Button
                variant="link"
                onClick={() => {
                  setSelectedCity('all');
                  setSelectedType('all');
                }}
                className="mt-2 text-blue-600"
              >
                Réinitialiser les filtres
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Section : L'écosystème 3-en-1 ImmoGest */}
      <section id="avantages" className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-blue-400 uppercase tracking-widest">
              Architecture Unifiée
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Un écosystème unique, trois espaces connectés
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Fini les tableurs éparpillés et les échanges perdus. ImmoGest réunit tous les acteurs autour des mêmes données en temps réel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Carte Propriétaire */}
            <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-8 flex flex-col justify-between hover:border-blue-500/50 transition-all duration-300">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
                  <Building2 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Espace Propriétaire</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Pilotez vos immeubles avec une vue matricielle par étage et porte. Suivez les encaissements, générez les quittances et gérez les réparations.
                </p>
                <ul className="space-y-2 text-xs text-slate-300 pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                    <span>Visualiseur interactif des portes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                    <span>Calcul automatique des rendements</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                    <span>Alertes loyers impayés en temps réel</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <Link href="/proprietaire">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Accéder à l'espace bailleur
                  </Button>
                </Link>
              </div>
            </div>

            {/* Carte Locataire */}
            <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-8 flex flex-col justify-between hover:border-emerald-500/50 transition-all duration-300">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
                  <Key className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Espace Locataire</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Consultez votre bail, téléchargez vos quittances officielles en 1 clic et signalez les moindres incidents avec photos à votre bailleur.
                </p>
                <ul className="space-y-2 text-xs text-slate-300 pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Téléchargement des quittances PDF</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Ticket d'incident & suivi réparation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Messagerie instantanée avec le propriétaire</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <Link href="/locataire">
                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                    Accéder à l'espace locataire
                  </Button>
                </Link>
              </div>
            </div>

            {/* Carte Plateforme & Admin */}
            <div className="rounded-2xl border border-slate-800 bg-slate-800/60 p-8 flex flex-col justify-between hover:border-purple-500/50 transition-all duration-300">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">Administration & Sécurité</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Supervision globale, gestion des accès et isolation stricte des données grâce au Row Level Security (RLS) PostgreSQL de Supabase.
                </p>
                <ul className="space-y-2 text-xs text-slate-300 pt-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-purple-400" />
                    <span>Isolation absolue des données par propriétaire</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-purple-400" />
                    <span>Application installable sur mobile (PWA)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-purple-400" />
                    <span>Journal d'audit et conformité RGPD</span>
                  </li>
                </ul>
              </div>
              <div className="pt-6">
                <Link href="/admin">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                    Superviser la plateforme
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
