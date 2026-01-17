import { Zap, Wrench, Utensils, Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Mock Gallery Data with different aspect ratios
const galleryItems = [
  { id: 1, title: 'Bathroom Renovation', category: 'Plumbing', image: '/gallery-1.jpg', span: 'col-span-2 row-span-2' }, // Large
  { id: 2, title: 'Electric Wiring Upgrade', category: 'Electrical', image: '/gallery-2.jpg', span: 'col-span-1 row-span-1' },
  { id: 3, title: 'Kitchen Deep Clean', category: 'Cleaning', image: '/gallery-3.jpg', span: 'col-span-1 row-span-2' }, // Vertical
  { id: 4, title: 'New AC Installation', category: 'Electrical', image: '/gallery-4.jpg', span: 'col-span-2 row-span-1' }, // Horizontal
  { id: 5, title: 'Pipe Leak Fix', category: 'Plumbing', image: '/gallery-5.jpg', span: 'col-span-1 row-span-1' },
  { id: 6, title: 'Gourmet Meal Prep', category: 'Cooking', image: '/gallery-6.jpg', span: 'col-span-1 row-span-1' },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-white py-20 px-6 md:px-12">
      <div className="container mx-auto">
        
        <header className="text-center max-w-4xl mx-auto mb-16">
          <p className="text-rose-500 font-semibold mb-2">Our Quality, Visually Proven</p>
          <h1 className="text-5xl font-extrabold text-gray-800">Homiwel Portfolio Showcase</h1>
          <p className="mt-4 text-lg text-gray-600">
            See the high standard of work delivered by our certified Jobbers across various services.
          </p>
        </header>

        {/* --- Creative Masonry Grid --- */}
        <div className="grid grid-cols-4 grid-rows-4 md:grid-rows-3 gap-4 lg:gap-6 auto-rows-fr">
          {galleryItems.map((item) => (
            <div 
              key={item.id} 
              className={`relative overflow-hidden rounded-xl shadow-xl group cursor-pointer ${item.span}`}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Overlay for Info */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-sm font-semibold text-rose-300 uppercase">{item.category}</p>
                <h3 className="text-2xl font-bold text-white leading-tight mt-1">{item.title}</h3>
                <Link href={`/search?category=${item.category}`} className="mt-3 text-emerald-300 hover:text-emerald-100 flex items-center gap-1 text-sm font-semibold transition">
                    Find a Jobber like this <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
            <Link href="/search" className="inline-flex items-center gap-2 bg-emerald-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-600 transition shadow-lg">
                Book a Jobber for your project
            </Link>
        </div>
      </div>
    </div>
  );
}