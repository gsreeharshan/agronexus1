import React from 'react';

export type PortalType = 'laborer' | 'recruiter' | 'machinery-owner' | 'machinery-renter' | 'land-owner' | 'land-seeker' | null;

export interface PortalConfig {
  id: PortalType;
  title: string;
  description: string;
  icon: React.ReactNode;
  fields: { name: string; label: string; type: string; placeholder: string }[];
}

export type ViewType = 'home' | 'marketplace' | 'about' | 'contact' | 'get-started' | 'orders' | 'chat' | 'checkout' | 'dashboard' | 'profile' | 'login' | 'reset-password';

export interface UserProfile {
  uid: string;
  email: string;
  role: PortalType;
  name?: string;
  phone?: string;
  specialization?: string;
  fieldSize?: string;
  crop?: string;
  laborsRequired?: number;
  wages?: number;
  machineType?: string;
  rentPrice?: number;
  landSize?: string;
  soilType?: string;
  waterSource?: string;
  leaseAmount?: number;
  budget?: number;
}

export interface Listing {
  id: string;
  category: 'land' | 'labor' | 'machinery';
  title: string;
  location: string;
  price: string;
  image: string;
  details: string;
}

export interface Equipment {
  id: string;
  name: string;
  brand: string;
  category: 'Tractor' | 'Harvester' | 'Rotavator' | 'Seed Drill' | 'Power Tiller' | 'Sprayer' | 'Water Pump' | 'Thresher' | 'Plough' | 'Drip Irrigation Kit';
  location: {
    village?: string;
    district: string;
    state: string;
  };
  description: string;
  price: number;
  rentOption?: {
    type: 'hour' | 'day';
    price: number;
  };
  condition: 'New' | 'Used';
  images: string[];
  rating: number;
  reviewsCount: number;
  sellerId: string;
}

export interface CartItem {
  id: string;
  equipmentId: string;
  name: string;
  price: number;
  image: string;
  type: 'buy' | 'rent';
  rentDuration?: number;
  rentType?: 'hour' | 'day';
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'pending' | 'completed' | 'shipped';
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  messages: ChatMessage[];
  listingId?: string;
  isRequest?: boolean;
  requestStatus?: 'pending' | 'accepted' | 'declined';
}
