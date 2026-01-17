'use client'; // This component must be client-side to use hooks and setInterval

import React, { useState, useEffect } from "react";
import { Search, MapPin } from "lucide-react";

// --- START FIX ---
// List of category image paths for the cycling hero image
const CATEGORY_IMAGES = [
  "/images/category-plumbing.jpg",
  "/images/category-electrician.jpg",
  "/images/category-cleaning.jpg",
  "/images/category-tutor.jpg",
  "/images/category-cooking.jpg",
  "/images/category-carpentry.jpg", // Using carpentry as General Handyman visual
];

// Use the new list
export default function Hero() {
  // State to hold the current image source URL
  const [currentImage, setCurrentImage] = useState(CATEGORY_IMAGES[0]);

  // Function to get a random image that is not the current one
  const getRandomImage = (current: string): string => {
    let newImage = current;
    // Loop until we find a new image path
    while (newImage === current) {
      const randomIndex = Math.floor(Math.random() * CATEGORY_IMAGES.length);
      newImage = CATEGORY_IMAGES[randomIndex];
    }
    return newImage;
  };

  // Effect hook to start the image cycling timer
  useEffect(() => {
    // Set an interval to change the image every 5 seconds (5000 milliseconds)
    const timer = setInterval(() => {
      setCurrentImage(prevImage => getRandomImage(prevImage));
    }, 5000); // Change image every 5 seconds

    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(timer);
  }, []); // Empty dependency array means this runs only once on mount
// --- END FIX ---


  return (
    <section className="relative bg-[#f8f9fa] pt-12 pb-24 px-6 md:px-12 overflow-hidden">
      
      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-emerald-100/50 text-emerald-600 px-4 py-1 rounded-full text-sm font-medium mb-6 border border-emerald-200">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        Trusted Pros in Yaoundé & Douala
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Text Content & Search */}
        <div className="z-10">
          
          {/* UPDATED SLOGAN */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 leading-tight">
            Find Quality Services. 
            <span className="text-rose-500"> Instantly.</span>
          </h1>
          
          <p className="mt-6 text-gray-500 text-lg max-w-md">
            Your trusted **journey** starts here: Verified local jobbers across Cameroon ready to tackle your home service needs.
          </p>

          {/* Floating Search Box */}
          <form action="/search" className="mt-10 bg-white p-2 rounded-2xl shadow-xl border border-gray-100 flex flex-col md:flex-row items-center gap-2 max-w-xl">
            
            <div className="flex items-center px-4 py-3 flex-1 w-full border-b md:border-b-0 md:border-r border-gray-100">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input 
                type="text" 
                name="service"
                placeholder="What service do you need?" 
                className="w-full outline-none text-gray-700 placeholder-gray-400"
              />
            </div>

            <div className="flex items-center px-4 py-3 flex-1 w-full">
              <MapPin className="w-5 h-5 text-gray-400 mr-3" />
              <input 
                type="text" 
                name="location"
                placeholder="Enter your location (e.g., Yaoundé)" 
                className="w-full outline-none text-gray-700 placeholder-gray-400"
              />
            </div>

            <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold transition-all w-full md:w-auto">
              Find Jobbers
            </button>
          </form>
        </div>

        {/* Right: Stylized Image Container - MODIFIED FOR CYCLING */}
        <div className="relative h-[450px] hidden md:block">
           {/* Background Decoration */}
           <div className="absolute -top-10 left-0 w-48 h-48 bg-emerald-200 rounded-full blur-3xl opacity-30"></div>
           <div className="absolute bottom-0 right-0 w-48 h-48 bg-rose-200 rounded-full blur-3xl opacity-30"></div>
           
           {/* Image Container */}
           <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform translate-y-4">
             <img 
               // Use the state variable for the source
               src={currentImage} 
               alt="Home Service Professional" 
               className="object-cover w-full h-full transition-opacity duration-1000 ease-in-out" // Added transition
               key={currentImage} // Key forces a re-render/fade effect
             />
             
             {/* Floating Badge (Top Rated) */}
             <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg flex items-center gap-3">
               <div className="bg-yellow-100 p-2 rounded-full">
                 <span className="text-yellow-600">★</span>
               </div>
               <div>
                 <p className="font-bold text-gray-800 text-sm">Top Rated</p>
                 <p className="text-xs text-gray-500">Premium Verification</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}