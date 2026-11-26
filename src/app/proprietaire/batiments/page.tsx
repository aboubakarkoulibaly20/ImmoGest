// src/app/proprietaire/batiments/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Building2,
  DoorClosed,
  DoorOpen,
  Key,
  Users,
  Wrench,
  X,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  AlertCircle,
  FileText,
  Plus,
  SlidersHorizontal,
  Home,
  MessageSquare
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  mockBuildings,
  mockFloors,
  mockApartments,
  mockTenants,
  mockLeases,
  mockPayments
} from '@/lib/mock-data';
import { Apartment, Building, Tenant, Lease } from '@/types';
import { formatCurrency, formatDate, getStatusBadge } from '@/lib/utils';

export default function BatimentsVisualizerPage() {
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>(mockBuildings[0].id);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeApartment, setActiveApartment] = useState<Apartment | null>(null);

  const currentBuilding = mockBuildings.find((b) => b.id === selectedBuildingId) || mockBuildings[0];

  // Étages du bâtiment actuel triés du plus haut au plus bas (vue architecturale naturelle)
  const buildingFloors = mockFloors
    .filter((f) => f.building_id === currentBuilding.id)
    .sort((a, b) => b.floor_number - a.floor_number);

  // Appartements du bâtiment actuel
  const buildingApartments = mockApartments.filter((a) => a.building_id === currentBuilding.id);

  // Filtrage selon le statut
  const filteredApartments = buildingApartments.filter((a) => {
    if (statusFilter === 'all') return true;
    return a.status === statusFilter;
  });

  // Calcul statistiques pour ce bâtiment
  const totalUnits = buildingApartments.length;
  const rentedUnits = buildingApartments.filter((a) => a.status === 'rented').length;
  const availableUnits = buildingApartments.filter((a) => a.status === 'available').length;
  const maintenanceUnits = buildingApartments.filter((a) => a.status === 'maintenance').length;

  // Récupérer le locataire et bail pour l'appartement sélectionné
  const getApartmentLease = (aptId: string): Lease | undefined => {
    return mockLeases.find((l) => l.apartment_id === aptId && l.status === 'active');
  };

  const getApartmentTenant = (aptId: string): Tenant | undefined => {
    const lease = getApartmentLease(aptId);
    if (!lease) return undefined;
    return mockTenants.find((t) => t.id === lease.tenant_id);
  };

  const activeLease = activeApartment ? getApartmentLease(activeApartment.id) : undefined;
  const activeTenant = activeApartment ? getApartmentTenant(activeApartment.id) : undefined;

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Visualiseur d'Immeubles & Portes
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Représentation graphique en grille interactive des étages et des appartements.
          </p>
        </div>

        {/* Sélecteur d'immeuble rapide */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {mockBuildings.map((b) => (
            <button
              key={b.id}
              onClick={() => setSelectedBuildingId(b.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                selectedBuildingId === b.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>{b.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Fiche Synthèse du Bâtiment Sélectionné */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
              <Image
                src={currentBuilding.image_url || ''}
                alt={currentBuilding.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="text-xs text-blue-600 font-bold uppercase tracking-wider">
                {currentBuilding.city} ({currentBuilding.postal_code})
              </div>
              <h2 className="text-lg font-bold text-slate-900">{currentBuilding.name}</h2>
              <p className="text-xs text-slate-500">{currentBuilding.address} • {currentBuilding.total_floors} étages</p>
            </div>
          </div>

          {/* Indicateurs clés du bâtiment */}
          <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
            <div className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div className="text-xs text-slate-400">Total</div>
              <div className="text-sm font-bold text-slate-900">{totalUnits} portes</div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-100 text-center">
              <div className="text-xs text-blue-600">Loués</div>
              <div className="text-sm font-bold text-blue-700">{rentedUnits}</div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-100 text-center">
              <div className="text-xs text-emerald-600">Disponibles</div>
              <div className="text-sm font-bold text-emerald-700">{availableUnits}</div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-100 text-center">
              <div className="text-xs text-amber-600">Travaux</div>
              <div className="text-sm font-bold text-amber-700">{maintenanceUnits}</div>
            </div>
          </div>
        </div>

        {/* Filtres de statut pour la grille */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
            <span>Filtrer la vue :</span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Toutes les portes ({totalUnits})
            </button>
            <button
              onClick={() => setStatusFilter('rented')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                statusFilter === 'rented'
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
              }`}
            >
              Loués ({rentedUnits})
            </button>
            <button
              onClick={() => setStatusFilter('available')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                statusFilter === 'available'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              Disponibles ({availableUnits})
            </button>
            <button
              onClick={() => setStatusFilter('maintenance')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                statusFilter === 'maintenance'
                  ? 'bg-amber-600 text-white'
                  : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
              }`}
            >
              En travaux ({maintenanceUnits})
            </button>
          </div>
        </div>
      </div>

      {/* Grille Architecturale par Étage */}
      <div className="space-y-4">
        {buildingFloors.map((floor) => {
          // Appartements de cet étage
          const floorApartments = filteredApartments.filter((a) => a.floor_id === floor.id);

          if (floorApartments.length === 0 && statusFilter !== 'all') {
            return null;
          }

          return (
            <div
              key={floor.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs"
            >
              {/* En-tête de l'étage */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                    {floor.floor_number === 0 ? 'RDC' : `R+${floor.floor_number}`}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{floor.label}</h3>
                    <span className="text-[11px] text-slate-400">
                      {floorApartments.length} appartement(s)
                    </span>
                  </div>
                </div>
              </div>

              {/* Grille des portes de l'étage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {floorApartments.map((apt) => {
                  const statusInfo = getStatusBadge(apt.status);
                  const tenant = getApartmentTenant(apt.id);
                  const isSelected = activeApartment?.id === apt.id;

                  // Styles dynamiques selon statut
                  const borderClasses = {
                    rented: 'border-blue-200 hover:border-blue-400 bg-blue-50/20',
                    available: 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/20',
                    maintenance: 'border-amber-200 hover:border-amber-400 bg-amber-50/20',
                  }[apt.status];

                  return (
                    <button
                      key={apt.id}
                      onClick={() => setActiveApartment(apt)}
                      className={`text-left p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md cursor-pointer relative ${borderClasses} ${
                        isSelected ? 'ring-2 ring-blue-600 shadow-md' : ''
                      }`}
                    >
                      {/* Porte + Statut */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5 font-bold text-sm text-slate-900">
                          <DoorClosed className="h-4 w-4 text-slate-500" />
                          <span>{apt.door_number}</span>
                        </div>
                        <Badge className={`text-[10px] px-2 py-0.5 ${statusInfo.color}`}>
                          {statusInfo.label}
                        </Badge>
                      </div>

                      {/* Type & Surface */}
                      <div className="text-xs text-slate-600 font-medium">
                        {apt.type} • {apt.surface_sqm} m²
                      </div>

                      {/* Locataire ou Loyer */}
                      <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-xs">
                        {apt.status === 'rented' && tenant ? (
                          <div className="truncate">
                            <span className="text-slate-400 text-[10px] block">Locataire :</span>
                            <span className="font-semibold text-slate-900 truncate block">
                              {tenant.first_name} {tenant.last_name}
                            </span>
                          </div>
                        ) : apt.status === 'available' ? (
                          <div>
                            <span className="text-emerald-600 text-[10px] font-bold block">Disponible</span>
                            <span className="font-semibold text-slate-900">
                              {formatCurrency(apt.rent_amount)}/m
                            </span>
                          </div>
                        ) : (
                          <div>
                            <span className="text-amber-600 text-[10px] font-bold block">Maintenance</span>
                            <span className="text-slate-500 text-xs">En cours</span>
                          </div>
                        )}

                        <div className="text-right">
                          <span className="text-xs font-bold text-slate-800">
                            {formatCurrency(apt.rent_amount + apt.charges_amount)}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal / Tiroir de consultation détaillée de la porte sélectionnée */}
      {activeApartment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            {/* Titre Modal */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                  <DoorClosed className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    Fiche {activeApartment.door_number}
                  </h3>
                  <span className="text-xs text-slate-500">
                    {currentBuilding.name} • {activeApartment.type}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setActiveApartment(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Statut & Prix */}
            <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 text-xs">
              <div>
                <span className="text-slate-400 block">Loyer + Charges :</span>
                <span className="font-black text-base text-slate-900">
                  {formatCurrency(activeApartment.rent_amount + activeApartment.charges_amount)}
                  <span className="text-xs font-normal text-slate-500">/mois</span>
                </span>
                <span className="text-[11px] text-slate-500 block">
                  (Loyer : {formatCurrency(activeApartment.rent_amount)} + {formatCurrency(activeApartment.charges_amount)} ch.)
                </span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block">Statut d'occupation :</span>
                <Badge className={getStatusBadge(activeApartment.status).color + ' mt-1'}>
                  {getStatusBadge(activeApartment.status).label}
                </Badge>
              </div>
            </div>

            {/* Détails du locataire si loué */}
            {activeApartment.status === 'rented' && activeTenant ? (
              <div className="space-y-3 p-4 rounded-xl border border-blue-100 bg-blue-50/30">
                <div className="text-xs font-bold text-blue-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-blue-600" />
                  <span>Locataire en place</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">
                      {activeTenant.first_name} {activeTenant.last_name}
                    </h4>
                    <p className="text-xs text-slate-500">{activeTenant.email}</p>
                    <p className="text-xs text-slate-500">{activeTenant.phone}</p>
                  </div>
                  <div className="text-right text-xs">
                    <span className="text-slate-400 block">Bail en cours :</span>
                    <span className="font-semibold text-slate-700">
                      Depuis le {formatDate(activeLease?.start_date)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Link href="/proprietaire/messages" className="flex-1">
                    <Button size="sm" variant="outline" className="w-full text-xs gap-1.5">
                      <MessageSquare className="h-3.5 w-3.5" />
                      Envoyer un message
                    </Button>
                  </Link>
                  <Link href="/proprietaire/finances" className="flex-1">
                    <Button size="sm" className="w-full text-xs bg-blue-600 text-white gap-1.5">
                      <FileText className="h-3.5 w-3.5" />
                      Voir quittances
                    </Button>
                  </Link>
                </div>
              </div>
            ) : activeApartment.status === 'available' ? (
              <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/40 text-center space-y-2">
                <div className="text-xs font-bold text-emerald-800">Logement vacant</div>
                <p className="text-xs text-emerald-700">
                  Cet appartement est visible sur le site public pour recevoir des candidatures.
                </p>
                <div className="flex gap-2 justify-center pt-2">
                  <Link href={`/appartements/${activeApartment.id}`}>
                    <Button size="sm" variant="outline" className="text-xs">
                      Voir l'annonce publique
                    </Button>
                  </Link>
                  <Link href="/proprietaire/locataires">
                    <Button size="sm" className="text-xs bg-emerald-600 text-white">
                      Attribuer un locataire
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl border border-amber-100 bg-amber-50/40 space-y-2">
                <div className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                  <Wrench className="h-4 w-4" />
                  <span>Travaux en cours</span>
                </div>
                <p className="text-xs text-amber-700">
                  Rafraîchissement des peintures et remise aux normes de la salle d'eau. Fin estimée sous 7 jours.
                </p>
              </div>
            )}

            {/* Actions générales */}
            <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveApartment(null)}
                className="text-xs"
              >
                Fermer
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
