import React from 'react';
import { CLINIC_INFO, GOOGLE_REVIEWS } from '../data/clinicData';
import { Star, ExternalLink, Quote, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="section-padding section-divider bg-[var(--bg-secondary)] relative">
      <div className="container">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="badge badge-teal mb-4">Verified Google Social Proof</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text-primary)] font-heading mb-4">
            Patient Stories & <span className="gradient-text">5.0 Star Reviews</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base md:text-lg">
            Read what our happy patients in Dwarka say about their pain-free root canals, smile makeovers, and dental implant experiences.
          </p>

          {/* Big Rating Badge Card */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-6 p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-md">
            <div className="text-center border-r border-[var(--border-color)] pr-6">
              <div className="text-4xl font-extrabold text-[var(--text-primary)] font-heading">5.0</div>
              <div className="flex items-center text-amber-400 gap-1 my-1 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <div className="text-xs font-semibold text-[var(--text-muted)]">Perfect Google Rating</div>
            </div>

            <div className="text-center border-r border-[var(--border-color)] pr-6 hidden sm:block">
              <div className="text-4xl font-extrabold text-[var(--accent-primary)] font-heading">146</div>
              <div className="text-xs font-semibold text-[var(--text-primary)] mt-1">Verified Patient Reviews</div>
              <div className="text-[11px] text-[var(--text-muted)]">100% Genuine Feedback</div>
            </div>

            <div>
              <a
                href={CLINIC_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs py-2.5 px-5 shadow-sm"
              >
                Read All Reviews on Google Maps <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {GOOGLE_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative"
            >
              <Quote className="absolute top-4 right-4 text-[var(--accent-primary)]/15" size={40} />

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full text-white font-bold flex items-center justify-center text-sm shadow-sm"
                    style={{ background: rev.avatarBg }}
                  >
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-[var(--text-primary)]">{rev.author}</div>
                    <div className="text-xs text-[var(--text-muted)]">{rev.date}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                  <span className="text-[11px] font-semibold text-[var(--accent-primary)] bg-[var(--accent-light)] px-2 py-0.5 rounded ml-2">
                    {rev.service}
                  </span>
                </div>

                <p className="text-sm text-[var(--text-secondary)] italic leading-relaxed mb-4">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-color)]/60 flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={13} /> Verified Google Maps Patient
              </div>
            </div>
          ))}
        </div>

        {/* Smile Transformation Showcase */}
        <div className="glass-panel p-6 md:p-10 border border-[var(--border-glass)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="badge badge-teal">Real Results</div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] font-heading">
                Smile Makeover <span className="gradient-text">Transformation</span>
              </h3>
              <p className="text-sm md:text-base text-[var(--text-secondary)]">
                Whether you are looking for porcelain veneers, laser teeth whitening, or clear aligners, we craft natural, radiant smiles tailored to your unique facial features.
              </p>
              
              <ul className="space-y-2 text-xs md:text-sm font-semibold text-[var(--text-primary)]">
                <li className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[var(--accent-primary)]" /> Shade-matched bio-porcelain veneers
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[var(--accent-primary)]" /> Single-session 8-shade laser whitening
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles size={16} className="text-[var(--accent-primary)]" /> Custom digital smile preview before treatment starts
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-2 border-[var(--border-glass)]">
                <img
                  src="/images/smile.png"
                  alt="Radiant Smile Transformation"
                  className="w-full h-[320px] object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-white text-xs font-bold">
                  100% Natural Aesthetics
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
