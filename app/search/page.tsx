'use client';

import { useState } from 'react';
import { SlidersHorizontal, Map, List, Search, MapPin } from 'lucide-react';
import ServiceCard from '../../src/components/ServiceCard';
import { mockJobbers, Jobber } from '@/lib/data';

// --- Placeholder for the Map Component ---
const MapViewPlaceholder = ({ jobbers }: { jobbers: Jobber[] }) => (
  <div className="relative h-full bg-gray-200 rounded-xl overflow-hidden shadow-xl">
    <div className="absolute top-0 left-0 w-full h-full bg-gray-400 opacity-20 flex items-center justify-center">
      <h3 className="text-3xl font-bold text-gray-800 p-4 bg-white rounded-lg shadow-2xl">
        Map View (Integration Required)
      </h3>
    </div>
    {/* Visual cue for jobber locations */}
    {jobbers.map((jobber) => (
        <MapPin 
            key={jobber.id}
            className="absolute text-rose-500 w-8 h-8 drop-shadow-lg animate-bounce" 
            style={{ 
                top: `${40 + jobber.lat * 5}%`, // Simulate position based on lat/lng
                left: `${20 + jobber.lng * 4}%`
            }} 
        />
    ))}
  </div>
);
// ----------------------------------------

export default function SearchResultsPage() {
  // Simple state management for filtering and view mode
  const [filters, setFilters] = useState({ city: 'Yaoundé', minPrice: 5000, isVerified: false });
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  // --- Filtering Logic ---
  const filteredJobbers = mockJobbers.filter(jobber => {
    let match = true;
    if (filters.city !== 'All' && jobber.city !== filters.city) match = false;
    if (jobber.pricePerHour < filters.minPrice) match = false;
    if (filters.isVerified && !jobber.isVerified) match = false;
    return match;
  });

  const handleFilterChange = (key: keyof typeof filters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-6 pb-12 px-6 md:px-12">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          {filteredJobbers.length} Jobbers Found in {filters.city}
        </h1>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* 1. Filter Sidebar (Creative Design) */}
          <aside className="lg:col-span-1 p-6 bg-white rounded-xl shadow-xl h-full border border-gray-100 sticky top-24 self-start">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2 border-b pb-3">
                <SlidersHorizontal className="w-5 h-5 text-emerald-500" /> Filter Results
            </h2>

            {/* Location Filter */}
            <div className="mb-6">
              <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
              <select
                id="city"
                value={filters.city}
                onChange={(e) => handleFilterChange('city', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 transition"
              >
                <option value="Yaoundé">Yaoundé</option>
                <option value="Douala">Douala</option>
                <option value="Limbe">Limbe</option>
                <option value="All">All Cities</option>
              </select>
            </div>

            {/* Price Range Filter (Slider) */}
            <div className="mb-6">
              <label htmlFor="price" className="block text-sm font-semibold text-gray-700 mb-2">
                Max Hourly Rate: {filters.minPrice.toLocaleString()} XAF
              </label>
              <input
                id="price"
                type="range"
                min="5000"
                max="15000"
                step="500"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', parseInt(e.target.value))}
                className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer range-sm"
                style={{ accentColor: '#10B981' }}
              />
            </div>
            
            {/* Verification Toggle (Video Feature) */}
            <div className="mb-6 flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <label htmlFor="verified" className="text-sm font-semibold text-blue-700">
                    Background Verified Only
                </label>
                <input
                    id="verified"
                    type="checkbox"
                    checked={filters.isVerified}
                    onChange={(e) => handleFilterChange('isVerified', e.target.checked)}
                    className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 transition"
                />
            </div>

            <button className="w-full bg-rose-500 text-white py-3 rounded-lg font-semibold hover:bg-rose-600 transition-colors">
                Apply Filters
            </button>
          </aside>

          {/* 2. Main Content (Listings and Map Toggle) */}
          <div className="lg:col-span-3">
            
            {/* View Mode Toggle (Innovative Feature) */}
            <div className="flex justify-end mb-6">
                <div className="inline-flex rounded-xl bg-white p-1 shadow-md border border-gray-200">
                    <button 
                        onClick={() => setViewMode('list')} 
                        className={`px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold transition ${viewMode === 'list' ? 'bg-emerald-500 text-white shadow-lg' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <List className="w-5 h-5" /> List View
                    </button>
                    <button 
                        onClick={() => setViewMode('map')} 
                        className={`px-4 py-2 flex items-center gap-2 rounded-lg text-sm font-semibold transition ${viewMode === 'map' ? 'bg-emerald-500 text-white shadow-lg' : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                        <Map className="w-5 h-5" /> Map View
                    </button>
                </div>
            </div>

            {/* Display Area */}
            <div className={viewMode === 'list' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'h-[600px]'}>
              {viewMode === 'list' ? (
                // List View: Display Jobber Cards
                filteredJobbers.length > 0 ? (
                    filteredJobbers.map(jobber => (
                        <ServiceCard key={jobber.id} jobber={jobber} />
                    ))
                ) : (
                    <div className="col-span-full p-12 bg-white rounded-xl text-center text-gray-500">
                        No jobbers match your criteria. Try widening your search!
                    </div>
                )
              ) : (
                // Map View: Innovative Feature Display
                <MapViewPlaceholder jobbers={filteredJobbers} />
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}