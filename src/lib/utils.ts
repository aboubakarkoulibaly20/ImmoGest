// src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString?: string): string {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function getStatusBadge(status: string) {
  switch (status) {
    case 'available':
      return { label: 'Disponible', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    case 'rented':
      return { label: 'Loué', color: 'bg-blue-50 text-blue-700 border-blue-200' };
    case 'maintenance':
      return { label: 'Maintenance', color: 'bg-amber-50 text-amber-700 border-amber-200' };
    case 'paid':
      return { label: 'Payé', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    case 'pending':
      return { label: 'En attente', color: 'bg-amber-50 text-amber-700 border-amber-200' };
    case 'late':
      return { label: 'En retard', color: 'bg-rose-50 text-rose-700 border-rose-200' };
    case 'in_progress':
      return { label: 'En cours', color: 'bg-blue-50 text-blue-700 border-blue-200' };
    case 'resolved':
      return { label: 'Résolu', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    case 'reported':
      return { label: 'Signalé', color: 'bg-amber-50 text-amber-700 border-amber-200' };
    default:
      return { label: status, color: 'bg-slate-50 text-slate-700 border-slate-200' };
  }
}
