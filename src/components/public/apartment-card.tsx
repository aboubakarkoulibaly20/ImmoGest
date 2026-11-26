// src/components/public/apartment-card.tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Bed, Bath, Maximize2, MapPin, ArrowRight } from 'lucide-react';
import { Apartment } from '@/types';
import { formatCurrency, getStatusBadge } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ApartmentCardProps {
  apartment: Apartment;
}

export function ApartmentCard({ apartment }: ApartmentCardProps) {
  const badge = getStatusBadge(apartment.status);
  const mainImage = apartment.images?.[0] || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="group rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col">
      {/* Image & Badges */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          src={mainImage}
          alt={`Appartement ${apartment.door_number}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          <Badge className={badge.color}>
            {badge.label}
          </Badge>
          {apartment.featured && (
            <Badge className="bg-amber-500 text-white border-transparent">
              Coup de cœur
            </Badge>
          )}
        </div>
        <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg font-medium">
          {apartment.type}
        </div>
      </div>

      {/* Contenu */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Ville / Quartier */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1.5">
            <MapPin className="h-3.5 w-3.5 text-blue-500" />
            <span>{apartment.building?.city || 'Lyon'} • {apartment.door_number}</span>
          </div>

          {/* Titre / Description courte */}
          <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-2">
            {apartment.type} - {apartment.description || 'Appartement spacieux et lumineux'}
          </h3>

          {/* Caractéristiques */}
          <div className="flex items-center gap-4 text-xs text-slate-600 py-3 border-y border-slate-100 mb-4">
            <div className="flex items-center gap-1">
              <Maximize2 className="h-3.5 w-3.5 text-slate-400" />
              <span>{apartment.surface_sqm} m²</span>
            </div>
            <div className="flex items-center gap-1">
              <Bed className="h-3.5 w-3.5 text-slate-400" />
              <span>{apartment.bedrooms} ch.</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-3.5 w-3.5 text-slate-400" />
              <span>{apartment.bathrooms} sdb</span>
            </div>
          </div>
        </div>

        {/* Prix & Bouton Voir */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <div className="text-lg font-bold text-slate-900">
              {formatCurrency(apartment.rent_amount)}
              <span className="text-xs font-normal text-slate-500">/mois</span>
            </div>
            <div className="text-[11px] text-slate-500">
              + {formatCurrency(apartment.charges_amount)} charges
            </div>
          </div>

          <Link href={`/appartements/${apartment.id}`}>
            <Button size="sm" variant="outline" className="gap-1 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
              <span>Voir</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
