import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { Sparkles, Phone, MessageSquareCheck, MapPin, Calendar, Heart } from 'lucide-react';

export default function Footer({ onOpenBooking }) {
  const whatsappMsg = encodeURIComponent("Hello Elite Dental Clinic! I would like to book an appointment.");
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${whatsappMsg}`;

  return (
    <>
      <footer className="bg-[var(--bg-card)] border-t border-[var(--border-color)] pt-20 pb-36 md:pb-20 text-[var(--text-secondary)] relative">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-14">
            
            {/* Col 1: Brand & Tagline */}
            <div className="space-y-4">
              <a href="#hero" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-gradient)] text-white flex items-center justify-center font-bold">
                  <Sparkles size={20} />
                </div>
                <div>
                  <div className="font-heading font-extrabold text-lg text-[var(--text-primary)]">
                    ELITE <span className="gradient-text">DENTAL</span>
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-[var(--text-muted)]">
                    Clinic & Cosmetic Center
                  </div>
                </div>
              </a>

              <p className="text-xs leading-relaxed">
                {CLINIC_INFO.tagline}. Multi-specialty dental clinic in Dwarka providing painless laser endodontics, implants, veneers, and pediatric oral care.
              </p>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 border border-amber-500/20">
                5.0 ★ Rating (146 Verified Reviews)
              </div>
            </div>

            {/* Col 2: Treatments */}
            <div>
              <div className="font-heading font-bold text-sm text-[var(--text-primary)] uppercase tracking-wider mb-4">
                Popular Specialities
              </div>
              <ul className="space-y-2 text-xs">
                <li><a href="#services" className="hover:text-[var(--accent-primary)] transition-colors">Root Canal Treatment (RCT)</a></li>
                <li><a href="#services" className="hover:text-[var(--accent-primary)] transition-colors">Teeth Whitening & Laser Care</a></li>
                <li><a href="#services" className="hover:text-[var(--accent-primary)] transition-colors">Dental Implants & Zirconia Crowns</a></li>
                <li><a href="#services" className="hover:text-[var(--accent-primary)] transition-colors">Invisalign Clear Aligners</a></li>
                <li><a href="#services" className="hover:text-[var(--accent-primary)] transition-colors">Child Dental Care & Fluoride</a></li>
                <li><a href="#services" className="hover:text-[var(--accent-primary)] transition-colors">Smile Makeover & Veneers</a></li>
              </ul>
            </div>

            {/* Col 3: Navigation */}
            <div>
              <div className="font-heading font-bold text-sm text-[var(--text-primary)] uppercase tracking-wider mb-4">
                Quick Navigation
              </div>
              <ul className="space-y-2 text-xs">
                <li><a href="#hero" className="hover:text-[var(--accent-primary)] transition-colors">Home Page</a></li>
                <li><a href="#services" className="hover:text-[var(--accent-primary)] transition-colors">All 17 Services</a></li>
                <li><a href="#quiz" className="hover:text-[var(--accent-primary)] transition-colors">Interactive Smile Quiz</a></li>
                <li><a href="#why-us" className="hover:text-[var(--accent-primary)] transition-colors">Why Choose Us</a></li>
                <li><a href="#reviews" className="hover:text-[var(--accent-primary)] transition-colors">Patient Reviews</a></li>
                <li><a href="#about" className="hover:text-[var(--accent-primary)] transition-colors">About Doctors</a></li>
                <li><a href="#careers" className="hover:text-[var(--accent-primary)] transition-colors">Careers & Hiring</a></li>
                <li><a href="#contact" className="hover:text-[var(--accent-primary)] transition-colors">Clinic Location & Hours</a></li>
              </ul>
            </div>

            {/* Col 4: Contact Info */}
            <div className="space-y-3 text-xs">
              <div className="font-heading font-bold text-sm text-[var(--text-primary)] uppercase tracking-wider mb-4">
                Clinic Location
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[var(--accent-primary)] shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-[var(--accent-primary)] shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="font-bold text-[var(--text-primary)] hover:underline">
                  {CLINIC_INFO.phoneFormatted}
                </a>
              </div>

              <div className="pt-2">
                <div className="font-bold text-[var(--text-primary)] mb-1">Clinic Timings:</div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  Sun - Fri: 10:00 AM–2:00 PM & 5:00 PM–8:00 PM<br />
                  Sat: 10:00 AM–1:00 PM & 5:00 PM–8:00 PM
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-[var(--border-color)]/60 flex flex-col sm:flex-row items-center justify-between text-xs gap-4 text-center sm:text-left">
            <div>
              © {new Date().getFullYear()} Elite Dental Clinic. All Rights Reserved. Designed with precision & care.
            </div>
            <div className="flex items-center gap-1 text-[var(--text-muted)]">
              <span>Crafted for optimal patient experience</span> <Heart size={13} className="text-red-500 fill-current" />
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Floating Bar for Mobile & Desktop */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-xl glass-panel p-2.5 flex items-center justify-between gap-2 shadow-2xl border border-[var(--border-glass)] rounded-2xl animate-fade-in">
        <button
          onClick={onOpenBooking}
          className="btn-primary py-2.5 px-4 text-xs sm:text-sm font-bold flex-1 justify-center shadow-md"
        >
          <Calendar size={16} /> Book Appointment
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp py-2.5 px-4 text-xs sm:text-sm font-bold flex-1 justify-center"
        >
          <MessageSquareCheck size={16} /> WhatsApp
        </a>

        <a
          href={`tel:${CLINIC_INFO.phone}`}
          className="btn-secondary py-2.5 px-3 text-xs sm:text-sm font-bold shrink-0 text-center justify-center"
          title="Direct Call"
        >
          <Phone size={16} />
        </a>
      </div>
    </>
  );
}
