// src/components/public/navbar.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Building2, Search, Key, Menu, X, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-[37px] z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center" aria-label="Accueil ImmoGest">
          <Image
            src="/immogest-logo.png"
            alt="ImmoGest"
            width={150}
            height={58}
            priority
            className="h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Liens Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Accueil
          </Link>
          <Link href="/appartements" className="hover:text-blue-600 transition-colors flex items-center gap-1.5">
            <Search className="h-4 w-4 text-blue-500" />
            Trouver un logement
          </Link>
          <Link href="/#avantages" className="hover:text-blue-600 transition-colors">
            Avantages propriétaires
          </Link>
        </nav>

        {/* Boutons d'accès aux espaces */}
        <div className="hidden sm:flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="gap-1.5 text-slate-700">
              <Key className="h-4 w-4 text-slate-500" />
              Espace Locataire
            </Button>
          </Link>
          <Link href="/proprietaire">
            <Button size="sm" className="gap-1.5 bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
              <Building2 className="h-4 w-4" />
              Espace Bailleur
            </Button>
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex sm:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-slate-200 bg-white px-4 py-4 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-700 font-medium py-2 hover:text-blue-600"
          >
            Accueil
          </Link>
          <Link
            href="/appartements"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-slate-700 font-medium py-2 hover:text-blue-600"
          >
            Trouver un logement
          </Link>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full justify-start gap-2">
                <Key className="h-4 w-4 text-slate-600" />
                Espace Locataire
              </Button>
            </Link>
            <Link href="/proprietaire" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full justify-start gap-2 bg-blue-600 text-white">
                <Building2 className="h-4 w-4" />
                Espace Bailleur
              </Button>
            </Link>
            <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start gap-2 text-purple-700">
                <Shield className="h-4 w-4 text-purple-600" />
                Administration
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
