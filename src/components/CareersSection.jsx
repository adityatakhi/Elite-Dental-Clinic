import React, { useState } from 'react';
import { CAREER_POSITIONS, CLINIC_INFO } from '../data/clinicData';
import { Briefcase, Send, CheckCircle2, X, User, Mail, Phone, FileText } from 'lucide-react';

export default function CareersSection() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!applicantName || !applicantPhone) {
      alert("Please enter your name and phone number.");
      return;
    }
    setSubmitted(true);
  };

  const closeModal = () => {
    setSelectedJob(null);
    setSubmitted(false);
    setApplicantName('');
    setApplicantPhone('');
    setApplicantEmail('');
  };

  return (
    <section id="careers" className="section-padding section-divider bg-[var(--bg-secondary)] relative">
      <div className="container max-w-5xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="badge badge-teal mb-4">Join Our Growing Team</div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text-primary)] font-heading mb-4">
            Careers at <span className="gradient-text">Elite Dental</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base md:text-lg">
            Are you a passionate dental practitioner, hygienist, or patient coordinator? Join one of Dwarka's top-rated dental care teams.
          </p>
        </div>

        {/* Positions List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {CAREER_POSITIONS.map((pos) => (
            <div
              key={pos.id}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-sm hover:border-[var(--accent-primary)] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-light)] text-[var(--accent-primary)] flex items-center justify-center mb-3">
                  <Briefcase size={20} />
                </div>

                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-primary)] bg-[var(--accent-light)] px-2.5 py-1 rounded-md">
                  {pos.type}
                </span>

                <h3 className="text-lg font-bold text-[var(--text-primary)] font-heading mt-3 mb-2">
                  {pos.title}
                </h3>

                <div className="text-xs font-semibold text-[var(--text-muted)] mb-3">
                  Required: {pos.experience}
                </div>

                <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                  {pos.description}
                </p>
              </div>

              <button
                onClick={() => setSelectedJob(pos)}
                className="btn-secondary w-full py-2 text-xs font-semibold"
              >
                Apply for Position
              </button>
            </div>
          ))}
        </div>

      </div>

      {/* Application Form Modal */}
      {selectedJob && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card p-6 md:p-8" onClick={(e) => e.stopPropagation()}>
            
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--border-color)]">
              <div>
                <div className="text-xs font-bold text-[var(--accent-primary)] uppercase">Job Application</div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] font-heading">{selectedJob.title}</h3>
              </div>
              <button onClick={closeModal} className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                <X size={20} />
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[var(--text-primary)] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[var(--text-primary)] mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Enter contact number"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[var(--text-primary)] mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-[var(--border-color)]">
                  <button type="button" onClick={closeModal} className="btn-secondary text-xs py-2.5 px-4">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary text-xs py-2.5 px-5">
                    <Send size={14} /> Submit Application
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6">
                <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-3" />
                <h4 className="text-xl font-bold text-[var(--text-primary)] mb-1 font-heading">Application Received!</h4>
                <p className="text-xs text-[var(--text-secondary)] mb-6">
                  Thank you, {applicantName}. Our recruitment coordinator will reach out to you via {applicantPhone} regarding next steps.
                </p>
                <button onClick={closeModal} className="btn-secondary text-xs py-2 px-6">
                  Close Window
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
}
