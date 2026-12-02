import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Facilities from '../components/Facilities';
import PricingPlans from '../components/PricingPlans';
import Reviews from '../components/Reviews';
import LocationSection from '../components/LocationSection';
import Footer from '../components/Footer';
import MobileStickyBar from '../components/MobileStickyBar';

export default function HomePage() {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-[#101113] text-[#efece6]">
      <Navbar />
      <main>
        <Hero />
        <Facilities />
        <PricingPlans />
        <Reviews />
        <LocationSection />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
