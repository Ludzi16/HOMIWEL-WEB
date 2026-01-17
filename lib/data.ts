import { MapPin, ShieldCheck, Zap, Wrench, Utensils } from 'lucide-react';

export interface Jobber {
  id: number;
  name: string;
  role: string;
  location: string;
  city: 'Yaoundé' | 'Douala' | 'Limbe';
  rating: number;
  jobsDone: number;
  pricePerHour: number; // in XAF
  responseTime: number; // in hours
  isVerified: boolean;
  isTopRated: boolean;
  category: 'Plumbing' | 'Electrical' | 'Cleaning' | 'Tutoring' | 'Cooking';
  lat: number;
  lng: number;
  image: string;
}

export const mockJobbers: Jobber[] = [
  {
    id: 1, name: 'Marie Ngozi', role: 'Expert Plumber', location: 'Bastos, Yaoundé', city: 'Yaoundé',
    rating: 4.9, jobsDone: 112, pricePerHour: 8000, responseTime: 1, isVerified: true, isTopRated: true,
    category: 'Plumbing', lat: 3.868, lng: 11.512, image: '/jobber-1.jpg'
  },
  {
    id: 2, name: 'Jean-Claude Mbouda', role: 'Certified Electrician', location: 'Akwa, Douala', city: 'Douala',
    rating: 4.7, jobsDone: 85, pricePerHour: 9500, responseTime: 2, isVerified: true, isTopRated: false,
    category: 'Electrical', lat: 4.045, lng: 9.702, image: '/jobber-2.jpg'
  },
  {
    id: 3, name: 'Aisha Tiku', role: 'Professional Cleaner', location: 'Molyko, Limbe', city: 'Limbe',
    rating: 5.0, jobsDone: 45, pricePerHour: 5500, responseTime: 0.5, isVerified: true, isTopRated: true,
    category: 'Cleaning', lat: 4.02, lng: 9.215, image: '/jobber-3.jpg'
  },
  {
    id: 4, name: 'Paul Etoundi', role: 'Handyman & Painter', location: 'Nsimeyong, Yaoundé', city: 'Yaoundé',
    rating: 4.2, jobsDone: 30, pricePerHour: 7000, responseTime: 3, isVerified: false, isTopRated: false,
    category: 'Cleaning', lat: 3.83, lng: 11.52, image: '/jobber-4.jpg'
  },
];