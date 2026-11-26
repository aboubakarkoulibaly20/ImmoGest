// src/app/appartements/page.tsx
'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, Building2, MapPin, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { PublicNavbar } from '@/components/public/navbar';
import { PublicFooter } from '@/components/public/footer';
import { ApartmentCard } from '@/components/public/apartment-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockApartments, mockBuildings } from '@/lib/mock-data';

export default function CatalogPage() {
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const apartmentsWithBuilding = useMemo(() => {
    return mockApartments.map((apt) => ({
      ...apt,
      building: mockBuildings.find((b) => b.id === apt.building_id),
    }));
  }, []);

  const filteredApartments = useMemo(() => {
    return apartmentsWithBuilding.filter((apt) => {
      const matchCity = cityFilter === 'all' || apt.building?.city.toLowerCase() === cityFilter.toLowerCase();
      const matchType = typeFilter === 'all' || apt.type === typeFilter;
      const matchPrice = apt.rent_amount <= maxPrice;
      const matchQuery =
        searchQuery === '' ||
        apt.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.building?.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apt.door_number.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCity && matchType && matchPrice && matchQuery;
    });
  }, [apartmentsWithBuilding, cityFilter, typeFilter, maxPrice, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <PublicNavbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* En-tête */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-600 mb-3">
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour à l'accueil
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Logements & Appartements Disponibles
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Parcourez les offres de location disponibles gérées en direct sur la plateforme ImmoGest.
          </p>
        </div>

        {/* Barre de Filtres & Recherche */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Recherche mot-clé */}
            <div className="space-y-1">
              <label htmlFor="search-input" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Recherche
              </label>
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-3 text-slate-400" />
                <Input
                  id="search-input"
                  placeholder="Quartier, mot-clé, terrasse..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            {/* Ville */}
            <div className="space-y-1">
              <label htmlFor="city-select" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Ville
              </label>
              <select
                id="city-select"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full text-sm font-medium text-slate-800 bg-white rounded-xl px-3 py-2 h-10 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Toutes les villes</option>
                <option value="lyon">Lyon</option>
                <option value="paris">Paris</option>
              </select>
            </div>

            {/* Type */}
            <div className="space-y-1">
              <label htmlFor="type-select" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Type de bien
              </label>
              <select
                id="type-select"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full text-sm font-medium text-slate-800 bg-white rounded-xl px-3 py-2 h-10 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tous les types</option>
                <option value="Studio">Studio</option>
                <option value="T2">T2 (2 pièces)</option>
                <option value="T3">T3 (3 pièces)</option>
                <option value="T4">T4 (4 pièces)</option>
              </select>
            </div>

            {/* Budget Max */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <label htmlFor="budget-slider">Budget max</label>
                <span className="text-blue-600 font-bold text-sm normal-case">{maxPrice} €/mois</span>
              </div>
              <input
                id="budget-slider"
                type="range"
                min="400"
                max="2500"
                step="50"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer h-2 bg-slate-100 rounded-lg mt-3"
              />
            </div>
          </div>
        </div>

        {/* Résultats */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-medium text-slate-600">
            <span className="font-bold text-slate-900">{filteredApartments.length}</span> résultat(s) correspondant(s)
          </p>
          {(cityFilter !== 'all' || typeFilter !== 'all' || maxPrice < 2000 || searchQuery !== '') && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCityFilter('all');
                setTypeFilter('all');
                setMaxPrice(2000);
                setSearchQuery('');
              }}
              className="text-xs text-blue-600 hover:text-blue-700"
            >
              Réinitialiser les filtres
            </Button>
          )}
        </div>

        {filteredApartments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredApartments.map((apt) => (
              <ApartmentCard key={apt.id} apartment={apt} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <Building2 className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-900">Aucun résultat trouvé</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
              Essayez d'ajuster vos critères ou d'augmenter la fourchette de prix pour voir plus d'opportunités.
            </p>
          </div>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
