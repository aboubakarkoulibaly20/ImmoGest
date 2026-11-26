// src/app/login/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Building2,
  Key,
  ShieldCheck,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockDemoUsers } from '@/lib/mock-data';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleStandardLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulation de connexion selon l'email
    setTimeout(() => {
      setLoading(false);
      if (email.includes('locataire') || email.includes('sophie')) {
        router.push('/locataire');
      } else if (email.includes('admin')) {
        router.push('/admin');
      } else {
        router.push('/proprietaire');
      }
    }, 600);
  };

  const loginAsDemo = (role: 'owner' | 'tenant' | 'admin') => {
    if (role === 'owner') router.push('/proprietaire');
    else if (role === 'tenant') router.push('/locataire');
    else router.push('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Halo de fond */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Logo */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center" aria-label="Accueil ImmoGest">
            <Image
              src="/immogest-logo.png"
              alt="ImmoGest"
              width={150}
              height={58}
              priority
              className="h-14 w-auto object-contain"
            />
          </Link>
          <p className="text-xs text-slate-400">
            Portail unique d'accès pour Bailleurs, Locataires et Administrateurs
          </p>
        </div>

        {/* Carte de Connexion */}
        <Card className="border-slate-800 bg-slate-850/90 backdrop-blur-xl shadow-2xl text-white">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold text-white text-center">
              Connexion à votre espace
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleStandardLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Identifiant / Adresse email</label>
                <div className="relative">
                  <Mail className="h-4 w-4 absolute left-3 top-3 text-slate-500" />
                  <Input
                    required
                    type="email"
                    placeholder="jean.dupont@immogest.fr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-semibold text-slate-300">Mot de passe</label>
                  <a href="#" className="text-blue-400 hover:underline">Mot de passe oublié ?</a>
                </div>
                <div className="relative">
                  <Lock className="h-4 w-4 absolute left-3 top-3 text-slate-500" />
                  <Input
                    required
                    type="password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-10 shadow-lg shadow-blue-600/30"
              >
                {loading ? 'Connexion en cours...' : 'Se connecter'}
              </Button>
            </form>

            {/* Séparateur pour Démo */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-700" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-slate-850 px-2 text-slate-400 font-semibold tracking-wider">
                  Ou accès direct en 1 clic (Démo)
                </span>
              </div>
            </div>

            {/* Accès Démo 1 Clic */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => loginAsDemo('owner')}
                className="w-full p-2.5 rounded-xl border border-indigo-700/50 bg-indigo-950/40 hover:bg-indigo-900/40 text-left transition-colors flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-indigo-300">
                      Compte Propriétaire Bailleur
                    </div>
                    <div className="text-[10px] text-slate-400">Jean Dupont (2 immeubles, 9 appartements)</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-white" />
              </button>

              <button
                type="button"
                onClick={() => loginAsDemo('tenant')}
                className="w-full p-2.5 rounded-xl border border-emerald-700/50 bg-emerald-950/40 hover:bg-emerald-900/40 text-left transition-colors flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                    <Key className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-emerald-300">
                      Compte Locataire Résident
                    </div>
                    <div className="text-[10px] text-slate-400">Sophie Martin (Porte 01 • Loyer à jour)</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-white" />
              </button>

              <button
                type="button"
                onClick={() => loginAsDemo('admin')}
                className="w-full p-2.5 rounded-xl border border-purple-700/50 bg-purple-950/40 hover:bg-purple-900/40 text-left transition-colors flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 rounded-lg bg-purple-600 text-white flex items-center justify-center">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-purple-300">
                      Compte Super Administrateur
                    </div>
                    <div className="text-[10px] text-slate-400">Gouvernance & Sécurité RLS</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-white" />
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-xs text-slate-500">
          <Link href="/" className="hover:text-white transition-colors">
            ← Revenir au site vitrine public
          </Link>
        </div>
      </div>
    </div>
  );
}
