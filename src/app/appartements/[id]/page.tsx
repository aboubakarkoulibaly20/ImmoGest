// src/app/appartements/[id]/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  CheckCircle2,
  ShieldCheck,
  Send,
  Calendar,
  Building2,
  Euro
} from 'lucide-react';
import { PublicNavbar } from '@/components/public/navbar';
import { PublicFooter } from '@/components/public/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockApartments, mockBuildings } from '@/lib/mock-data';
import { formatCurrency, getStatusBadge } from '@/lib/utils';

export default function ApartmentDetailPage() {
  const params = useParams();
  const apartmentId = params.id as string;

  const apartment = mockApartments.find((a) => a.id === apartmentId) || mockApartments[0];
  const building = mockBuildings.find((b) => b.id === apartment.building_id);

  // Formulaire de candidature
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [candidateIncome, setCandidateIncome] = useState('');
  const [moveInDate, setMoveInDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const statusBadge = getStatusBadge(apartment.status);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <PublicNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* Navigation retour */}
        <Link
          href="/appartements"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-600 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux offres disponibles
        </Link>

        {/* Titre & En-tête */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className={statusBadge.color}>
                {statusBadge.label}
              </Badge>
              <span className="text-xs text-slate-500 font-medium">
                {building?.name} • {apartment.door_number}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Appartement {apartment.type} - {apartment.surface_sqm} m²
            </h1>
            <p className="flex items-center gap-1.5 text-sm text-slate-500 mt-1">
              <MapPin className="h-4 w-4 text-blue-500 shrink-0" />
              <span>{building?.address}, {building?.postal_code} {building?.city}</span>
            </p>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs md:text-right">
            <div className="text-2xl font-black text-slate-900">
              {formatCurrency(apartment.rent_amount)}
              <span className="text-xs font-normal text-slate-500"> /mois</span>
            </div>
            <div className="text-xs text-slate-500">
              Charges comprises (+{formatCurrency(apartment.charges_amount)}/mois)
            </div>
          </div>
        </div>

        {/* Grille Principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne Gauche : Photos & Détails */}
          <div className="lg:col-span-2 space-y-8">
            {/* Galerie d'images */}
            <div className="space-y-3">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-200 shadow-sm">
                <Image
                  src={apartment.images?.[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'}
                  alt={`Appartement ${apartment.door_number}`}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              {apartment.images && apartment.images.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {apartment.images.map((img, i) => (
                    <div key={i} className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-100">
                      <Image src={img} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Caractéristiques Clés */}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 p-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs text-center">
              <div className="p-3 rounded-xl bg-slate-50">
                <Maximize2 className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                <div className="text-xs text-slate-500 font-medium">Surface</div>
                <div className="text-sm font-bold text-slate-900">{apartment.surface_sqm} m²</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <Bed className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                <div className="text-xs text-slate-500 font-medium">Chambre(s)</div>
                <div className="text-sm font-bold text-slate-900">{apartment.bedrooms}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <Bath className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                <div className="text-xs text-slate-500 font-medium">Salle de bain</div>
                <div className="text-sm font-bold text-slate-900">{apartment.bathrooms}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 col-span-3 sm:col-span-1">
                <Euro className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                <div className="text-xs text-slate-500 font-medium">Dépôt garantie</div>
                <div className="text-sm font-bold text-slate-900">{formatCurrency(apartment.deposit_amount)}</div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Description du logement</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                {apartment.description ||
                  'Ce logement bénéficie d\'une excellente luminosité et d\'une distribution optimale des pièces. Entièrement rénové avec des matériaux de qualité et conforme aux normes d\'isolation thermique et phonique.'}
              </p>

              {/* Équipements de l'appartement */}
              {apartment.amenities && apartment.amenities.length > 0 && (
                <div className="pt-4 border-t border-slate-100">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                    Équipements & Prestations
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {apartment.amenities.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Infos sur l'immeuble */}
            {building && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-blue-600" />
                  <span>L'immeuble : {building.name}</span>
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {building.description}
                </p>
                {building.amenities && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {building.amenities.map((a, i) => (
                      <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                        {a}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Colonne Droite : Formulaire de Candidature */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-200/50 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Postuler pour ce bien</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Déposez votre dossier de candidature. Le propriétaire vous contactera sous 24h à 48h.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-in zoom-in-95 duration-200">
                  <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-emerald-900">Candidature envoyée !</h4>
                  <p className="text-xs text-emerald-700 leading-relaxed">
                    Merci <strong>{candidateName}</strong>. Votre dossier a été enregistré dans le système ImmoGest. Vous recevrez une confirmation à <em>{candidateEmail}</em>.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                    className="text-xs mt-2"
                  >
                    Nouvelle demande
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Nom complet *</label>
                    <Input
                      required
                      placeholder="ex: Jean Dupond"
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Adresse email *</label>
                    <Input
                      required
                      type="email"
                      placeholder="jean.dupond@gmail.com"
                      value={candidateEmail}
                      onChange={(e) => setCandidateEmail(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Téléphone *</label>
                    <Input
                      required
                      type="tel"
                      placeholder="06 12 34 56 78"
                      value={candidatePhone}
                      onChange={(e) => setCandidatePhone(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Revenus nets (€)</label>
                      <Input
                        type="number"
                        placeholder="ex: 2800"
                        value={candidateIncome}
                        onChange={(e) => setCandidateIncome(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Date d'emménagement</label>
                      <Input
                        type="date"
                        value={moveInDate}
                        onChange={(e) => setMoveInDate(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Message au gestionnaire</label>
                    <textarea
                      rows={3}
                      className="w-full text-xs text-slate-800 bg-white rounded-xl p-3 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Précisez votre situation professionnelle, vos garants ou vos créneaux de visite..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 gap-2 shadow-md shadow-blue-500/20">
                    <Send className="h-4 w-4" />
                    Envoyer ma candidature
                  </Button>

                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400 justify-center pt-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Données chiffrées & transmises directement</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
