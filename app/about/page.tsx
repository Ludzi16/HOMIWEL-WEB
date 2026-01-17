import { Target, Lightbulb, Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Component for Mission/Vision/Values Cards
const ValueCard = ({ icon: Icon, title, description, color }: { icon: any, title: string, description: string, color: string }) => (
  <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 transform transition-transform duration-300 hover:scale-[1.02]">
    <Icon className={`w-8 h-8 ${color} mb-3`} />
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      
      {/* 1. Hero: Mission Statement */}
      <section className="bg-emerald-50 py-20 px-6 md:px-12 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 max-w-4xl mx-auto leading-tight">
          Building Trust, <span className="text-emerald-600">One Service</span> at a Time.
        </h1>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          We are Homiwel, dedicated to connecting homeowners with the most skilled, verified, and reliable local professionals in Cameroon.
        </p>
      </section>

      {/* 2. Our Origin Story (Visual Timeline/Narrative) */}
      <section className="py-20 px-6 md:px-12">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Journey: From Idea to Marketplace</h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2023 in Yaoundé, Homiwel was born out of the frustration of finding reliable and secure home service professionals. We realized that while talent was abundant, trust was scarce.
            </p>
            <p className="text-lg text-gray-600 border-l-4 border-rose-500 pl-4 italic">
              "We aimed to create a platform where verification and user reviews replace guesswork, ensuring a fair and transparent experience for both clients and jobbers."
            </p>
            <Link href="/auth?mode=register" className="mt-8 inline-flex items-center gap-2 bg-rose-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-rose-600 transition shadow-md">
              Join Our Community <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Image Placeholder */}
          <div className="order-1 lg:order-2 h-80 rounded-2xl overflow-hidden shadow-2xl">
            <img src="/images/about-story-placeholder.jpg" alt="Team working" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* 3. Core Values Section (Grid) */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard 
              icon={Target}
              title="Transparency"
              description="Clear pricing, honest reviews, and open communication are non-negotiable for every service."
              color="text-emerald-500"
            />
            <ValueCard 
              icon={Lightbulb}
              title="Innovation"
              description="We constantly seek new ways to improve the booking process, from our app to our map view."
              color="text-blue-500"
            />
            <ValueCard 
              icon={Heart}
              title="Community First"
              description="We support local Cameroonian jobbers, helping them grow their business and financial stability."
              color="text-rose-500"
            />
          </div>
        </div>
      </section>

    </div>
  );
}