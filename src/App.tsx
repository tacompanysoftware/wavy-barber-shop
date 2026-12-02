import { useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { BARBER_SERVICES } from './data/shopData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(BARBER_SERVICES[0].name);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleBookService = (serviceName: string) => {
    setSelectedService(serviceName);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F5F2ED]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleBookService} />
        <GallerySection />
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          nameInputRef={nameInputRef}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
