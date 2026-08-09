export const CLINIC_INFO = {
  name: "Elite Dental Clinic",
  category: "Dental Clinic",
  phone: "9319343046",
  phoneFormatted: "+91 9319343046",
  whatsapp: "919319343046",
  address: "Flat no 89, Ground Floor, Akshardham Apartment, Sector 19, Pocket 3, Dwarka, Delhi, 110075",
  mapUrl: "https://maps.app.goo.gl/rX3u8KPD7d4QWeR19",
  googleReviewsUrl: "https://www.google.com/maps/place/Elite+dental+Clinic/@28.5858011,77.0418971,18z/data=!4m8!3m7!1s0x390d1bfacd72e719:0x307ae2a9b9bc4ddf!8m2!3d28.5857152!4d77.0442029!9m1!1b1!16s%2Fg%2F11wmxddjy4",
  rating: 5.0,
  reviewCount: 146,
  tagline: "Precision Dental Care with a Painless, Gentle Touch",
  description: "Elite Dental Clinic in Dwarka, Delhi offers multi-specialty dental treatments ranging from cosmetic smile makeovers and dental implants to painless RCTs and pediatric care, powered by state-of-the-art digital technology."
};

export const WEEKLY_SCHEDULE = [
  { day: "Sunday", dayIndex: 0, morning: "10:00 AM – 2:00 PM", evening: "5:00 PM – 8:00 PM", openMorning: 10, closeMorning: 14, openEvening: 17, closeEvening: 20 },
  { day: "Monday", dayIndex: 1, morning: "10:00 AM – 2:00 PM", evening: "5:00 PM – 8:00 PM", openMorning: 10, closeMorning: 14, openEvening: 17, closeEvening: 20 },
  { day: "Tuesday", dayIndex: 2, morning: "10:00 AM – 2:00 PM", evening: "5:00 PM – 8:00 PM", openMorning: 10, closeMorning: 14, openEvening: 17, closeEvening: 20 },
  { day: "Wednesday", dayIndex: 3, morning: "10:00 AM – 2:00 PM", evening: "5:00 PM – 8:00 PM", openMorning: 10, closeMorning: 14, openEvening: 17, closeEvening: 20 },
  { day: "Thursday", dayIndex: 4, morning: "10:00 AM – 2:00 PM", evening: "5:00 PM – 8:00 PM", openMorning: 10, closeMorning: 14, openEvening: 17, closeEvening: 20 },
  { day: "Friday", dayIndex: 5, morning: "10:00 AM – 2:00 PM", evening: "5:00 PM – 8:00 PM", openMorning: 10, closeMorning: 14, openEvening: 17, closeEvening: 20 },
  { day: "Saturday", dayIndex: 6, morning: "10:00 AM – 1:00 PM", evening: "5:00 PM – 8:00 PM", openMorning: 10, closeMorning: 13, openEvening: 17, closeEvening: 20 },
];

export function getClinicCurrentStatus() {
  const now = new Date();
  const dayIndex = now.getDay();
  const currentHour = now.getHours() + (now.getMinutes() / 60);

  const todaysHours = WEEKLY_SCHEDULE.find(s => s.dayIndex === dayIndex);
  if (!todaysHours) return { isOpen: false, text: "Closed Now", detail: "Opens tomorrow at 10:00 AM" };

  const inMorning = currentHour >= todaysHours.openMorning && currentHour < todaysHours.closeMorning;
  const inEvening = currentHour >= todaysHours.openEvening && currentHour < todaysHours.closeEvening;

  if (inMorning) {
    return {
      isOpen: true,
      text: "Open Now",
      detail: `Morning Shift until ${todaysHours.openMorning > 12 ? todaysHours.closeMorning - 12 : todaysHours.closeMorning}:00 PM`,
      badgeClass: "status-open"
    };
  } else if (inEvening) {
    return {
      isOpen: true,
      text: "Open Now",
      detail: `Evening Shift until 8:00 PM`,
      badgeClass: "status-open"
    };
  } else if (currentHour < todaysHours.openMorning) {
    return {
      isOpen: false,
      text: "Closed Now",
      detail: `Opens today at ${todaysHours.openMorning}:00 AM`,
      badgeClass: "status-closed"
    };
  } else if (currentHour >= todaysHours.closeMorning && currentHour < todaysHours.openEvening) {
    return {
      isOpen: false,
      text: "Afternoon Break",
      detail: `Evening shift opens at 5:00 PM today`,
      badgeClass: "status-break"
    };
  } else {
    return {
      isOpen: false,
      text: "Closed Now",
      detail: "Opens tomorrow at 10:00 AM",
      badgeClass: "status-closed"
    };
  }
}

export const DENTAL_SERVICES = [
  {
    id: 1,
    title: "Teeth Cleaning (Prophylaxis)",
    category: "Preventive Care",
    icon: "Sparkles",
    tagline: "Deep ultrasonic plaque & tartar removal for fresh breath & healthy gums.",
    description: "Professional prophylaxis removes stubborn plaque, dental calculus (tartar), and surface stains that regular brushing cannot reach. Protects against cavities and periodontal diseases.",
    duration: "30 - 45 Mins",
    recommendedInterval: "Every 6 Months",
    highlights: ["Painless ultrasonic scaling", "Polishing for enamel luster", "Stain removal from coffee & tea", "Gum health assessment"]
  },
  {
    id: 2,
    title: "Fillings (Dental Restorations)",
    category: "Restorative Dentistry",
    icon: "ShieldCheck",
    tagline: "Natural tooth-colored composite restorations for decayed or damaged teeth.",
    description: "Bio-compatible composite resins meticulously shade-matched to your natural tooth enamel. Restores structural integrity, prevents further decay, and looks completely natural.",
    duration: "30 - 60 Mins",
    recommendedInterval: "As Needed",
    highlights: ["100% Tooth-colored shade match", "Mercury-free composite material", "Preserves natural tooth structure", "Instant hardening & durability"]
  },
  {
    id: 3,
    title: "Root Canal Treatment (RCT Treatment)",
    category: "Endodontics",
    icon: "Activity",
    tagline: "Painless single/multi-sitting RCT to save infected teeth & end pain instantly.",
    description: "Advanced micro-endodontic therapy that cleans infected nerve tissue, disinfects root canals, and seals them seamlessly. Pain-free treatment executed under local anesthesia.",
    duration: "45 - 60 Mins per session",
    recommendedInterval: "Permanent solution",
    highlights: ["100% Pain-managed protocol", "Save original natural tooth", "Rotary endodontics precision", "Reduces swelling & infection immediately"]
  },
  {
    id: 4,
    title: "Crowns and Bridges",
    category: "Restorative Dentistry",
    icon: "Crown",
    tagline: "Custom zirconia & porcelain crowns to restore missing or fractured teeth.",
    description: "Precision-milled CAD/CAM dental crowns and multi-unit bridges designed to restore complete chewing function, structural strength, and aesthetics.",
    duration: "2 Visits",
    recommendedInterval: "Long-lasting 10-15+ years",
    highlights: ["High-strength Zirconia / E-max", "Custom CAD/CAM digital fitting", "Natural translucency & bite matching", "Prevents remaining teeth shift"]
  },
  {
    id: 5,
    title: "Dental Implants",
    category: "Restorative Dentistry",
    icon: "Anchor",
    tagline: "Permanent titanium tooth replacements that feel and look like natural teeth.",
    description: "The gold standard for permanent tooth replacement. Medical-grade titanium posts osseointegrate into the jawbone to support lifelike porcelain crowns.",
    duration: "Multi-phase treatment",
    recommendedInterval: "Lifetime Replacement",
    highlights: ["Biocompatible titanium implants", "Prevents jawbone density loss", "Natural chewing pressure restoration", "No modification to adjacent teeth"]
  },
  {
    id: 6,
    title: "Teeth Whitening",
    category: "Cosmetic Dentistry",
    icon: "Sun",
    tagline: "Professional laser whitening for up to 8 shades brighter in a single session.",
    description: "Safe, effective clinical laser whitening treatment that breaks down stubborn deep stains caused by aging, smoking, coffee, and wine.",
    duration: "45 - 60 Mins",
    recommendedInterval: "Every 12 - 18 Months",
    highlights: ["Up to 8 shades lighter", "Enamel-safe peroxide gels", "Includes sensitivity prevention", "Immediate visible transformation"]
  },
  {
    id: 7,
    title: "Veneers",
    category: "Cosmetic Dentistry",
    icon: "Smile",
    tagline: "Ultra-thin porcelain laminates to reshape, brighten, and perfect your smile.",
    description: "Custom handcrafted porcelain shells bonded to the front of teeth to correct gaps, chips, uneven alignments, or severe discoloration permanently.",
    duration: "2 - 3 Visits",
    recommendedInterval: "15+ Years",
    highlights: ["Hollywood smile transformation", "Stain-resistant porcelain", "Custom shape & translucency", "Minimal enamel preparation"]
  },
  {
    id: 8,
    title: "Orthodontic Treatment (Braces)",
    category: "Orthodontics",
    icon: "Grid",
    tagline: "Metal, ceramic, & invisible braces to align crooked teeth & perfect your bite.",
    description: "Comprehensive alignment therapy for children, teens, and adults to fix overcrowding, crossbites, overbites, and misaligned dental arches.",
    duration: "12 - 24 Months",
    recommendedInterval: "Monthly adjustments",
    highlights: ["Metal & aesthetic ceramic braces", "Customized treatment roadmap", "Fixes bite & facial symmetry", "Improves overall oral hygiene access"]
  },
  {
    id: 9,
    title: "Dentures",
    category: "Restorative Dentistry",
    icon: "Layers",
    tagline: "Full & partial lightweight dentures designed for comfortable chewing & fit.",
    description: "Custom removable full or partial prosthetic teeth engineered for maximum comfort, stability, and natural aesthetics for senior patients.",
    duration: "3 - 4 Visits",
    recommendedInterval: "5 - 7 Years",
    highlights: ["Ultra-light acrylic & flexible bases", "Implant-supported denture options", "Enhanced chewing comfort", "Custom tissue-colored shade match"]
  },
  {
    id: 10,
    title: "Gum Disease Treatment (Periodontal Therapy)",
    category: "Preventive Care",
    icon: "HeartPulse",
    tagline: "Deep root planing & laser gum therapy to stop bleeding gums & bone loss.",
    description: "Specialized periodontic procedures including scaling and root planing, laser gum disinfection, and regenerative therapy to combat gingivitis and periodontitis.",
    duration: "45 Mins per quadrant",
    recommendedInterval: "Every 3 - 6 Months",
    highlights: ["Stops gum bleeding & swelling", "Laser pocket disinfection", "Prevents tooth loosening", "Eliminates bad breath bacteria"]
  },
  {
    id: 11,
    title: "Tooth Extractions",
    category: "General Surgery",
    icon: "Scissors",
    tagline: "Gentle, painless simple & surgical extractions including wisdom teeth removal.",
    description: "Painless extraction of severely damaged, unrestorable, or impacted wisdom teeth performed with local anesthesia and atraumatic surgical technique.",
    duration: "30 - 60 Mins",
    recommendedInterval: "One-time procedure",
    highlights: ["100% Pain-free local anesthesia", "Impacted wisdom tooth specialist", "Fast post-op healing protocol", "Suture & socket preservation"]
  },
  {
    id: 12,
    title: "Sealants",
    category: "Pediatric & Preventive",
    icon: "Shield",
    tagline: "Protective enamel coatings to shield children's deep molars from decay.",
    description: "Thin clear or white plastic resin applied to the chewing surfaces of back teeth (molars) to seal out cavity-causing bacteria and food particles.",
    duration: "15 - 20 Mins",
    recommendedInterval: "Lasts 3 - 5 Years",
    highlights: ["Painless & non-invasive", "90% Reduction in molar cavities", "Quick application without drilling", "Ideal for growing children"]
  },
  {
    id: 13,
    title: "Smile Makeover",
    category: "Cosmetic Dentistry",
    icon: "Award",
    tagline: "Comprehensive digital smile redesign tailored to your facial features.",
    description: "A multi-disciplinary artistic smile overhaul combining veneers, whitening, gum contouring, and alignment for a breathtaking celebrity-grade smile.",
    duration: "Customized schedule",
    recommendedInterval: "Lifetime Impact",
    highlights: ["Digital Smile Design (DSD) preview", "Tailored to facial proportion", "Combines whitening, veneers & alignment", "High emotional & confidence boost"]
  },
  {
    id: 14,
    title: "Cosmetic Bonding",
    category: "Cosmetic Dentistry",
    icon: "Feather",
    tagline: "Affordable 1-visit fix for chipped, gapped, or discolored front teeth.",
    description: "Direct application of sculpted composite resin to repair small chips, close gaps between teeth, or smooth irregular edges in under an hour.",
    duration: "30 - 45 Mins",
    recommendedInterval: "5 - 10 Years",
    highlights: ["Completed in a single appointment", "No enamel trimming required", "Cost-effective smile enhancement", "Instant seamless result"]
  },
  {
    id: 15,
    title: "Fluoride Treatments",
    category: "Pediatric & Preventive",
    icon: "Zap",
    tagline: "Concentrated mineral therapy to remineralize enamel & halt early decay.",
    description: "High-concentration fluoride varnish application that strengthens tooth enamel, reverses early enamel demineralization, and reduces tooth sensitivity.",
    duration: "10 - 15 Mins",
    recommendedInterval: "Every 6 Months",
    highlights: ["Remineralizes weak enamel spots", "Prevents new cavity formation", "Desensitizes exposed root surfaces", "Safe for kids & adults"]
  },
  {
    id: 16,
    title: "Invisalign (Clear Aligners)",
    category: "Orthodontics",
    icon: "CheckCircle2",
    tagline: "Nearly invisible removable aligners for discreet, comfortable tooth straightening.",
    description: "Custom-made transparent thermoplastic aligner trays that gradually shift your teeth into ideal position without wire brackets or food restrictions.",
    duration: "6 - 18 Months",
    recommendedInterval: "Change trays bi-weekly",
    highlights: ["100% Virtually invisible", "Removable for eating & brushing", "No sharp wires or metal brackets", "Computerized 3D movement projection"]
  },
  {
    id: 17,
    title: "Child Dental Care",
    category: "Pediatric & Preventive",
    icon: "Smile",
    tagline: "Gentle, stress-free pediatric dentistry designed to keep little smiles healthy.",
    description: "Child-friendly dental care focusing on preventive checkups, habit counseling, painless fillings, fluoride therapy, and creating positive dental experiences.",
    duration: "30 Mins",
    recommendedInterval: "Every 6 Months",
    highlights: ["Friendly & warm approach", "No-fear child management", "Habit breaking appliances", "Parent oral health guidance"]
  }
];

export const GOOGLE_REVIEWS = [
  {
    id: 1,
    author: "Rahul Sharma",
    rating: 5,
    date: "2 weeks ago",
    service: "Root Canal Treatment",
    comment: "I was extremely anxious about getting an RCT done, but the doctor at Elite Dental Clinic made it completely painless! Exceptional hygiene standards, very clear explanation before treatment, and zero post-op discomfort. 5 stars without a doubt!",
    avatarBg: "linear-gradient(135deg, #0d9488, #06b6d4)"
  },
  {
    id: 2,
    author: "Priya Verma",
    rating: 5,
    date: "1 month ago",
    service: "Teeth Whitening & Veneers",
    comment: "Got a smile makeover done for my wedding! The teeth whitening and cosmetic bonding results blew me away. Truly elite level care in Dwarka. Highly recommend to anyone seeking top quality cosmetic dentistry.",
    avatarBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)"
  },
  {
    id: 3,
    author: "Amitabh Roy",
    rating: 5,
    date: "1 month ago",
    service: "Dental Implants",
    comment: "The implant procedure was flawless. Digital planning, no unnecessary delays, and very reasonable pricing compared to other big clinics in Delhi. Special thanks for the polite staff and smooth appointment booking.",
    avatarBg: "linear-gradient(135deg, #10b981, #047857)"
  },
  {
    id: 4,
    author: "Sunita Kapoor",
    rating: 5,
    date: "2 months ago",
    service: "Child Dental Care",
    comment: "Took my 6-year-old son for cavity treatment. The doctor was so patient and gentle that my son didn't cry for even a second! Amazing experience for kids.",
    avatarBg: "linear-gradient(135deg, #f59e0b, #d97706)"
  },
  {
    id: 5,
    author: "Deepak Malhotra",
    rating: 5,
    date: "3 months ago",
    service: "Invisalign Clear Aligners",
    comment: "Currently on my 10th tray of clear aligners. The progress transformation is visible already. Clinic is super clean and doctors are accessible on call whenever needed.",
    avatarBg: "linear-gradient(135deg, #8b5cf6, #6d28d9)"
  }
];

export const CLINIC_USPS = [
  {
    icon: "ShieldAlert",
    title: "100% Painless Guarantee Protocol",
    description: "Advanced painless local numbing techniques and soft-tissue lasers ensure your treatment is completely comfortable."
  },
  {
    icon: "Sparkles",
    title: "State-of-the-Art Digital Tech",
    description: "Equipped with 3D Intraoral Scanners, Rotary Endodontics, Digital X-Rays, and Laser Whitening systems."
  },
  {
    icon: "Award",
    title: "5.0 ★ Top Rated in Dwarka",
    description: "Trusted by 10,000+ satisfied patients with 146 verified 5-star reviews on Google Maps."
  },
  {
    icon: "Sparkle",
    title: "Class-B Autoclave Sterilization",
    description: "Strict 7-step international hospital sterilisation standards to guarantee maximum hygiene & safety."
  },
  {
    icon: "Clock",
    title: "Convenient 7-Day Timings",
    description: "Flexible morning & evening shifts available 7 days a week for busy working professionals."
  },
  {
    icon: "HelpCircle",
    title: "Transparent & Honest Pricing",
    description: "Zero hidden costs. Comprehensive treatment estimate provided upfront before starting any procedure."
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is your primary dental goal today?",
    options: [
      { label: "Relieve Toothache or Sensitivity", targetCategory: "Endodontics", recId: 3 },
      { label: "Brighter, Whiter & Perfect Smile", targetCategory: "Cosmetic Dentistry", recId: 6 },
      { label: "Straighten Crooked or Gapped Teeth", targetCategory: "Orthodontics", recId: 16 },
      { label: "Replace Missing or Damaged Teeth", targetCategory: "Restorative Dentistry", recId: 5 },
      { label: "Routine Cleaning & Preventive Care", targetCategory: "Preventive Care", recId: 1 }
    ]
  },
  {
    id: 2,
    question: "Are you experiencing any active discomfort?",
    options: [
      { label: "Sharp pain when chewing or drinking hot/cold", severity: "high" },
      { label: "Mild gum bleeding while brushing", severity: "medium" },
      { label: "Cosmetic unhappiness only", severity: "low" },
      { label: "No pain, just due for a checkup", severity: "none" }
    ]
  },
  {
    id: 3,
    question: "How soon are you looking to start treatment?",
    options: [
      { label: "Immediately / Today (Emergency)", urgency: "immediate" },
      { label: "Within this week", urgency: "soon" },
      { label: "Planning for next month", urgency: "flexible" }
    ]
  }
];

export const CAREER_POSITIONS = [
  {
    id: "dentist",
    title: "Consultant Endodontist / General Dentist",
    type: "Full-Time / Part-Time",
    experience: "3+ Years BDS/MDS",
    description: "Seeking an experienced endodontist passionate about precision RCTs, aesthetic restorations, and patient comfort."
  },
  {
    id: "assistant",
    title: "Certified Dental Chairside Assistant",
    type: "Full-Time",
    experience: "1+ Year Clinic Experience",
    description: "Looking for a proactive assistant skilled in instrument sterilization, chairside assistance, and patient care management."
  },
  {
    id: "receptionist",
    title: "Front Desk Executive & Patient Coordinator",
    type: "Full-Time",
    experience: "Good Communication Skills",
    description: "Join our team to manage patient appointments, front-office inquiries, and ensure warm clinic hospitality."
  }
];
