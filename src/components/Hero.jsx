import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { Calendar, Phone, Star, ShieldCheck, Sparkles, Award, MessageSquareCheck } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  const whatsappMsg = encodeURIComponent("Hello Elite Dental Clinic! I would like to inquire about a dental treatment appointment.");
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${whatsappMsg}`;

  return (
    <section id="hero" className="section-padding section-divider overflow-hidden bg-[var(--bg-primary)]">
      {/* Subtle glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[var(--accent-primary)]/6 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start gap-5 text-center sm:text-left">
            
            {/* Google Rating Badge */}
            <a
              href={CLINIC_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm hover:border-[var(--accent-primary)] transition-all text-xs font-semibold"
            >
              <div className="flex items-center text-amber-400 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" />
                ))}
              </div>
              <span className="text-[var(--text-primary)]">5.0</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-[var(--accent-primary)] font-bold">146 Google Reviews</span>
            </a>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold leading-[1.12] text-[var(--text-primary)] font-heading tracking-tight">
              Transform Your Smile With{' '}
              <span className="gradient-text">Painless Precision</span> Care
            </h1>

            {/* Subheading */}
            <p className="text-base lg:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
              Welcome to <strong className="text-[var(--text-primary)]">Elite Dental Clinic</strong> in Dwarka, Delhi. Experience state-of-the-art digital dentistry, laser whitening, single-sitting RCTs, and personalized cosmetic makeovers.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 w-full sm:w-auto pt-1">
              <button onClick={onOpenBooking} className="btn-primary py-3 px-6 w-full sm:w-auto">
                <Calendar size={18} /> Book Appointment
              </button>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp py-3 px-5 w-full sm:w-auto">
                <MessageSquareCheck size={18} /> WhatsApp
              </a>

              <a href={`tel:${CLINIC_INFO.phone}`} className="btn-secondary py-3 px-5 w-full sm:w-auto">
                <Phone size={16} /> Call Clinic
              </a>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-[var(--border-color)] w-full mt-1">
              {[
                { icon: ShieldCheck, title: "100% Painless", sub: "Laser & Micro-Tech" },
                { icon: Award, title: "17+ Services", sub: "Multi-Specialty" },
                { icon: Sparkles, title: "Class-B Sterile", sub: "Hospital Standard" },
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                    <feat.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-xs text-[var(--text-primary)] truncate">{feat.title}</div>
                    <div className="text-[11px] text-[var(--text-muted)] truncate">{feat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5 relative w-full">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[var(--border-color)]">
                <img
                  src="/images/hero.png"
                  alt="Elite Dental Clinic Interior"
                  className="w-full h-[280px] sm:h-[340px] lg:h-[380px] object-cover hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white p-3 backdrop-blur-sm bg-black/30 rounded-xl border border-white/10">
                  <div className="font-heading font-bold text-sm">Elite Dental Clinic</div>
                  <div className="text-[11px] text-white/75">Ground Floor, Akshardham Apartment, Sector 19, Dwarka</div>
                </div>
              </div>

              {/* Floating Card - Top Left */}
              <div className="absolute -top-4 -left-4 glass-panel p-3 flex items-center gap-3 shadow-lg hidden sm:flex">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-sm">
                  5.0★
                </div>
                <div>
                  <div className="font-bold text-xs text-[var(--text-primary)]">146 Google Reviews</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Verified Satisfaction</div>
                </div>
              </div>

              {/* Floating Card - Bottom Right */}
              <div className="absolute -bottom-4 -right-4 glass-panel p-3 flex items-center gap-2.5 shadow-lg hidden sm:flex">
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-primary)] text-white flex items-center justify-center">
                  <Sparkles size={18} />
                </div>
                <div>
                  <div className="font-bold text-xs text-[var(--text-primary)]">Open 7 Days</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Morning & Evening</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
