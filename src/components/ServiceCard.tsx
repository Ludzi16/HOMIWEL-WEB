import Link from 'next/link';
import { MessageCircle, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { Jobber } from '@/lib/data'; // Ensure this path is correct

export default function ServiceCard({ jobber }: { jobber: Jobber }) {
  const { id, name, role, rating, jobsDone, pricePerHour, responseTime, isVerified, isTopRated, location, image } = jobber;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="flex justify-between items-start">
        {/* Profile Info */}
        <div className="flex gap-4">
          <div className="relative">
            <img src={image} alt={name} className="w-16 h-16 rounded-full object-cover border-4 border-emerald-100 shadow-md" />
          </div>
          <div>
            <h3 className="font-extrabold text-xl text-gray-800 flex items-center gap-2">
              <Link href={`/jobber/${id}`} className="hover:text-emerald-600 transition">{name}</Link>
            </h3>
            <p className="text-sm text-gray-500 mt-0.5">{role}</p>
            <div className="flex items-center gap-1 mt-2">
              <span className="text-yellow-400">★</span>
              <span className="text-sm font-semibold text-gray-700">{rating}</span>
              <span className="text-xs text-gray-400">({jobsDone} Jobs)</span>
            </div>
          </div>
        </div>
        
        {/* Price & Badges */}
        <div className="text-right flex flex-col items-end">
            {isTopRated && (
                <span className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full mb-1">
                    TOP RATED
                </span>
            )}
            <p className="text-2xl font-black text-emerald-600">
                {pricePerHour.toLocaleString()} XAF
            </p>
            <p className="text-xs text-gray-400">/ hour (Est.)</p>
        </div>
      </div>

      <div className="my-4 border-t border-gray-100"></div>

      {/* Stats and Verification */}
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span className="font-medium">Response: {responseTime} hr</span>
        </div>
        
        <div className="flex items-center gap-2">
            {isVerified ? (
                <span className="flex items-center gap-1 text-blue-600 font-semibold bg-blue-50 px-2 py-1 rounded-full">
                    <ShieldCheck className="w-4 h-4 fill-blue-100" /> Verified
                </span>
            ) : (
                <span className="text-gray-400">Not Verified</span>
            )}
        </div>
      </div>

      {/* Call to Action Buttons */}
      <div className="flex gap-3 mt-5">
        <Link href={`/booking/${id}`} className="flex-1 text-center bg-emerald-500 text-white py-3 rounded-xl text-base font-semibold hover:bg-emerald-600 transition-colors shadow-md">
          Book Now
        </Link>
        {/* Amazing Feature: WhatsApp Chat Link (Crucial for Cameroon) */}
        <a href={`https://wa.me/237${id}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 transition-colors shadow-sm">
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}