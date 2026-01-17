'use client'; // This component requires client-side rendering

import { useState } from 'react'; // <--- FIX 1: Import useState hook
import { Star, MapPin, CheckCircle, ShieldCheck, Clock, Phone, MessageSquare, Mic, GalleryHorizontal, Calendar, Search } from 'lucide-react'; // <--- FIX 2: Import Search icon
import Link from 'next/link';

// Mock data to simulate fetching a single jobber
// We'll reuse the mock data structure and just select one jobber for the example
// Note: You may need to adjust the path to '@/lib/data' if your file structure is different
import { Jobber, mockJobbers } from '@/lib/data'; 

// In a real application, you'd handle case where jobber isn't found
const jobberData: Jobber = mockJobbers[0]; // Example: Marie Ngozi, Expert Plumber

const ReviewCard = ({ name, rating, comment }: { name: string, rating: number, comment: string }) => (
    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 mb-3">
        <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-gray-800">{name}</p>
            <div className="flex items-center text-yellow-500">
                {Array(rating).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-500" />)}
            </div>
        </div>
        <p className="text-sm text-gray-600 italic">"{comment}"</p>
    </div>
);

export default function JobberProfilePage({ params }: { params: { id: string } }) {
  // In a real app, you would fetch jobberData based on params.id
  const jobber = jobberData; 
  
  // State for tab view (useState is now imported)
  const [activeTab, setActiveTab] = useState('reviews');

  const reviews = [
    { name: 'Sylvie M.', rating: 5, comment: 'Fixed my burst pipe in 30 minutes! Highly professional.' },
    { name: 'Alain K.', rating: 4, comment: 'Great service, but arrived 15 minutes late.' },
  ];
  
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-12 px-6 md:px-12">
      <div className="container mx-auto grid lg:grid-cols-3 gap-10">
        
        {/* Left/Main Column (Jobber Details & Dynamic Tabs) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 1. Jobber Header and Bio */}
          <header className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <div className="flex items-center gap-6 mb-4">
              <img src={jobber.image} alt={jobber.name} className="w-24 h-24 rounded-full object-cover border-4 border-emerald-500 shadow-md" />
              <div>
                <h1 className="text-4xl font-black text-gray-800 flex items-center gap-2">
                  {jobber.name}
                  {jobber.isVerified && <ShieldCheck className="w-5 h-5 text-blue-500 fill-blue-100" />}
                </h1>
                <p className="text-xl text-rose-500 font-semibold">{jobber.role}</p>
                <div className="flex items-center gap-3 mt-2 text-gray-600">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{jobber.rating} ({jobber.jobsDone} Jobs Completed)</span>
                    <MapPin className="w-4 h-4 text-emerald-500" />
                    <span>{jobber.location}</span>
                </div>
              </div>
            </div>
            
            <p className="text-gray-700 mt-4 border-t pt-4 border-gray-100">
                Hello, I'm Marie, your dedicated expert plumber for the Yaoundé area. I specialize in emergency leak repairs, new installations, and general maintenance. Punctuality and clear communication are my top priorities.
            </p>

            {/* Innovative Feature: Audio Bio */}
            <div className="mt-6 flex items-center p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                <Mic className="w-6 h-6 text-emerald-600 mr-3" />
                <span className="text-sm font-medium text-gray-700">Hear from Marie: </span>
                <audio controls className="ml-3 flex-1 h-8">
                    <source src="/audio/jobber-bio.mp3" type="audio/mpeg" />
                    Your browser does not support the audio element.
                </audio>
            </div>
          </header>

          {/* 2. Dynamic Tabs for Details */}
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
            
            {/* Tab Navigation */}
            <div className="flex border-b border-gray-200 mb-6">
                <button 
                    onClick={() => setActiveTab('reviews')} 
                    className={`px-4 py-2 text-lg font-semibold transition ${activeTab === 'reviews' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Client Reviews ({reviews.length})
                </button>
                <button 
                    onClick={() => setActiveTab('gallery')} 
                    className={`px-4 py-2 text-lg font-semibold transition ${activeTab === 'gallery' ? 'text-emerald-600 border-b-2 border-emerald-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Portfolio Gallery (8)
                </button>
            </div>

            {/* Tab Content */}
            <div>
                {activeTab === 'reviews' && (
                    <div className="space-y-4">
                        {reviews.map((review, index) => <ReviewCard key={index} {...review} />)}
                        <button className="text-sm text-emerald-600 font-semibold hover:underline">
                            Load More Reviews...
                        </button>
                    </div>
                )}

                {activeTab === 'gallery' && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {/* Placeholder for Jobber's Work Photos */}
                        {Array(6).fill(0).map((_, i) => (
                            <div key={i} className="aspect-square bg-gray-100 rounded-lg overflow-hidden shadow-md group relative">
                                <img src={`/gallery-work-${i + 1}.jpg`} alt={`Work sample ${i + 1}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Search className="w-8 h-8 text-white" /> {/* Search is now correctly imported */}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Column (Fixed Booking/Pricing Sidebar) */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 space-y-6">
            
            {/* Pricing Card */}
            <div className="pb-4 border-b border-gray-100">
                <p className="text-xl font-medium text-gray-500">Hourly Rate:</p>
                <p className="text-4xl font-black text-emerald-600 mt-1">
                    {jobber.pricePerHour.toLocaleString()} XAF <span className="text-xl text-gray-500 font-normal">/ hr</span>
                </p>
            </div>
            
            {/* Booking Actions */}
            <div className="space-y-4">
                <button className="w-full bg-rose-500 text-white py-4 rounded-xl font-extrabold text-lg hover:bg-rose-600 transition shadow-lg flex items-center justify-center gap-3">
                    <Calendar className="w-6 h-6" /> Book Now
                </button>
                <a href={`https://wa.me/237${jobber.id}`} target="_blank" rel="noopener noreferrer" className="w-full bg-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-600 transition shadow-md flex items-center justify-center gap-3">
                    <MessageSquare className="w-6 h-6" /> Chat on WhatsApp
                </a>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{jobber.responseTime} hr</p>
                    <p className="text-xs text-gray-500">Avg. Response</p>
                </div>
                <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">{jobber.jobsDone}</p>
                    <p className="text-xs text-gray-500">Jobs Completed</p>
                </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}