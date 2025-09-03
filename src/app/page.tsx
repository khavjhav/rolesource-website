import Header from '../components/Header';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection'
import Footer from '../components/Footer';

// The main page component that assembles all the sections.
export default function Home() {
  return (
    <div className="bg-white text-gray-800 font-inter">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
