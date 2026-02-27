import React from 'react';
import { Sprout, Users, Tractor, Wrench, Home, UserPlus } from 'lucide-react';
import { PortalConfig, Listing, Equipment } from './types';

export const PORTALS: PortalConfig[] = [
  {
    id: 'laborer',
    title: 'Farm Laborer',
    description: 'Find seasonal work near you',
    icon: <Sprout className="w-8 h-8" />,
    fields: [
      { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter your name' },
      { name: 'phone', label: 'Phone No', type: 'tel', placeholder: 'Enter phone number' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter email address' },
      { name: 'age', label: 'Age', type: 'number', placeholder: 'Enter age' },
      { name: 'gender', label: 'Gender', type: 'text', placeholder: 'Male / Female / Other' },
      { name: 'specialization', label: 'Specialization', type: 'text', placeholder: 'e.g. Removal of weed, Spraying pesticides, Planting crops, Aerating soil, Machinery operator' },
    ]
  },
  {
    id: 'recruiter',
    title: 'Labor Recruiter',
    description: 'Hire trusted farm workers',
    icon: <Users className="w-8 h-8" />,
    fields: [
      { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter your name' },
      { name: 'email', label: 'Email Id', type: 'email', placeholder: 'Enter email address' },
      { name: 'phone', label: 'Phone No', type: 'tel', placeholder: 'Enter phone number' },
      { name: 'crop', label: 'Crop to be Planted', type: 'text', placeholder: 'Enter crop name' },
    ]
  },
  {
    id: 'machinery-owner',
    title: 'Machinery Owner',
    description: 'List your equipment for rent',
    icon: <Tractor className="w-8 h-8" />,
    fields: [
      { name: 'name', label: 'Name of Owner', type: 'text', placeholder: 'Enter owner name' },
      { name: 'email', label: 'Email Id', type: 'email', placeholder: 'Enter email address' },
      { name: 'phone', label: 'Phone No', type: 'tel', placeholder: 'Enter phone number' },
    ]
  },
  {
    id: 'machinery-renter',
    title: 'Machinery Renter',
    description: 'Rent affordable farm equipment',
    icon: <Wrench className="w-8 h-8" />,
    fields: [
      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter your name' },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter email address' },
      { name: 'phone', label: 'Phone No', type: 'tel', placeholder: 'Enter phone number' },
      { name: 'neededEquipment', label: 'Equipment Needed', type: 'text', placeholder: 'e.g. Tractor' },
    ]
  },
  {
    id: 'land-owner',
    title: 'Land Owner',
    description: 'Lease your idle land',
    icon: <Home className="w-8 h-8" />,
    fields: [
      { name: 'name', label: 'Name of the Land Owner', type: 'text', placeholder: 'Enter owner name' },
      { name: 'email', label: 'Email Id', type: 'email', placeholder: 'Enter email address' },
      { name: 'phone', label: 'Phone No', type: 'tel', placeholder: 'Enter phone number' },
    ]
  },
  {
    id: 'land-seeker',
    title: 'Land Seeker',
    description: 'Find land to farm',
    icon: <UserPlus className="w-8 h-8" />,
    fields: [
      { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter your name' },
      { name: 'email', label: 'Email Id', type: 'email', placeholder: 'Enter email address' },
      { name: 'budget', label: 'Budget for Leasing', type: 'number', placeholder: 'Enter budget' },
      { name: 'phone', label: 'Phone No', type: 'tel', placeholder: 'Enter phone number' },
    ]
  }
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    category: 'land',
    title: 'Fertile Black Soil Plot',
    location: 'Nagpur, Maharashtra',
    price: '₹ 1,50,000 / year',
    image: 'https://picsum.photos/seed/agronexus-land/800/600',
    details: '40 acres of prime black cotton soil, perfect for cotton or soybean.'
  },
  {
    id: '2',
    category: 'machinery',
    title: 'Mahindra Novo 605 DI',
    location: 'Ludhiana, Punjab',
    price: '₹ 2,500 / day',
    image: 'https://picsum.photos/seed/agronexus-machinery/800/600',
    details: '2023 model, high power, fuel efficient. Perfect for heavy tillage.'
  },
  {
    id: '3',
    category: 'labor',
    title: 'Expert Paddy Harvest Team',
    location: 'Thanjavur, Tamil Nadu',
    price: '₹ 800 / day per person',
    image: 'https://picsum.photos/seed/agronexus-labor/800/600',
    details: 'Team of 15 experienced harvesters available for rice harvesting season.'
  },
  {
    id: '4',
    category: 'land',
    title: 'Red Soil Farm Land',
    location: 'Mysuru, Karnataka',
    price: '₹ 80,000 / year',
    image: 'https://picsum.photos/seed/agronexus-land/800/600',
    details: '15 acres of red soil with borewell facility. Ideal for horticulture.'
  },
  {
    id: '5',
    category: 'machinery',
    title: 'Sonalika Multi-Crop Harvester',
    location: 'Patiala, Punjab',
    price: '₹ 12,000 / day',
    image: 'https://picsum.photos/seed/agronexus-machinery/800/600',
    details: 'Efficient multi-crop harvester for quick and clean harvesting.'
  },
  {
    id: '6',
    category: 'labor',
    title: 'Skilled Sugarcane Cutters',
    location: 'Kolhapur, Maharashtra',
    price: '₹ 600 / day',
    image: 'https://picsum.photos/seed/agronexus-labor/800/600',
    details: 'Group of 20 skilled sugarcane cutters available for the upcoming season.'
  }
];

export const MOCK_EQUIPMENT: Equipment[] = [
  {
    id: 'e1',
    name: 'Mahindra Arjun Novo 605 DI-i',
    brand: 'Mahindra',
    category: 'Tractor',
    location: { district: 'Ludhiana', state: 'Punjab', village: 'Mullanpur' },
    description: 'Powerful 57 HP tractor, ideal for all types of agricultural applications.',
    price: 850000,
    rentOption: { type: 'day', price: 3500 },
    condition: 'New',
    images: ['https://picsum.photos/seed/agronexus-machinery/800/600'],
    rating: 4.8,
    reviewsCount: 124,
    sellerId: 's1'
  },
  {
    id: 'e2',
    name: 'Swaraj 855 FE',
    brand: 'Swaraj',
    category: 'Tractor',
    location: { district: 'Karnal', state: 'Haryana' },
    description: 'Rugged and reliable tractor for heavy-duty farming tasks.',
    price: 780000,
    rentOption: { type: 'hour', price: 800 },
    condition: 'Used',
    images: ['https://picsum.photos/seed/agronexus-machinery/800/600'],
    rating: 4.5,
    reviewsCount: 89,
    sellerId: 's2'
  },
  {
    id: 'e3',
    name: 'Shaktiman Rotavator SRT 1.8',
    brand: 'Shaktiman',
    category: 'Rotavator',
    location: { district: 'Rajkot', state: 'Gujarat' },
    description: 'High-performance rotavator for superior soil preparation.',
    price: 120000,
    rentOption: { type: 'day', price: 1500 },
    condition: 'New',
    images: ['https://picsum.photos/seed/agronexus-machinery/800/600'],
    rating: 4.9,
    reviewsCount: 56,
    sellerId: 's3'
  },
  {
    id: 'e4',
    name: 'Sonalika Multi-Crop Harvester',
    brand: 'Sonalika',
    category: 'Harvester',
    location: { district: 'Patiala', state: 'Punjab' },
    description: 'Efficient multi-crop harvester for quick and clean harvesting.',
    price: 2200000,
    rentOption: { type: 'day', price: 12000 },
    condition: 'Used',
    images: ['https://picsum.photos/seed/agronexus-machinery/800/600'],
    rating: 4.2,
    reviewsCount: 34,
    sellerId: 's4'
  },
  {
    id: 'e5',
    name: 'Kirloskar 5HP Water Pump',
    brand: 'Kirloskar',
    category: 'Water Pump',
    location: { district: 'Pune', state: 'Maharashtra' },
    description: 'Reliable diesel water pump for irrigation.',
    price: 35000,
    rentOption: { type: 'hour', price: 150 },
    condition: 'New',
    images: ['https://picsum.photos/seed/agronexus-machinery/800/600'],
    rating: 4.7,
    reviewsCount: 210,
    sellerId: 's5'
  }
];
