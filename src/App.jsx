import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import TreatmentQuiz from './components/TreatmentQuiz';
import WhyUsSection from './components/WhyUsSection';
import ReviewsSection from './components/ReviewsSection';
import AboutSection from './components/AboutSection';
import CareersSection from './components/CareersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AppointmentModal from './components/AppointmentModal';

export default function App() {
  const [theme, setTheme] = useState('teal'); // 'teal', 'dark', 'emerald'
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleOpenBooking = (serviceName = '') => {
    setSelectedServiceForBooking(serviceName);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedServiceForBooking('');
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      
      {/* Navigation Header */}
      <Navbar
        activeTheme={theme}
        setTheme={setTheme}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <ServicesSection onSelectServiceToBook={(sName) => handleOpenBooking(sName)} />
        <TreatmentQuiz onBookRecommendedService={(sName) => handleOpenBooking(sName)} />
        <WhyUsSection />
        <ReviewsSection />
        <AboutSection />
        <CareersSection />
        <ContactSection />
      </main>

      {/* Site Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Global Interactive Booking Modal */}
      <AppointmentModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialService={selectedServiceForBooking}
      />

    </div>
  );
}
