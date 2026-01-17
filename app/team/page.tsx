import Link from 'next/link';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const teamMembers = [
  { name: 'Maxwell F. Godeo', role: 'Founder & CEO', bio: 'Visionary leader driving digital transformation in local services.', image: '/team-1.jpg' },
  { name: 'Fondze Alphonse Berinyuy', role: 'Head of Technology', bio: 'Architect of our seamless marketplace and real-time mapping engine.', image: '/team-2.jpg' },
  { name: 'Andin Desline Favour', role: 'Project Manager', bio: 'Ensures every jobber is rigorously vetted for quality and safety.', image: '/team-3.jpg' },
  { name: 'Amambua Hounela Wandja Brinda', role: 'Human Resource Officer', bio: 'The voice of our users and the champion of our local jobbers.', image: '/team-4.jpg' },
  { name: 'Mambo Annabelle Awah', role: 'Software Engineer', bio: 'Graphic design , expert in web designing with strong problem solving.', image: '/team-5.jpg' },
  { name: 'Nde Ludwing Gael Ndisah', role: 'Web developer ', bio: 'web design , expert in web creation and back-end web design.', image: '/team-6.jpeg' },
  
];

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-20 px-6 md:px-12">
      <div className="container mx-auto">
        
        <header className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-emerald-600 font-semibold mb-2">The People Behind the Platform</p>
          <h1 className="text-5xl font-extrabold text-gray-800">Meet Our Dedicated Team</h1>
          <p className="mt-4 text-lg text-gray-600">
            We are a small, passionate team committed to solving the challenge of service discovery in Cameroon.
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <div key={member.name} className="bg-white rounded-2xl p-6 text-center shadow-xl border border-gray-100 group transition-all duration-300 hover:shadow-2xl">
              
              {/* Image with Hover Effect */}
              <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden mb-5 border-4 border-emerald-500/20 group-hover:border-emerald-500 transition-colors">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>

              <h3 className="text-2xl font-bold text-gray-800">{member.name}</h3>
              <p className="text-rose-500 font-medium mb-4">{member.role}</p>
              <p className="text-sm text-gray-600 h-12 overflow-hidden">{member.bio}</p>

              {/* Social Icons */}
              <div className="flex justify-center gap-4 mt-5 pt-4 border-t border-gray-100">
                <Link href="#" className="text-gray-400 hover:text-blue-600 transition">
                  <Linkedin className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-blue-400 transition">
                  <Twitter className="w-5 h-5" />
                </Link>
                <Link href="#" className="text-gray-400 hover:text-emerald-500 transition">
                  <Mail className="w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}