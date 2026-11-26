import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { RoleSwitcher } from '@/components/shared/role-switcher';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'ImmoGest - Gestion Locative & Plateforme Immobilière',
  description: 'Solution tout-en-un pour propriétaires et locataires : gestion des bâtiments, loyers, quittances et annonces en ligne.',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        <RoleSwitcher />
        <div className="flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
