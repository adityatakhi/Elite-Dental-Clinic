import React, { useState, useEffect } from 'react';
import { CLINIC_INFO, DENTAL_SERVICES } from '../data/clinicData';
import { X, Calendar, Clock, User, Phone, CheckCircle2, MessageSquareCheck, Sparkles, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AppointmentModal({ isOpen, onClose, initialService = '' }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(initialService || DENTAL_SERVICES[0].title);
  const [appointmentDate, setAppointmentDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM (Morning Shift)');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isEmergency, setIsEmergency] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  if (!isOpen) return null;

  const availableSlots = [
    "10:00 AM (Morning Shift)",
    "10:30 AM (Morning Shift)",
    "11:30 AM (Morning Shift)",
    "12:30 PM (Morning Shift)",
    "01:30 PM (Morning Shift)",
    "05:00 PM (Evening Shift)",
    "05:45 PM (Evening Shift)",
    "06:30 PM (Evening Shift)",
    "07:15 PM (Evening Shift)",
  ];

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!patientName || !patientPhone) {
      alert("Please fill in your name and contact phone number.");
      return;
    }

    setConfirmed(true);
    try {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    } catch (err) {}
  };

  const getWhatsAppMessage = () => {
    const text = `Hello Elite Dental Clinic! 👋\nI would like to book a dental appointment:\n\n👤 *Patient Name:* ${patientName}\n📞 *Phone:* ${patientPhone}\n🦷 *Treatment:* ${selectedService}\n📅 *Preferred Date:* ${appointmentDate}\n⏰ *Time Slot:* ${selectedSlot}\n${isEmergency ? '⚠️ *EMERGENCY CARE REQUESTED*\n' : ''}${notes ? `📝 *Notes:* ${notes}\n` : ''}\nPlease confirm my appointment slot. Thank you!`;
    return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  const resetForm = () => {
    setStep(1);
    setConfirmed(false);
    setPatientName('');
    setPatientPhone('');
    setNotes('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={resetForm}>
      <div className="modal-card p-4 sm:p-6 md:p-8" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent-gradient)] text-white flex items-center justify-center shadow-sm">
              <Calendar size={20} />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[var(--text-primary)] font-heading">
                Book <span className="gradient-text">Appointment</span>
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">Elite Dental Clinic, Dwarka Sector 19</p>
            </div>
          </div>
          <button onClick={resetForm} className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)]">
            <X size={20} />
          </button>
        </div>

        {!confirmed ? (
          <form onSubmit={handleSubmitBooking}>
            
            {/* Step 1: Select Service & Emergency Toggle */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5">
                  Select Required Dental Treatment
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                >
                  {DENTAL_SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title} ({s.category})
                    </option>
                  ))}
                </select>
              </div>

              {/* Emergency Checkbox */}
              <label className="flex items-center gap-3 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isEmergency}
                  onChange={(e) => setIsEmergency(e.target.checked)}
                  className="w-4 h-4 rounded text-[var(--accent-primary)] focus:ring-0"
                />
                <div>
                  <div className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1">
                    <AlertCircle size={14} /> Urgent / Emergency Pain Relief Request
                  </div>
                  <div className="text-[11px] text-amber-600/80 dark:text-amber-400/80">Priority slot assignment for severe toothache</div>
                </div>
              </label>

              {/* Step 2: Date & Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5 flex items-center gap-1">
                    <Calendar size={14} /> Preferred Date
                  </label>
                  <input
                    type="date"
                    value={appointmentDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1.5 flex items-center gap-1">
                    <Clock size={14} /> Available Time Slot
                  </label>
                  <select
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  >
                    {availableSlots.map((slot, idx) => (
                      <option key={idx} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 3: Patient Information */}
              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1 flex items-center gap-1">
                    <User size={14} /> Full Patient Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1 flex items-center gap-1">
                    <Phone size={14} /> Mobile Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9319343046"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] mb-1">
                    Additional Notes / Symptoms (Optional)
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Describe any sensitivity, tooth history or preferences..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-4 border-t border-[var(--border-color)]">
              <button type="button" onClick={resetForm} className="btn-secondary text-sm py-2.5 px-5">
                Cancel
              </button>
              <button type="submit" className="btn-primary text-sm py-2.5 px-6">
                Confirm & Request Slot
              </button>
            </div>

          </form>
        ) : (
          /* Confirmation Success View */
          <div className="text-center py-6 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
              <CheckCircle2 size={36} />
            </div>

            <h4 className="text-2xl font-extrabold text-[var(--text-primary)] font-heading mb-2">
              Appointment Slot Reserved!
            </h4>

            <p className="text-xs text-[var(--text-secondary)] mb-6">
              Thank you, <strong>{patientName}</strong>. Your appointment request for <strong>{selectedService}</strong> on <strong>{appointmentDate}</strong> at <strong>{selectedSlot}</strong> has been drafted.
            </p>

            <div className="bg-[var(--bg-primary)] p-4 rounded-xl border border-[var(--border-color)] text-left text-xs space-y-2 mb-6 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)] font-semibold">Clinic Name:</span>
                <span className="font-bold text-[var(--text-primary)]">{CLINIC_INFO.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)] font-semibold">Address:</span>
                <span className="font-bold text-[var(--text-primary)]">Dwarka Sector 19, Delhi</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)] font-semibold">Phone:</span>
                <span className="font-bold text-[var(--text-primary)]">{CLINIC_INFO.phone}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <a
                href={getWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm py-3 px-6 w-full sm:w-auto"
              >
                <MessageSquareCheck size={18} /> Confirm via WhatsApp Instant Chat
              </a>
              <button onClick={resetForm} className="btn-secondary text-sm py-3 px-5 w-full sm:w-auto">
                Done / Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
