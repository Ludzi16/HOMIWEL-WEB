"use client";

import Link from "next/link";
import { Menu, Globe } from "lucide-react";
import React from "react";
// Ensure you define useState and useNextRouter if you didn't define them globally
// This is a minimal example, assuming the context handles the state for the toggle

export default function Navbar() {
  const [language, setLanguage] = React.useState('EN'); 

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'EN' ? 'FR' : 'EN'));
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-white shadow-sm sticky top-0 z-50">
      {/* Logo (Icon + Text) */}
      <Link href="/" className="flex items-center gap-2">
        {/* Placeholder for your actual Homiwel Icon */}
        <img 
            src="/images/homiwel-icon.png" 
            alt="Homiwel Icon" 
            className="w-8 h-8 object-contain"
        />
        <span className="text-2xl font-bold flex items-center gap-0.5">
          <span className="text-emerald-500">Homi</span>
          <span className="text-rose-500">wel</span>
        </span>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-8 text-gray-600 font-medium">
        <Link href="/" className="text-emerald-500 hover:text-emerald-600 transition">Home</Link>
        <Link href="/about" className="hover:text-emerald-600 transition">About</Link>
        <Link href="/team" className="hover:text-emerald-600 transition">Team</Link> 
        <Link href="/gallery" className="hover:text-emerald-600 transition">Gallery</Link> 
        <Link href="/search" className="hover:text-emerald-600 transition">Services</Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        
        {/* Bilingual Toggle Feature */}
        <button 
            onClick={toggleLanguage} 
            className="hidden sm:flex items-center gap-1 text-sm text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition border"
        >
            <Globe className="w-4 h-4" />
            <span className="font-semibold">{language}</span>
            <span className="text-gray-400">| {language === 'EN' ? 'FR' : 'EN'}</span>
        </button>

        <Link href="/auth?mode=login" className="text-gray-600 hover:text-black font-medium hidden sm:block">Sign In</Link>
        <Link href="/auth?mode=register" className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full font-medium transition-all shadow-md hover:shadow-lg">
          Get Started
        </Link>
        <Menu className="md:hidden w-6 h-6 text-gray-600 cursor-pointer" />
      </div>
    </nav>
  );
}