import React from 'react';
import { CLINIC_USPS } from '../data/clinicData';
import { ShieldAlert, Sparkles, Award, Clock, HelpCircle, ShieldCheck, CheckCircle } from 'lucide-react';

const iconMap = {
  ShieldAlert: ShieldAlert,
  Sparkles: Sparkles,
  Award: Award,
  Clock: Clock,
  HelpCircle: HelpCircle,
  Sparkle: ShieldCheck
};

export default function WhyUsSection() {
  return (
    <section id="why-us" className="section-padding section-divider bg-[var(--bg-primary)] relative">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="badge badge-teal mb-4">Painless & Precision Excellence</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text-primary)] font-heading mb-4">
            Why Patients Choose <span className="gradient-text">Elite Dental Clinic</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base md:text-lg">
            We combine high-precision digital technology with compassionate, gentle patient care to ensure every visit is comfortable, stress-free, and rewarding.
          </p>
        </div>

        {/* Top Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {CLINIC_USPS.map((usp, idx) => {
            const IconComp = iconMap[usp.icon] || ShieldCheck;
            return (
              <div
                key={idx}
                className="glass-panel p-6 border border-[var(--border-glass)] hover:border-[var(--accent-primary)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComp size={24} />
                  </div>

                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 font-heading">
                    {usp.title}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {usp.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border-color)]/50 text-xs font-semibold text-[var(--accent-primary)] flex items-center gap-1">
                  <CheckCircle size={14} /> Verified Standard
                </div>
              </div>
            );
          })}
        </div>

        {/* Technology Showcase Banner */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-3xl p-6 md:p-10 shadow-lg relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="badge badge-teal">Advanced Clinical Infrastructure</div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] font-heading">
                State-of-the-Art <span className="gradient-text">Painless Dental Technology</span>
              </h3>
              <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                At Elite Dental Clinic, we invest in the latest digital diagnostic tools and soft-tissue lasers to reduce treatment time, eliminate drill vibration discomfort, and maximize precision.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]"></span> 3D Intraoral Scanner
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]"></span> Laser Whitening System
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]"></span> Rotary Endodontic RCT
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)]"></span> Digital RVG X-Ray
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-[var(--border-glass)]">
                <img
                  src="/images/tech.png"
                  alt="Painless Dental Laser Equipment"
                  className="w-full h-[320px] object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-xs font-semibold">
                  Sterile Laser & Digital Scanner Suite
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
