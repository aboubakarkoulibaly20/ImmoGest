// src/app/proprietaire/locataires/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Users,
  Search,
  Plus,
  Mail,
  Phone,
  FileText,
  Calendar,
  CheckCircle2,
  Building2,
  DoorClosed,
  Eye,
  ShieldCheck
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockTenants, mockLeases, mockApartments, mockBuildings } from '@/lib/mock-data';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function ProprietaireLocatairesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const enrichedTenants = mockTenants.map((tenant) => {
    const lease = mockLeases.find((l) => l.tenant_id === tenant.id);
    const apartment = lease ? mockApartments.find((a) => a.id === lease.apartment_id) : undefined;
    const building = apartment ? mockBuildings.find((b) => b.id === apartment.building_id) : undefined;
    return {
      ...tenant,
      lease,
      apartment,
      building,
    };
  });

  const filtered = enrichedTenants.filter((t) => {
    const full = `${t.first_name} ${t.last_name} ${t.email} ${t.phone} ${t.apartment?.door_number}`.toLowerCase();
    return full.includes(searchQuery.toLowerCase());
  });

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Locataires & Baux Locatifs
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Gérez les dossiers locataires, contrats de location et coordonnées.
          </p>
        </div>

        <Button className="gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs h-9">
          <Plus className="h-4 w-4" />
          Nouveau Locataire / Bail
        </Button>
      </div>

      {/* Barre de recherche */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-3">
        <Search className="h-4 w-4 text-slate-400 shrink-0" />
        <Input
          placeholder="Rechercher par nom, email, téléphone ou porte..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border-0 shadow-none focus-visible:ring-0 p-0 text-xs sm:text-sm h-8"
        />
      </div>

      {/* Liste des locataires */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((tenant) => (
          <Card key={tenant.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                  {tenant.first_name[0]}{tenant.last_name[0]}
                </div>
                <div>
                  <CardTitle className="text-base font-bold">
                    {tenant.first_name} {tenant.last_name}
                  </CardTitle>
                  <span className="text-xs text-slate-400">
                    Locataire actif
                  </span>
                </div>
              </div>
              <Badge variant="success" className="text-[10px]">
                À jour
              </Badge>
            </CardHeader>

            <CardContent className="space-y-4 text-xs">
              {/* Infos Appartement & Bâtiment */}
              {tenant.apartment && (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <DoorClosed className="h-4 w-4 text-blue-600" />
                    <span>{tenant.apartment.door_number} ({tenant.apartment.type})</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {tenant.building?.name} • {tenant.building?.city}
                  </div>
                  <div className="text-[11px] text-slate-700 font-semibold pt-1">
                    Loyer : {formatCurrency(tenant.apartment.rent_amount + tenant.apartment.charges_amount)}/mois
                  </div>
                </div>
              )}

              {/* Coordonnées */}
              <div className="space-y-1.5 text-slate-600">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  <span className="truncate">{tenant.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  <span>{tenant.phone}</span>
                </div>
                {tenant.emergency_contact && (
                  <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                    <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
                    <span className="truncate">Contact urgence : {tenant.emergency_contact}</span>
                  </div>
                )}
              </div>

              {/* Période du bail */}
              {tenant.lease && (
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Bail du {formatDate(tenant.lease.start_date)}</span>
                  <span>au {formatDate(tenant.lease.end_date)}</span>
                </div>
              )}

              {/* Actions */}
              <div className="pt-2 flex items-center gap-2">
                <Link href="/proprietaire/messages" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    Contacter
                  </Button>
                </Link>
                <Link href="/proprietaire/finances" className="flex-1">
                  <Button size="sm" className="w-full text-xs bg-blue-600 text-white">
                    Quittances
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
