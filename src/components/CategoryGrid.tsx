// FILE: components/CategoryGrid.tsx

// Remove unused icon imports if you are switching to images
// import { Zap, Wrench, Utensils, House, Baby, HardHat } from 'lucide-react'; 

const categories = [
  { 
    name: 'Electrical Repairs', 
    price: '8,000 XAF/hr', 
    image: '/images/category-electrician.jpg', // New image path
    link: '/search?service=electrician' // Adding a link for functionality
  },
  { 
    name: 'Plumbing Services', 
    price: '7,500 XAF/hr', 
    image: '/images/category-plumbing.jpg', // New image path
    link: '/search?service=plumber' 
  },
  { 
    name: 'Home Cleaning', 
    price: '5,000 XAF/hr', 
    image: '/images/category-cleaning.jpg', // New image path
    link: '/search?service=cleaning' 
  },
  { 
    name: 'Private Tutoring', 
    price: '6,000 XAF/hr', 
    image: '/images/category-tutor.jpg', // New image path
    link: '/search?service=tutoring' 
  },
  { 
    name: 'Professional Cooking', 
    price: '10,000 XAF/hr', 
    image: '/images/category-cooking.jpg', // New image path
    link: '/search?service=chef' 
  },
  { 
    name: 'General Handyman', 
    price: '9,000 XAF/hr', 
    image: '/images/category-carpentry.jpg', // Using carpentry image as a placeholder for handyman
    link: '/search?service=handyman' 
  },
];

export default function CategoryGrid() {
  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((category) => (
          // Wrapped the card in a Next.js Link for navigation
          <a
            key={category.name}
            href={category.link}
            className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer transform hover:-translate-y-1 overflow-hidden"
          >
            
            {/* 1. Category Image */}
            <div className="w-full h-32 overflow-hidden">
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            
            <div className="p-4">
              {/* 2. Category Title */}
              <h3 className="font-bold text-lg text-gray-800 group-hover:text-emerald-600 transition truncate">
                {category.name}
              </h3>
              
              {/* 3. Price */}
              <p className="text-sm text-gray-500 mt-1">
                From <span className="font-semibold text-gray-700">{category.price}</span>
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}