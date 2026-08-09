import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { ShieldCheck, Award, Heart, CheckCircle2, UserCheck, Sparkles } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="section-padding section-divider bg-[var(--bg-primary)] relative">
      <div className="container">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Doctor Portrait */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-[var(--bg-card)]">
                <img
                  src="/images/doctors.png"
                  alt="Elite Dental Clinic Lead Dentists"
                  className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="absolute -bottom-6 -left-6 glass-panel p-4 flex items-center gap-3 border border-[var(--border-glass)] shadow-xl hidden sm:flex">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                  <UserCheck size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm text-[var(--text-primary)]">MDS / BDS Specialists</div>
                  <div className="text-xs text-[var(--text-muted)]">15+ Years Clinical Practice</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Clinic Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="badge badge-teal">About Elite Dental Clinic</div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text-primary)] font-heading leading-tight">
              Setting New Benchmarks in <span className="gradient-text">Painless Dental Excellence</span>
            </h2>

            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Founded with the vision of eradicating dental anxiety, <strong>Elite Dental Clinic</strong> brings premium multi-specialty oral care to Dwarka, Delhi. Our facility is engineered around patient comfort, combining gentle clinical hands with advanced laser endodontics and digital smile design.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center mb-2">
                  <ShieldCheck size={20} />
                </div>
                <h4 className="font-bold text-base text-[var(--text-primary)] font-heading mb-1">Class-B Sterilization</h4>
                <p className="text-xs text-[var(--text-secondary)]">Strict hospital grade 7-step autoclave protocol for 100% infection prevention.</p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                <div className="w-9 h-9 rounded-lg bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center mb-2">
                  <Heart size={20} />
                </div>
                <h4 className="font-bold text-base text-[var(--text-primary)] font-heading mb-1">Compassionate Care</h4>
                <p className="text-xs text-[var(--text-secondary)]">Painless local anesthesia and gentle approach tailored for children and seniors.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--accent-light)] border border-[var(--accent-primary)]/20 flex items-center justify-between gap-4">
              <div>
                <div className="font-bold text-sm text-[var(--accent-primary)] font-heading">Need an Expert Opinion?</div>
                <div className="text-xs text-[var(--text-secondary)]">Consult directly with our chief dental specialists today.</div>
              </div>
              <a href={`tel:${CLINIC_INFO.phone}`} className="btn-primary text-xs py-2 px-4 whitespace-nowrap">
                Call {CLINIC_INFO.phone}
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
