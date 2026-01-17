import Link from 'next/link';
// FIX: Changed GooglePlayStore to Play
import { Mail, Phone, MapPin, Apple, Play, Facebook, Twitter, Instagram } from 'lucide-react'; 

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 border-b border-gray-700 pb-10">
          
          {/* Column 1: Logo & Mission */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-3xl font-bold flex items-center gap-1 mb-4">
              <span className="text-emerald-400">Homi</span>
              <span className="text-rose-400">wel</span>
            </Link>
            <p className="text-sm">
              Connecting you with trusted, local service professionals across Cameroon, quickly and reliably.
            </p>
            <div className="flex gap-4 mt-6">
              <Link href="#" className="text-gray-400 hover:text-emerald-400"><Facebook className="w-5 h-5" /></Link>
              <Link href="#" className="text-gray-400 hover:text-emerald-400"><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="text-gray-400 hover:text-emerald-400"><Instagram className="w-5 h-5" /></Link>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#" className="hover:text-white transition">Book a Cleaner</Link></li>
              <li><Link href="#" className="hover:text-white transition">Hire a Plumber</Link></li>
              <li><Link href="#" className="hover:text-white transition">Find a Tutor</Link></li>
              <li><Link href="#" className="hover:text-white transition">Jobber Login</Link></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/team" className="hover:text-white transition">Our Team</Link></li>
              <li><Link href="#" className="hover:text-white transition">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition">Press</Link></li>
              <li><Link href="#" className="hover:text-white transition">Blog</Link></li>
            </ul>
          </div>

          {/* Column 4: Support & Contact */}
          <div className="col-span-2 md:col-span-2">
            <h4 className="text-lg font-semibold text-white mb-4">Contact & Support</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-emerald-400" />
                <p>support@homiwel.com</p>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-emerald-400" />
                <p>+237 6xx xxx xxx (WhatsApp Available)</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-emerald-400" />
                <p>Head Office: Yaoundé, Cameroon</p>
              </li>
            </ul>

            {/* App Downloads */}
            <div className="mt-6 flex gap-4">
                <button className="flex items-center gap-2 bg-gray-700 hover:bg-black text-white px-4 py-2 rounded-lg transition">
                    {/* FIX: Use the corrected icon name Play */}
                    <Play className="w-5 h-5" />
                    Play Store
                </button>
                <button className="flex items-center gap-2 bg-gray-700 hover:bg-black text-white px-4 py-2 rounded-lg transition">
                    <Apple className="w-5 h-5" />
                    App Store
                </button>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 pt-4 text-center text-sm border-t border-gray-800">
          &copy; {new Date().getFullYear()} Homiwel. All rights reserved. | <Link href="#" className="hover:text-white">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}