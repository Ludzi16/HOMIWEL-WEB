import { ShieldCheck, Smile, Headset } from 'lucide-react';

const trustPoints = [
  { 
    title: 'Verified Professionals', 
    description: 'Every jobber is background-checked and skills-tested for your safety.',
    icon: ShieldCheck,
  },
  { 
    title: 'Satisfaction Guarantee', 
    description: 'We ensure job quality. If you’re not satisfied, we work to make it right.',
    icon: Smile,
  },
  { 
    title: '24/7 Local Support', 
    description: 'Our dedicated team is always available via phone or WhatsApp for quick resolution.',
    icon: Headset,
  },
];

export default function TrustSection() {
  return (
    <section className="py-20 px-6 md:px-12 bg-emerald-50">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Your Security is Our Priority
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {trustPoints.map((point) => (
            <div key={point.title} className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-100">
              <div className="mx-auto w-max p-4 bg-emerald-100 rounded-full mb-4">
                <point.icon className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="font-bold text-xl text-gray-800 mb-2">{point.title}</h3>
              <p className="text-gray-600">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}