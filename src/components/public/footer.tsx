// src/components/public/footer.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Marque & Mission */}
          <div className="md:col-span-1 space-y-3">
            <Link href="/" aria-label="Accueil ImmoGest" className="inline-flex">
              <Image
                src="/immogest-logo.png"
                alt="ImmoGest"
                width={120}
                height={46}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-slate-500 leading-relaxed">
              La plateforme unifiée de gestion locative et de vitrine immobilière. Simplifiez vos relations bailleurs-locataires.
            </p>
            <div className="text-xs text-slate-400 flex items-center gap-1 pt-2">
              <span>Conçu avec</span>
              <Heart className="h-3 w-3 text-rose-500 fill-rose-500" />
              <span>pour les professionnels et particuliers</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">Accueil</Link>
              </li>
              <li>
                <Link href="/appartements" className="hover:text-blue-600 transition-colors">Logements disponibles</Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-blue-600 transition-colors">Portail de connexion</Link>
              </li>
            </ul>
          </div>

          {/* Espaces Dédiés */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
              Espaces Utilisateurs
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/proprietaire" className="hover:text-blue-600 transition-colors">Tableau de bord Propriétaire</Link>
              </li>
              <li>
                <Link href="/locataire" className="hover:text-blue-600 transition-colors">Espace Locataire & Quittances</Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-blue-600 transition-colors">Interface Administrateur</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-3">
              Contact & Support
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-500" />
                <span>Paris & Lyon, France</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-500" />
                <span>contact@immogest.fr</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <span>+33 1 89 20 40 00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} ImmoGest Platform. Tous droits réservés.</p>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Mentions Légales</span>
            <span className="hover:underline cursor-pointer">Politique de Confidentialité</span>
            <span className="hover:underline cursor-pointer">Gestion des Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
