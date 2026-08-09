import React from 'react';
import { CLINIC_INFO, WEEKLY_SCHEDULE, getClinicCurrentStatus } from '../data/clinicData';
import { MapPin, Phone, Clock, ExternalLink, Navigation, MessageSquareCheck } from 'lucide-react';

export default function ContactSection() {
  const currentDayIndex = new Date().getDay();
  const status = getClinicCurrentStatus();

  const whatsappMsg = encodeURIComponent("Hello Elite Dental Clinic! I would like to navigate to your clinic / inquire about appointment timings.");
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${whatsappMsg}`;

  return (
    <section id="contact" className="section-padding section-divider bg-[var(--bg-primary)] relative">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="badge badge-teal mb-4">Visit Us Today</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text-primary)] font-heading mb-4">
            Location & <span className="gradient-text">Operating Timings</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base md:text-lg">
            Located conveniently on the Ground Floor of Akshardham Apartment in Sector 19, Dwarka. Open 7 days a week for your dental wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Timings Table & Quick Info */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Realtime Status Banner */}
            <div className="p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-sm flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></div>
                <div>
                  <div className="font-bold text-sm text-[var(--text-primary)]">{status.text}</div>
                  <div className="text-xs text-[var(--text-muted)]">{status.detail}</div>
                </div>
              </div>
              <a href={`tel:${CLINIC_INFO.phone}`} className="btn-primary py-1.5 px-3 text-xs">
                Call Now
              </a>
            </div>

            {/* Weekly Timings Card */}
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 font-heading font-bold text-lg text-[var(--text-primary)] mb-4 pb-3 border-b border-[var(--border-color)]">
                <Clock size={20} className="text-[var(--accent-primary)]" />
                <span>Weekly Consultation Schedule</span>
              </div>

              <div className="space-y-2.5">
                {WEEKLY_SCHEDULE.map((s) => {
                  const isToday = s.dayIndex === currentDayIndex;
                  return (
                    <div
                      key={s.day}
                      className={`flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs p-2.5 rounded-xl transition-all ${isToday ? 'bg-[var(--accent-light)] border border-[var(--accent-primary)]/30 font-bold text-[var(--accent-primary)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-primary)]'}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-16">{s.day}</span>
                        {isToday && <span className="bg-[var(--accent-primary)] text-white text-[10px] px-1.5 py-0.2 rounded font-bold">TODAY</span>}
                      </div>

                      <div className="text-right">
                        <div>Morning: {s.morning}</div>
                        <div>Evening: {s.evening}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Address & Phone Card */}
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm text-[var(--text-primary)] font-heading">Clinic Address</div>
                  <div className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                    {CLINIC_INFO.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[var(--border-color)]">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm text-[var(--text-primary)] font-heading">Direct Helpline</div>
                  <a href={`tel:${CLINIC_INFO.phone}`} className="text-sm font-bold text-[var(--accent-primary)] hover:underline block mt-0.5">
                    {CLINIC_INFO.phoneFormatted}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={CLINIC_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-xs py-2.5"
                >
                  <Navigation size={14} /> Open in Google Maps
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full text-xs py-2.5 text-center justify-center"
                >
                  <MessageSquareCheck size={14} /> WhatsApp
                </a>
              </div>
            </div>

          </div>

          {/* Right Interactive Map Frame */}
          <div className="lg:col-span-7 h-full">
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-3xl p-3 shadow-md h-full flex flex-col justify-between">
              
              <div className="relative rounded-2xl overflow-hidden h-[320px] sm:h-[420px] lg:h-[550px] w-full border border-[var(--border-glass)]">
                {/* Embedded Google Maps iFrame */}
                <iframe
                  title="Elite Dental Clinic Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.486241416954!2d77.0418971!3d28.5858011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1bfacd72e719%3A0x307ae2a9b9bc4ddf!2sElite%20dental%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>

                {/* Floating Map Overlay Tag */}
                <div className="absolute top-4 left-4 bg-[var(--bg-glass)] backdrop-blur-md p-3 rounded-xl border border-[var(--border-glass)] shadow-lg max-w-xs">
                  <div className="font-heading font-bold text-xs text-[var(--text-primary)]">Elite Dental Clinic</div>
                  <div className="text-[11px] text-[var(--text-secondary)]">Flat 89, Sector 19, Dwarka</div>
                  <div className="text-[10px] text-emerald-600 font-semibold mt-1">5.0 ★ (146 Reviews)</div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
