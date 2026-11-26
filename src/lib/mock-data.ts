// src/lib/mock-data.ts
// Jeu de données de démonstration complet pour ImmoGest

import {
  Building,
  Floor,
  Apartment,
  Tenant,
  Lease,
  Payment,
  MaintenanceRequest,
  Conversation,
  MessageItem,
  RentalInquiry,
  Profile
} from '@/types';

export const mockDemoUsers: Record<string, Profile> = {
  owner: {
    id: 'usr-owner-1',
    email: 'jean.dupont@immogest.fr',
    role: 'owner',
    full_name: 'Jean Dupont',
    phone: '+33 6 12 34 56 78',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  },
  tenant: {
    id: 'usr-tenant-1',
    email: 'sophie.martin@gmail.com',
    role: 'tenant',
    full_name: 'Sophie Martin',
    phone: '+33 6 98 76 54 32',
    avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
  },
  admin: {
    id: 'usr-admin-1',
    email: 'admin@immogest.fr',
    role: 'admin',
    full_name: 'Alexandre Admin',
    phone: '+33 1 45 67 89 00',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
  }
};

export const mockBuildings: Building[] = [
  {
    id: 'bld-1',
    owner_id: 'usr-owner-1',
    name: 'Résidence Les Jardins d\'Émeraude',
    address: '24 Rue de la République',
    city: 'Lyon',
    postal_code: '69002',
    country: 'France',
    total_floors: 4,
    year_built: 2018,
    description: 'Immeuble moderne avec ascenseur, fibre optique et local vélos sécurisé.',
    image_url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    amenities: ['Ascenseur', 'Fibre', 'Local vélos', 'Parking sous-sol', 'Digicode', 'Vidéosurveillance'],
    created_at: '2023-01-15T10:00:00Z',
  },
  {
    id: 'bld-2',
    owner_id: 'usr-owner-1',
    name: 'Le Belvédère Montmartre',
    address: '12 Rue Caulaincourt',
    city: 'Paris',
    postal_code: '75018',
    country: 'France',
    total_floors: 5,
    year_built: 1910,
    description: 'Immeuble haussmannien rénové avec cour intérieure pavée et vue dégagée.',
    image_url: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80',
    amenities: ['Parquet moulures', 'Interphone', 'Fibre', 'Double vitrage', 'Cour arborée'],
    created_at: '2023-03-20T14:30:00Z',
  }
];

export const mockFloors: Floor[] = [
  // Bâtiment 1
  { id: 'fl-1-0', building_id: 'bld-1', floor_number: 0, label: 'Rez-de-chaussée' },
  { id: 'fl-1-1', building_id: 'bld-1', floor_number: 1, label: '1er étage' },
  { id: 'fl-1-2', building_id: 'bld-1', floor_number: 2, label: '2ème étage' },
  { id: 'fl-1-3', building_id: 'bld-1', floor_number: 3, label: '3ème étage' },
  // Bâtiment 2
  { id: 'fl-2-0', building_id: 'bld-2', floor_number: 0, label: 'Rez-de-chaussée' },
  { id: 'fl-2-1', building_id: 'bld-2', floor_number: 1, label: '1er étage' },
  { id: 'fl-2-2', building_id: 'bld-2', floor_number: 2, label: '2ème étage' },
  { id: 'fl-2-3', building_id: 'bld-2', floor_number: 3, label: '3ème étage' },
  { id: 'fl-2-4', building_id: 'bld-2', floor_number: 4, label: '4ème étage' },
];

export const mockApartments: Apartment[] = [
  // Bâtiment 1 (Lyon)
  {
    id: 'apt-101',
    building_id: 'bld-1',
    floor_id: 'fl-1-0',
    door_number: 'Porte 01',
    type: 'T2',
    surface_sqm: 45.5,
    bedrooms: 1,
    bathrooms: 1,
    rent_amount: 720,
    charges_amount: 60,
    deposit_amount: 720,
    status: 'rented',
    description: 'Charmant T2 au rez-de-chaussée avec terrasse privative de 12m² donnant sur le jardin.',
    amenities: ['Terrasse', 'Cuisine équipée', 'Volets électriques', 'Chauffage individuel'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
  },
  {
    id: 'apt-102',
    building_id: 'bld-1',
    floor_id: 'fl-1-0',
    door_number: 'Porte 02',
    type: 'Studio',
    surface_sqm: 28.0,
    bedrooms: 0,
    bathrooms: 1,
    rent_amount: 540,
    charges_amount: 45,
    deposit_amount: 540,
    status: 'available',
    description: 'Studio lumineux exposé Sud-Ouest avec kitchenette toute équipée et placards intégrés.',
    amenities: ['Kitchenette', 'Meublé', 'Fibre optique', 'Calme'],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
  },
  {
    id: 'apt-103',
    building_id: 'bld-1',
    floor_id: 'fl-1-1',
    door_number: 'Porte 11',
    type: 'T3',
    surface_sqm: 68.0,
    bedrooms: 2,
    bathrooms: 1,
    rent_amount: 980,
    charges_amount: 80,
    deposit_amount: 980,
    status: 'rented',
    description: 'Superbe T3 traversant au 1er étage avec grand balcon et place de parking en sous-sol.',
    amenities: ['Balcon', 'Parking', 'Cuisine ouverte', 'Baignoire'],
    images: [
      'https://images.unsplash.com/photo-1502005229762-ee1b403f0b24?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
  },
  {
    id: 'apt-104',
    building_id: 'bld-1',
    floor_id: 'fl-1-1',
    door_number: 'Porte 12',
    type: 'T2',
    surface_sqm: 42.0,
    bedrooms: 1,
    bathrooms: 1,
    rent_amount: 690,
    charges_amount: 55,
    deposit_amount: 690,
    status: 'maintenance',
    description: 'T2 en cours de rafraîchissement peinture et réfection de salle de bain.',
    amenities: ['Parquet', 'Double vitrage', 'Dressing'],
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
  },
  {
    id: 'apt-105',
    building_id: 'bld-1',
    floor_id: 'fl-1-2',
    door_number: 'Porte 21',
    type: 'T3',
    surface_sqm: 72.0,
    bedrooms: 2,
    bathrooms: 1,
    rent_amount: 1050,
    charges_amount: 85,
    deposit_amount: 1050,
    status: 'available',
    description: 'Appartement T3 familial très spacieux, salon de 32m² baigné de lumière naturelle.',
    amenities: ['Grand séjour', 'Cave', 'Balcon', 'Volets roulants'],
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
  },
  {
    id: 'apt-106',
    building_id: 'bld-1',
    floor_id: 'fl-1-3',
    door_number: 'Porte 31',
    type: 'T4',
    surface_sqm: 92.0,
    bedrooms: 3,
    bathrooms: 2,
    rent_amount: 1420,
    charges_amount: 110,
    deposit_amount: 1420,
    status: 'rented',
    description: 'Penthouse dernier étage avec terrasse panoramique sur les toits de Lyon.',
    amenities: ['Terrasse 25m²', 'Suite parentale', 'Climatisation', 'Double box'],
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
  },

  // Bâtiment 2 (Paris 18ème)
  {
    id: 'apt-201',
    building_id: 'bld-2',
    floor_id: 'fl-2-0',
    door_number: 'Porte 01',
    type: 'Studio',
    surface_sqm: 24.0,
    bedrooms: 0,
    bathrooms: 1,
    rent_amount: 790,
    charges_amount: 50,
    deposit_amount: 790,
    status: 'rented',
    description: 'Studio cosy sur cour intérieure silencieuse avec cheminée décorative en marbre.',
    amenities: ['Moulures', 'Cheminée', 'Calme absolu', 'Cuisine bar'],
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
  },
  {
    id: 'apt-202',
    building_id: 'bld-2',
    floor_id: 'fl-2-1',
    door_number: 'Porte 11',
    type: 'T2',
    surface_sqm: 48.0,
    bedrooms: 1,
    bathrooms: 1,
    rent_amount: 1250,
    charges_amount: 80,
    deposit_amount: 1250,
    status: 'available',
    description: 'Magnifique 2 pièces haussmannien, belle hauteur sous plafond de 3 mètres, parquet en point de Hongrie.',
    amenities: ['Parquet point de Hongrie', 'Cheminée', 'Balconnet', 'Fibre'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    featured: true,
  },
  {
    id: 'apt-203',
    building_id: 'bld-2',
    floor_id: 'fl-2-2',
    door_number: 'Porte 21',
    type: 'T3',
    surface_sqm: 65.0,
    bedrooms: 2,
    bathrooms: 1,
    rent_amount: 1680,
    charges_amount: 95,
    deposit_amount: 1680,
    status: 'rented',
    description: 'T3 élégant et rénové par architecte, vue dégagée sur les toits parisiens.',
    amenities: ['Design contemporain', 'Cave sécurisée', 'Cuisine îlot central'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    featured: false,
  }
];

export const mockTenants: Tenant[] = [
  {
    id: 'tnt-1',
    profile_id: 'usr-tenant-1',
    first_name: 'Sophie',
    last_name: 'Martin',
    email: 'sophie.martin@gmail.com',
    phone: '+33 6 98 76 54 32',
    emergency_contact: 'Pierre Martin (Père) - 06 11 22 33 44',
    id_card_number: '180275304958',
    created_at: '2023-04-01T10:00:00Z',
  },
  {
    id: 'tnt-2',
    first_name: 'Thomas',
    last_name: 'Bernard',
    email: 'thomas.bernard@outlook.fr',
    phone: '+33 6 45 89 12 30',
    emergency_contact: 'Claire Bernard - 06 77 88 99 00',
    id_card_number: '170569801234',
    created_at: '2023-06-15T09:00:00Z',
  },
  {
    id: 'tnt-3',
    first_name: 'Lucas & Clara',
    last_name: 'Petit',
    email: 'famille.petit@orange.fr',
    phone: '+33 6 22 33 44 55',
    emergency_contact: 'Marc Petit - 06 99 88 77 66',
    id_card_number: '190875412389',
    created_at: '2023-02-01T11:00:00Z',
  }
];

export const mockLeases: Lease[] = [
  {
    id: 'lse-1',
    apartment_id: 'apt-101',
    tenant_id: 'tnt-1',
    owner_id: 'usr-owner-1',
    start_date: '2023-09-01',
    end_date: '2026-08-31',
    rent_amount: 720,
    charges_amount: 60,
    deposit_amount: 720,
    payment_day: 5,
    status: 'active',
    document_url: '/documents/bail-apt101-martin.pdf',
    created_at: '2023-08-25T14:00:00Z',
  },
  {
    id: 'lse-2',
    apartment_id: 'apt-103',
    tenant_id: 'tnt-2',
    owner_id: 'usr-owner-1',
    start_date: '2023-11-01',
    end_date: '2026-10-31',
    rent_amount: 980,
    charges_amount: 80,
    deposit_amount: 980,
    payment_day: 5,
    status: 'active',
    document_url: '/documents/bail-apt103-bernard.pdf',
    created_at: '2023-10-20T10:00:00Z',
  },
  {
    id: 'lse-3',
    apartment_id: 'apt-106',
    tenant_id: 'tnt-3',
    owner_id: 'usr-owner-1',
    start_date: '2023-05-01',
    end_date: '2026-04-30',
    rent_amount: 1420,
    charges_amount: 110,
    deposit_amount: 1420,
    payment_day: 1,
    status: 'active',
    document_url: '/documents/bail-apt106-petit.pdf',
    created_at: '2023-04-18T16:00:00Z',
  }
];

export const mockPayments: Payment[] = [
  {
    id: 'pay-2026-03-1',
    lease_id: 'lse-1',
    tenant_id: 'tnt-1',
    owner_id: 'usr-owner-1',
    amount: 780, // Loyer + charges
    period_month: 3,
    period_year: 2026,
    due_date: '2026-03-05',
    paid_date: '2026-03-04',
    status: 'paid',
    payment_method: 'transfer',
    transaction_reference: 'VIR-789045-BNP',
    receipt: {
      id: 'rcp-1',
      payment_id: 'pay-2026-03-1',
      lease_id: 'lse-1',
      receipt_number: 'QUIT-2026-03-001',
      issue_date: '2026-03-04',
      amount_paid: 780,
      pdf_url: '/receipts/quittance-mars-2026-martin.pdf'
    }
  },
  {
    id: 'pay-2026-03-2',
    lease_id: 'lse-2',
    tenant_id: 'tnt-2',
    owner_id: 'usr-owner-1',
    amount: 1060,
    period_month: 3,
    period_year: 2026,
    due_date: '2026-03-05',
    status: 'late',
    payment_method: 'transfer',
    notes: 'Rappel envoyé par email le 07 mars.',
  },
  {
    id: 'pay-2026-03-3',
    lease_id: 'lse-3',
    tenant_id: 'tnt-3',
    owner_id: 'usr-owner-1',
    amount: 1530,
    period_month: 3,
    period_year: 2026,
    due_date: '2026-03-01',
    paid_date: '2026-03-01',
    status: 'paid',
    payment_method: 'stripe',
    transaction_reference: 'ch_3N87x2Lkd82',
    receipt: {
      id: 'rcp-2',
      payment_id: 'pay-2026-03-3',
      lease_id: 'lse-3',
      receipt_number: 'QUIT-2026-03-002',
      issue_date: '2026-03-01',
      amount_paid: 1530,
      pdf_url: '/receipts/quittance-mars-2026-petit.pdf'
    }
  },
  {
    id: 'pay-2026-04-1',
    lease_id: 'lse-1',
    tenant_id: 'tnt-1',
    owner_id: 'usr-owner-1',
    amount: 780,
    period_month: 4,
    period_year: 2026,
    due_date: '2026-04-05',
    status: 'pending',
  }
];

export const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: 'mnt-1',
    apartment_id: 'apt-101',
    tenant_id: 'tnt-1',
    owner_id: 'usr-owner-1',
    title: 'Fuite sous le lavabo de la salle d\'eau',
    description: 'Un goutte-à-goutte constant s\'échappe du flexible d\'arrivée d\'eau froide sous la vasque.',
    category: 'plumbing',
    priority: 'high',
    status: 'in_progress',
    photos: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80'
    ],
    resolution_notes: 'Plombier contacté. Intervention programmée ce mercredi à 14h00.',
    created_at: '2026-03-02T08:30:00Z',
  },
  {
    id: 'mnt-2',
    apartment_id: 'apt-103',
    tenant_id: 'tnt-2',
    owner_id: 'usr-owner-1',
    title: 'Interphone muet à l\'entrée',
    description: 'Les visiteurs ne parviennent pas à sonner et le combiné n\'émet aucun signal sonore.',
    category: 'electrical',
    priority: 'medium',
    status: 'reported',
    created_at: '2026-03-06T11:15:00Z',
  }
];

export const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    owner_id: 'usr-owner-1',
    tenant_id: 'tnt-1',
    apartment_id: 'apt-101',
    subject: 'Porte 01 - Émeraude / Fuite lavabo & Quittance',
    last_message_at: '2026-03-03T16:20:00Z',
    last_message: 'Parfait, le technicien passera mercredi à 14h.',
    unread_count: 0,
  },
  {
    id: 'conv-2',
    owner_id: 'usr-owner-1',
    tenant_id: 'tnt-2',
    apartment_id: 'apt-103',
    subject: 'Porte 11 - Rappel de règlement Mars 2026',
    last_message_at: '2026-03-07T09:45:00Z',
    last_message: 'Bonjour M. Dupont, le virement part aujourd\'hui.',
    unread_count: 1,
  }
];

export const mockMessages: MessageItem[] = [
  {
    id: 'msg-1',
    conversation_id: 'conv-1',
    sender_id: 'usr-tenant-1',
    sender_name: 'Sophie Martin',
    content: 'Bonjour M. Dupont, je vous ai signalé une petite fuite sous le lavabo ce matin.',
    is_read: true,
    created_at: '2026-03-02T08:45:00Z',
  },
  {
    id: 'msg-2',
    conversation_id: 'conv-1',
    sender_id: 'usr-owner-1',
    sender_name: 'Jean Dupont',
    content: 'Bonjour Sophie, bien reçu. J\'ai mandaté notre artisan partenaire. Est-ce que vous serez présente mercredi à 14h ?',
    is_read: true,
    created_at: '2026-03-02T10:12:00Z',
  },
  {
    id: 'msg-3',
    conversation_id: 'conv-1',
    sender_id: 'usr-tenant-1',
    sender_name: 'Sophie Martin',
    content: 'Oui tout à fait, je télétravaille. Merci pour votre réactivité !',
    is_read: true,
    created_at: '2026-03-03T16:20:00Z',
  }
];

export const mockRentalInquiries: RentalInquiry[] = [
  {
    id: 'inq-1',
    apartment_id: 'apt-102',
    candidate_name: 'Camille Leroy',
    candidate_email: 'camille.leroy@edu.fr',
    candidate_phone: '06 33 44 55 66',
    message: 'Bonjour, étudiante en Master à Lyon, je recherche un studio calme pour la rentrée. Dossier complet avec garants solides.',
    monthly_income: 1800,
    requested_move_in_date: '2026-04-01',
    status: 'new',
    created_at: '2026-03-05T14:10:00Z',
  },
  {
    id: 'inq-2',
    apartment_id: 'apt-202',
    candidate_name: 'Antoine & Marine Duval',
    candidate_email: 'antoine.duval@techparis.com',
    candidate_phone: '06 88 77 66 55',
    message: 'Bonjour, nous sommes tous les deux en CDI cadre à Paris. L\'appartement du Belvédère nous intéresse beaucoup.',
    monthly_income: 5600,
    requested_move_in_date: '2026-04-15',
    status: 'contacted',
    created_at: '2026-03-04T18:00:00Z',
  }
];
