import React, { useState } from 'react';
import { DENTAL_SERVICES } from '../data/clinicData';
import { Search, Sparkles, ShieldCheck, Activity, Crown, Anchor, Sun, Smile, Grid, Layers, HeartPulse, Scissors, Shield, Award, Feather, Zap, CheckCircle2, Clock, ArrowRight, X, Calendar } from 'lucide-react';

const iconMap = {
  Sparkles, ShieldCheck, Activity, Crown, Anchor, Sun, Smile, Grid, Layers,
  HeartPulse, Scissors, Shield, Award, Feather, Zap, CheckCircle2
};

export default function ServicesSection({ onSelectServiceToBook }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeDetailModal, setActiveDetailModal] = useState(null);

  const categories = [
    'All', 'Preventive Care', 'Cosmetic Dentistry', 'Restorative Dentistry',
    'Orthodontics', 'Endodontics', 'Pediatric & Preventive', 'General Surgery'
  ];

  const filteredServices = DENTAL_SERVICES.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="services" className="section-padding section-divider bg-[var(--bg-secondary)]">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge badge-teal">Our Specialties</div>
          <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-[var(--text-primary)] font-heading">
            Dental Treatments <span className="gradient-text">We Offer</span>
          </h2>
          <p className="text-[var(--text-secondary)]">
            From routine prophylaxis to complex full-mouth rehabilitation — 17 specialized procedures using state-of-the-art technology.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-3 mb-8 shadow-sm flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
            <input
              type="text"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] text-sm focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto w-full md:w-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-[var(--accent-primary)] text-white shadow-sm' : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:bg-[var(--accent-light)] hover:text-[var(--accent-primary)] border border-[var(--border-color)]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)]">
            <Search className="mx-auto text-[var(--text-muted)] mb-3" size={36} />
            <div className="text-base font-bold text-[var(--text-primary)]">No matching treatments</div>
            <div className="text-sm text-[var(--text-secondary)] mt-1">Try a different search or category.</div>
            <button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} className="btn-secondary text-xs mt-4 py-2 px-4">
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredServices.map((service) => {
              const IconComp = iconMap[service.icon] || Sparkles;
              return (
                <div
                  key={service.id}
                  className="card group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[var(--accent-primary)]/[0.04] rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform duration-500"></div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-11 h-11 rounded-xl bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <IconComp size={22} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-primary)] bg-[var(--accent-light)] px-2 py-0.5 rounded">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1.5 font-heading group-hover:text-[var(--accent-primary)] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2 leading-relaxed">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-color)] flex items-center justify-between gap-2 mt-auto">
                    <button
                      onClick={() => setActiveDetailModal(service)}
                      className="text-xs font-bold text-[var(--accent-primary)] hover:underline flex items-center gap-1"
                    >
                      Details <ArrowRight size={13} />
                    </button>

                    <button
                      onClick={() => onSelectServiceToBook(service.title)}
                      className="btn-primary py-1.5 px-3 text-xs"
                    >
                      <Calendar size={12} /> Book
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {activeDetailModal && (
        <div className="modal-overlay" onClick={() => setActiveDetailModal(null)}>
          <div className="modal-card p-6 md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-5 pb-4 border-b border-[var(--border-color)]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-primary)] text-white flex items-center justify-center">
                  {React.createElement(iconMap[activeDetailModal.icon] || Sparkles, { size: 22 })}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[var(--accent-primary)] uppercase tracking-wider">
                    {activeDetailModal.category}
                  </span>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] font-heading">
                    {activeDetailModal.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActiveDetailModal(null)}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)] transition-all"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-[var(--text-secondary)] text-sm mb-5 leading-relaxed">
              {activeDetailModal.description}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-5 p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)]">
              <div>
                <div className="text-[11px] text-[var(--text-muted)] font-semibold flex items-center gap-1 mb-0.5">
                  <Clock size={12} /> Duration
                </div>
                <div className="text-sm font-bold text-[var(--text-primary)]">{activeDetailModal.duration}</div>
              </div>
              <div>
                <div className="text-[11px] text-[var(--text-muted)] font-semibold flex items-center gap-1 mb-0.5">
                  <Sparkles size={12} /> Frequency
                </div>
                <div className="text-sm font-bold text-[var(--text-primary)]">{activeDetailModal.recommendedInterval}</div>
              </div>
            </div>

            <div className="mb-5">
              <div className="text-sm font-bold text-[var(--text-primary)] mb-2 font-heading">Key Highlights:</div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeDetailModal.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] bg-[var(--bg-card)] p-2 rounded-lg border border-[var(--border-color)]">
                    <CheckCircle2 size={14} className="text-[var(--accent-primary)] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-[var(--border-color)]">
              <button onClick={() => setActiveDetailModal(null)} className="btn-secondary text-xs py-2 px-4">
                Close
              </button>
              <button
                onClick={() => {
                  const serviceName = activeDetailModal.title;
                  setActiveDetailModal(null);
                  onSelectServiceToBook(serviceName);
                }}
                className="btn-primary text-xs py-2 px-5"
              >
                <Calendar size={14} /> Book This Treatment
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
