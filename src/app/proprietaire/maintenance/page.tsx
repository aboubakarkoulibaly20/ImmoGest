// src/app/proprietaire/maintenance/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MessageSquare,
  DoorClosed,
  Phone,
  User,
  Camera
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockMaintenanceRequests, mockApartments, mockTenants } from '@/lib/mock-data';
import { MaintenanceRequest } from '@/types';
import { formatDate, getStatusBadge } from '@/lib/utils';

export default function ProprietaireMaintenancePage() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>(mockMaintenanceRequests);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const updateStatus = (id: string, newStatus: MaintenanceRequest['status']) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  const filtered = requests.filter((r) => {
    if (statusFilter === 'all') return true;
    return r.status === statusFilter;
  });

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Maintenance & Incidents
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Traitez les demandes de réparation signalées par vos locataires.
          </p>
        </div>
      </div>

      {/* Filtres de statut */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            statusFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Tous les tickets ({requests.length})
        </button>
        <button
          onClick={() => setStatusFilter('in_progress')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            statusFilter === 'in_progress' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          En cours d'intervention
        </button>
        <button
          onClick={() => setStatusFilter('reported')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            statusFilter === 'reported' ? 'bg-amber-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Nouveaux signalements
        </button>
        <button
          onClick={() => setStatusFilter('resolved')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            statusFilter === 'resolved' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
          }`}
        >
          Résolus
        </button>
      </div>

      {/* Liste des tickets de maintenance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((req) => {
          const apt = mockApartments.find((a) => a.id === req.apartment_id);
          const tenant = mockTenants.find((t) => t.id === req.tenant_id);
          const statusInfo = getStatusBadge(req.status);

          return (
            <Card key={req.id} className="overflow-hidden">
              <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs">
                    <Wrench className="h-4 w-4" />
                  </div>
                  <div>
                    <CardTitle className="text-sm font-bold text-slate-900">
                      {req.title}
                    </CardTitle>
                    <span className="text-[11px] text-slate-400">
                      Signalé le {formatDate(req.created_at)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <Badge variant={req.priority === 'high' ? 'destructive' : 'warning'} className="text-[10px]">
                    {req.priority}
                  </Badge>
                  <Badge className={`text-[10px] ${statusInfo.color}`}>
                    {statusInfo.label}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="pt-4 space-y-4 text-xs">
                {/* Description du problème */}
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {req.description}
                </p>

                {/* Photo jointe */}
                {req.photos && req.photos.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                      <Camera className="h-3.5 w-3.5" />
                      Photo jointe par le locataire
                    </span>
                    <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-slate-100">
                      <Image src={req.photos[0]} alt="Incident" fill className="object-cover" />
                    </div>
                  </div>
                )}

                {/* Localisation & Locataire */}
                <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl border border-slate-100 bg-slate-50/50">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Logement :</span>
                    <span className="font-bold text-slate-900">{apt?.door_number} ({apt?.type})</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Locataire :</span>
                    <span className="font-semibold text-slate-800">{tenant?.first_name} {tenant?.last_name}</span>
                  </div>
                </div>

                {/* Notes d'intervention */}
                {req.resolution_notes && (
                  <div className="p-2.5 rounded-xl bg-blue-50/50 border border-blue-100 text-blue-900">
                    <span className="font-bold text-[11px] block">Suivi intervention :</span>
                    <span>{req.resolution_notes}</span>
                  </div>
                )}

                {/* Changement de statut */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-500 font-medium">Modifier le statut :</div>
                  <div className="flex gap-1.5">
                    {req.status !== 'in_progress' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateStatus(req.id, 'in_progress')}
                        className="text-xs h-8"
                      >
                        En cours
                      </Button>
                    )}
                    {req.status !== 'resolved' && (
                      <Button
                        size="sm"
                        onClick={() => updateStatus(req.id, 'resolved')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs h-8"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                        Résolu
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
