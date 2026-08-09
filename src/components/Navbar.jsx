import React, { useState, useEffect } from 'react';
import { CLINIC_INFO, getClinicCurrentStatus } from '../data/clinicData';
import { Phone, Calendar, Moon, Sun, Sparkles, Menu, X, MapPin, Clock } from 'lucide-react';

export default function Navbar({ activeTheme, setTheme, onOpenBooking }) {
  const [status, setStatus] = useState(getClinicCurrentStatus());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getClinicCurrentStatus());
    }, 60000);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Only essential nav links shown in the navbar
  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Banner Bar */}
      <div className="bg-[var(--accent-primary)] text-white text-xs py-2 px-4 shadow-sm">
        <div className="container flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin size={13} /> Dwarka Sector 19, Delhi
            </span>
            <span className="hidden md:flex items-center gap-1.5 font-medium border-l border-white/25 pl-4">
              <Clock size={13} /> {status.detail}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <a href={`tel:${CLINIC_INFO.phone}`} className="flex items-center gap-1.5 hover:underline font-bold">
              <Phone size={13} /> Call: {CLINIC_INFO.phone}
            </a>
            <span className="hidden sm:inline-flex bg-white/20 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
              5.0 ★ (146 Reviews)
            </span>
          </div>
          {/* Real-time Status Badge */}
            <div className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${status.isOpen ? 'bg-emerald-500/10 text-white border border-emerald-500/20' : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'}`}>
              <span className={`w-2 h-2 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
              {status.text}
            </div>
        </div>
      </div>

      {/* Main Navbar Body */}
      <div className={`transition-all duration-300 ${scrolled ? 'py-2.5 bg-[var(--bg-glass)] backdrop-blur-md shadow-md border-b border-[var(--border-glass)]' : 'py-3.5 bg-[var(--bg-primary)] border-b border-[var(--border-color)]/60'}`}>
        <div className="container flex items-center justify-between gap-2 sm:gap-3">

          {/* Logo with Image */}
          <a href="#hero" className="flex items-center gap-2 sm:gap-3 group no-underline min-w-0">
            <img
              src="/images/logo.png"
              alt="Elite Dental Clinic Logo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-contain shadow-md group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="min-w-0">
              <div className="font-heading font-extrabold text-lg sm:text-xl leading-tight text-[var(--text-primary)] tracking-tight">
                ELITE <span className="gradient-text">DENTAL</span>
              </div>
              <div className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-[var(--text-secondary)]">
                Clinic & Cosmetic Center
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[var(--accent-primary)] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3">{/* Theme Selector */}
            <div className="flex items-center bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-1 text-xs">
              <button
                onClick={() => setTheme('teal')}
                title="Clinical Teal"
                className={`p-1.5 rounded-md transition-all ${activeTheme === 'teal' ? 'bg-[var(--accent-primary)] text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
              >
                <Sparkles size={14} />
              </button>
              <button
                onClick={() => setTheme('dark')}
                title="Midnight Obsidian Dark"
                className={`p-1.5 rounded-md transition-all ${activeTheme === 'dark' ? 'bg-[var(--accent-primary)] text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
              >
                <Moon size={14} />
              </button>
              <button
                onClick={() => setTheme('emerald')}
                title="Emerald Wellness"
                className={`p-1.5 rounded-md transition-all ${activeTheme === 'emerald' ? 'bg-[var(--accent-primary)] text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
              >
                <Sun size={14} />
              </button>
            </div>

            {/* Book Appointment CTA Button */}
            <button onClick={onOpenBooking} className="btn-primary py-2 px-4 text-sm hidden sm:inline-flex">
              <Calendar size={16} /> Book Appointment
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[var(--text-primary)] rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bg-card)] border-b border-[var(--border-glass)] py-5 px-6 animate-fade-in shadow-xl">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] py-2 border-b border-[var(--border-color)]/30"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-3">
              <button onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }} className="btn-primary w-full py-3">
                <Calendar size={18} /> Book Appointment
              </button>
              <a href={`tel:${CLINIC_INFO.phone}`} className="btn-secondary w-full py-2.5 text-center">
                <Phone size={18} /> Call {CLINIC_INFO.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
