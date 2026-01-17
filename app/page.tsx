import Hero from '../src/components/Hero';
import CategoryGrid from '../src/components/CategoryGrid';
import TrustSection from '../src/components/TrustSection';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="py-16 px-6 md:px-12 bg-white">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Popular Services Near You</h2>
        <CategoryGrid />
      </section>
      <TrustSection />
      {/* More sections (Testimonials, CTA) will go here */}
    </>
  );
}