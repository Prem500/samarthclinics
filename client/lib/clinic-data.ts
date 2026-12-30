/* ── Shared clinic constants, content & design tokens ── */

export const PHONE = "+91 70041 19766";
export const TEL = `tel:${PHONE.replace(/\s/g, "")}`;
export const MAIL = "Samarthclinic.info@gmail.com";
export const ADDRESS =
  "Canal Rd, Rajputana Mohalla, Dehri on Sone, Rohtas, Bihar 821307";
export const MAP =
  "https://www.google.com/maps/dir//Physiotherapy+%26+Rehabilitation+Center+%7C+Samarth+Clinic+I+Dr+Prem+Prakash,+Canal+Rd,+Rajputana+Mohalla,+Dehri,+Bihar+821307/@24.9229161,84.1472434,14.11z/data=!4m8!4m7!1m0!1m5!1m1!1s0x398daf007d3ea459:0x46361466f3d9fa30!2m2!1d84.1773499!2d24.9071756?entry=ttu";
export const EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3793.9!2d84.1773499!3d24.9071756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398daf007d3ea459%3A0x46361466f3d9fa30!2sPhysiotherapy%20%26%20Rehabilitation%20Center%20%7C%20Samarth%20Clinic%20I%20Dr%20Prem%20Prakash!5e0!3m2!1sen!2sin!4v1747650000000!5m2!1sen!2sin";

export const wa = (msg = "Hello, I would like to book an appointment.") =>
  `https://wa.me/${PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;

export const NAV: Array<[string, string]> = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Contact", "/contact"],
];

export const SOCIAL: Array<[string, string]> = [
  ["Facebook", "https://www.facebook.com/imthepremkumarshah"],
  ["Instagram", "https://www.instagram.com/samarthclinic_dehri?hvrq=c2c4angzNTBsZm52"],
  ["YouTube", "https://youtube.com/@dr.premprakash"],
];

export const SERVICES = [
  [
    "Orthopedic rehabilitation",
    "Expert treatment for bone, muscle & joint injuries with modern techniques.",
    "Orthopedic_Rehabilitation.jpeg",
  ],
  [
    "Neuro rehabilitation",
    "Specialized programs for stroke, spinal cord injuries & neurological conditions.",
    "neurological rehabilitation samarth clinics dehri on sone.png",
  ],
  [
    "Pain management",
    "Comprehensive pain relief solutions using modern physiotherapy techniques.",
    "painmanagement.png",
  ],
  [
    "Sports rehabilitation",
    "Injury recovery and performance enhancement programs tailored for athletes.",
    "sportsrehabilitation.jpeg",
  ],
  [
    "Child rehabilitation",
    "Dedicated therapy programs for children with developmental delays and physical challenges.",
    "childrehabilitation.jpeg",
  ],
  [
    "Electrotherapy",
    "Advanced electrical stimulation therapies for pain relief, muscle recovery, and faster healing.",
    "electrotherapy1.jpg",
  ],
  [
    "Occupational therapy",
    "Regain independence in daily activities and improve your quality of life.",
    "Occupational Therapy samarth clinics dehri on sone.webp",
  ],
  [
    "Speech therapy",
    "Improve communication, speech clarity and language development.",
    "speechtherapy.jpeg",
  ],
  [
    "Orthopedic consultation",
    "Professional assessment and guidance for bone, joint, and musculoskeletal conditions.",
    "Orthopedic_Rehabilitation.jpg",
  ],
  [
    "Home physiotherapy",
    "Professional physiotherapy at your doorstep for optimal comfort and recovery.",
    "physiotherapyathome.jpg",
  ],
].map(([title, desc, file]) => ({
  title,
  desc,
  img: `/servicesimages/${file}`,
}));

export const TEAM = [
  {
    name: "Dr. Prem Prakash",
    role: "Senior Physiotherapist · Founder & Director, Samarth Clinic",
    qual: "BPT · 5+ Years Experience",
    img: "drprem.jpeg",
    bio: "Certified in Manual Therapy. Certified in Neuro Developmental Technique (Neurology department AIIMS, New Delhi). Pioneer of advanced rehabilitation in Dehri on Sone.",
  },
  {
    name: "Dr. Sushil Kamal",
    role: "Consultant Orthopaedic",
    qual: "MBBS (Kolkata) · MS Ortho (Delhi)",
    img: "susheelkamalorthopedicsurgeon.jpeg",
    bio: "Orthopedic surgeon with expertise in pain management, joint replacement, spinal disorders, fractures & post-surgical rehabilitation. Trained in Delhi's top institutions.",
  },
];

export const FULL_TEAM = [...TEAM];

export const WHY: Array<[string, string]> = [
  [
    "Expert Certified Team",
    "BPT, MBBS & MS Ortho qualified specialists with years of rehabilitation experience.",
  ],
  [
    "Personalized Plans",
    "Every patient gets a custom treatment protocol tailored to their exact condition and goals.",
  ],
  [
    "Home Visit Service",
    "Can't travel? We come to you. Home physiotherapy across Dehri, Sasaram & Rohtas.",
  ],
  [
    "Humble & Professional",
    "Patients call us humble, professional and highly effective.",
  ],
  [
    "Flexible Timing",
    "Mon–Sat, 10 AM–8 PM. Flexible slots for busy professionals and senior patients.",
  ],
  [
    "Wide Experience",
    "Successful outcomes across knee, back, neuro, sports & paediatric cases.",
  ],
];

export const REVIEWS: Array<[string, string, string]> = [
  [
    "Ravi Raj",
    "Local Guide, Dehri",
    "Just a magical treatment. Hope all of you get the best treatment from this best clinic in Dehri.",
  ],
  [
    "Aditya Kumar",
    "Patient",
    "I am very happy with the care at Samarth Clinic. My pain has improved a lot and my mobility has also increased. I appreciate the quality of care here.",
  ],
  [
    "Sapna Verma",
    "Patient",
    "The team at Samarth Clinic is very professional and supportive. Their treatment for my back pain has been extremely effective. Definitely recommend.",
  ],
  [
    "Rajesh Sharma",
    "Patient",
    "Wonderful experience. Comprehensive rehabilitation services have helped me a lot. I am very grateful for their dedication and expertise.",
  ],
  [
    "Priya Singh",
    "Patient, Rohtas",
    "Excellent physiotherapy! Dr. Prem Prakash is very knowledgeable and caring. Clean, professional clinic. Highly recommended in Dehri!",
  ],
  [
    "Amit Gupta",
    "Patient",
    "Outstanding service. The doctor explains everything clearly. My shoulder pain is completely gone after the treatment. Best clinic in Dehri.",
  ],
];

export const KEYWORDS =
  "Physiotherapy in Dehri · Physiotherapist Dehri on Sone · Physiotherapy Rohtas Bihar · Best physiotherapy clinic Dehri · Knee pain treatment Dehri · Back pain relief Dehri · Neuro rehabilitation Dehri · Home physiotherapy Dehri · Sports injury treatment Dehri · Stroke rehabilitation Bihar · TENS IFT therapy Dehri · Samarth Clinic Dehri · Dr Prem Prakash physiotherapist · Occupational therapy Dehri · Speech therapy Dehri · Paediatric physiotherapy Rohtas";

/* ── Shared UI class atoms ── */
export const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
export const h2 = "text-3xl font-semibold tracking-tight md:text-4xl";
export const btn =
  "inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
export const solid = `${btn} bg-[#17594A] text-white hover:bg-[#10443A]`;
export const ghost = `${btn} border border-current/25 hover:bg-black/5`;
export const lead = "mt-4 max-w-2xl leading-relaxed text-[#4D6166]";
export const kicker = "mb-2 text-sm font-semibold text-[#17594A]";
export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
