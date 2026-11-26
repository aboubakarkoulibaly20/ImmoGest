// src/app/locataire/reclamation/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Wrench,
  AlertTriangle,
  Camera,
  Send,
  CheckCircle2,
  Clock,
  Plus
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockMaintenanceRequests } from '@/lib/mock-data';
import { MaintenanceRequest } from '@/types';
import { formatDate, getStatusBadge } from '@/lib/utils';

export default function LocataireReclamationPage() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>(
    mockMaintenanceRequests.filter((r) => r.tenant_id === 'tnt-1')
  );

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MaintenanceRequest['category']>('plumbing');
  const [priority, setPriority] = useState<MaintenanceRequest['priority']>('medium');
  const [description, setDescription] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newTicket: MaintenanceRequest = {
      id: `mnt-${Date.now()}`,
      apartment_id: 'apt-101',
      tenant_id: 'tnt-1',
      owner_id: 'usr-owner-1',
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      status: 'reported',
      photos: [
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80'
      ],
      created_at: new Date().toISOString(),
    };

    setRequests((prev) => [newTicket, ...prev]);
    setTitle('');
    setDescription('');
    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 5000);
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Signaler un Incident ou une Réclamation
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Déclarez un problème technique dans votre logement pour une intervention rapide du bailleur.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne Gauche : Formulaire de déclaration */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Wrench className="h-4 w-4 text-emerald-600" />
                <span>Nouveau Signalement</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {successMessage && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Votre demande a bien été transmise à votre bailleur.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Objet de la panne / incident *</label>
                  <Input
                    required
                    placeholder="ex: Robinet qui goutte, volet bloqué..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="incident-category" className="font-semibold text-slate-700">Catégorie</label>
                  <select
                    id="incident-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as MaintenanceRequest['category'])}
                    className="w-full text-xs text-slate-800 bg-white rounded-xl px-3 py-2 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="plumbing">Plomberie / Fuite</option>
                    <option value="electrical">Électricité / Éclairage</option>
                    <option value="heating">Chauffage / Eau chaude</option>
                    <option value="locksmith">Serrurerie / Porte / Clés</option>
                    <option value="other">Autre problème</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="incident-priority" className="font-semibold text-slate-700">Niveau d'urgence</label>
                  <select
                    id="incident-priority"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as MaintenanceRequest['priority'])}
                    className="w-full text-xs text-slate-800 bg-white rounded-xl px-3 py-2 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="low">Faible (gêne mineure)</option>
                    <option value="medium">Moyen (à traiter dans la semaine)</option>
                    <option value="high">Élevé (intervention rapide souhaitée)</option>
                    <option value="urgent">Urgent (fuite d'eau active / danger)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Description détaillée *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Décrivez précisément l'origine du problème, son emplacement et vos disponibilités..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full text-xs text-slate-800 bg-white rounded-xl p-3 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="p-3 rounded-xl border border-dashed border-slate-300 text-center text-slate-500 cursor-pointer hover:bg-slate-50 transition-colors">
                  <Camera className="h-5 w-5 mx-auto mb-1 text-slate-400" />
                  <span className="text-[11px] block font-medium">Ajouter des photos du problème</span>
                  <span className="text-[10px] text-slate-400">JPG, PNG jusqu'à 10 Mo</span>
                </div>

                <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold gap-2">
                  <Send className="h-4 w-4" />
                  Transmettre le signalement
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Colonne Droite : Historique des réclamations */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold">
                Mes Signalements & Suivi d'Intervention
              </CardTitle>
            </CardHeader>
            <CardContent>
              {requests.length > 0 ? (
                <div className="space-y-4">
                  {requests.map((req) => {
                    const statusInfo = getStatusBadge(req.status);

                    return (
                      <div
                        key={req.id}
                        className="p-4 rounded-xl border border-slate-200/80 bg-white shadow-xs space-y-3 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-sm text-slate-900">{req.title}</h4>
                          <Badge className={statusInfo.color}>
                            {statusInfo.label}
                          </Badge>
                        </div>

                        <p className="text-slate-600 leading-relaxed">
                          {req.description}
                        </p>

                        {req.photos && req.photos.length > 0 && (
                          <div className="relative aspect-[16/9] max-w-sm rounded-xl overflow-hidden bg-slate-100">
                            <Image src={req.photos[0]} alt="Incident" fill className="object-cover" />
                          </div>
                        )}

                        {req.resolution_notes && (
                          <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-blue-900">
                            <span className="font-bold block text-[11px]">Réponse du propriétaire :</span>
                            <span>{req.resolution_notes}</span>
                          </div>
                        )}

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                          <span>Déclaré le {formatDate(req.created_at)}</span>
                          <span className="capitalize">Priorité : {req.priority}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400">
                  <CheckCircle2 className="h-10 w-10 mx-auto mb-2 text-emerald-500" />
                  <p className="font-semibold text-slate-700">Aucun incident en cours.</p>
                  <p className="text-xs">Votre logement ne fait l'objet d'aucune réclamation active.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
