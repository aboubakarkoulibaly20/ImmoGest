// src/types/index.ts
// Modèles de données TypeScript stricts pour ImmoGest

export type UserRole = 'admin' | 'owner' | 'tenant';

export type ApartmentStatus = 'available' | 'rented' | 'maintenance';
export type LeaseStatus = 'active' | 'terminated' | 'pending';
export type PaymentStatus = 'paid' | 'pending' | 'late';
export type PaymentMethod = 'transfer' | 'cash' | 'stripe' | 'check';
export type MaintenancePriority = 'low' | 'medium' | 'high' | 'urgent';
export type MaintenanceStatus = 'reported' | 'in_progress' | 'resolved' | 'cancelled';
export type InquiryStatus = 'new' | 'contacted' | 'accepted' | 'rejected';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  created_at?: string;
}

export interface Owner {
  id: string;
  profile_id: string;
  company_name?: string;
  tax_id?: string;
  address?: string;
  phone?: string;
  email: string;
  iban?: string;
  bic?: string;
}

export interface Building {
  id: string;
  owner_id: string;
  name: string;
  address: string;
  city: string;
  postal_code: string;
  country: string;
  total_floors: number;
  year_built?: number;
  description?: string;
  image_url?: string;
  amenities?: string[];
  created_at?: string;
}

export interface Floor {
  id: string;
  building_id: string;
  floor_number: number;
  label: string;
}

export interface Apartment {
  id: string;
  building_id: string;
  floor_id?: string;
  door_number: string;
  type: string; // 'Studio', 'T1', 'T2', 'T3', 'T4', 'T5+'
  surface_sqm: number;
  bedrooms: number;
  bathrooms: number;
  rent_amount: number;
  charges_amount: number;
  deposit_amount: number;
  status: ApartmentStatus;
  description?: string;
  amenities?: string[];
  images?: string[];
  featured?: boolean;
  building?: Building;
  current_lease?: Lease;
  created_at?: string;
}

export interface Tenant {
  id: string;
  profile_id?: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  emergency_contact?: string;
  id_card_number?: string;
  created_at?: string;
}

export interface Lease {
  id: string;
  apartment_id: string;
  tenant_id: string;
  owner_id: string;
  start_date: string;
  end_date?: string;
  rent_amount: number;
  charges_amount: number;
  deposit_amount: number;
  payment_day: number;
  status: LeaseStatus;
  document_url?: string;
  tenant?: Tenant;
  apartment?: Apartment;
  created_at?: string;
}

export interface Payment {
  id: string;
  lease_id: string;
  tenant_id: string;
  owner_id: string;
  amount: number;
  period_month: number;
  period_year: number;
  due_date: string;
  paid_date?: string;
  status: PaymentStatus;
  payment_method?: PaymentMethod;
  transaction_reference?: string;
  notes?: string;
  lease?: Lease;
  tenant?: Tenant;
  receipt?: Receipt;
}

export interface Receipt {
  id: string;
  payment_id: string;
  lease_id: string;
  receipt_number: string;
  issue_date: string;
  amount_paid: number;
  pdf_url?: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'payment' | 'maintenance' | 'warning';
  is_read: boolean;
  link_url?: string;
  created_at: string;
}

export interface Conversation {
  id: string;
  owner_id: string;
  tenant_id: string;
  apartment_id?: string;
  subject: string;
  last_message_at: string;
  tenant?: Tenant;
  apartment?: Apartment;
  last_message?: string;
  unread_count?: number;
}

export interface MessageItem {
  id: string;
  conversation_id: string;
  sender_id: string;
  sender_name?: string;
  content: string;
  attachments?: string[];
  is_read: boolean;
  created_at: string;
}

export interface MaintenanceRequest {
  id: string;
  apartment_id: string;
  tenant_id: string;
  owner_id: string;
  title: string;
  description: string;
  category: 'plumbing' | 'electrical' | 'heating' | 'locksmith' | 'other';
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  photos?: string[];
  resolution_notes?: string;
  created_at: string;
  resolved_at?: string;
  apartment?: Apartment;
  tenant?: Tenant;
}

export interface RentalInquiry {
  id: string;
  apartment_id: string;
  candidate_name: string;
  candidate_email: string;
  candidate_phone?: string;
  message: string;
  monthly_income?: number;
  requested_move_in_date?: string;
  status: InquiryStatus;
  apartment?: Apartment;
  created_at: string;
}
