/*
  ALBA Dental Studio is a fictional clinic.
  Every name, price, review, statistic and contact detail below is sample content.
*/

export const brand = {
  name: 'ALBA',
  full: 'ALBA Dental Studio',
  tagline: 'Dentistry that feels unhurried.',
  city: 'Chennai',
}

export const navLinks = [
  { id: 'treatments', label: 'Treatments' },
  { id: 'results', label: 'Results' },
  { id: 'cost', label: 'Pricing' },
  { id: 'dentists', label: 'Dentists' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'visit', label: 'Visit' },
]

/* Unsplash photo ids (see SmartImage). Replace with the clinic's own photography. */
export const photos = {
  hero: '1580489944761-15a19d654956',
  clinic: '1629909615184-74f495363b67',
  room: '1629909613654-28e377c37b09',
  visit: '1629909613638-0e4a1fad8f81',
}

export const highlights = [
  { id: 'sterile', title: 'Hospital-grade sterilisation', text: 'Class B autoclaves, sealed single-use kits' },
  { id: 'xray', title: 'Low-dose digital X-ray', text: 'Up to 90% less radiation than film' },
  { id: 'emi', title: '0% EMI up to 12 months', text: 'On treatments above ₹15,000' },
  { id: 'open', title: 'Open 7 days', text: 'Evenings till 9 pm, Sundays till 2 pm' },
]

/* ---------- Treatments ---------- */

export const categories = [
  { id: 'general', label: 'General care' },
  { id: 'cosmetic', label: 'Cosmetic' },
  { id: 'ortho', label: 'Aligners & braces' },
  { id: 'implants', label: 'Implants' },
  { id: 'kids', label: 'Kids' },
]

/* price = starting price in rupees; duration in minutes for the first appointment */
export const treatments = [
  { id: 'checkup', category: 'general', name: 'Check-up & clean', icon: 'sparkles', duration: 45, price: 1200, text: 'Full exam, scaling, polishing and a written care plan. The visit most people need twice a year.' },
  { id: 'filling', category: 'general', name: 'Tooth-coloured filling', icon: 'shield', duration: 40, price: 1800, text: 'Composite fillings shade-matched to your tooth, placed in a single comfortable visit.' },
  { id: 'rct', category: 'general', name: 'Root canal (single-sitting)', icon: 'activity', duration: 90, price: 6500, text: 'Rotary endodontics under local anaesthesia, finished in one sitting for most teeth.' },
  { id: 'emergency', category: 'general', name: 'Emergency visit', icon: 'siren', duration: 30, price: 800, text: 'Same-day slots for toothache, swelling, a broken tooth or a lost crown.' },
  { id: 'whitening', category: 'cosmetic', name: 'In-clinic whitening', icon: 'sun', duration: 75, price: 12000, text: 'Up to 8 shades brighter in one visit, with sensitivity-safe gel and a take-home top-up kit.' },
  { id: 'veneers', category: 'cosmetic', name: 'Porcelain veneers', icon: 'gem', duration: 60, price: 14000, text: 'Ultra-thin E.max veneers, previewed digitally before a single tooth is touched. Price per tooth.' },
  { id: 'makeover', category: 'cosmetic', name: 'Smile design consult', icon: 'scan-face', duration: 45, price: 1500, text: 'Photos, a 3D scan and a digital mock-up of your new smile, so you see it before you commit.' },
  { id: 'aligners', category: 'ortho', name: 'Clear aligners', icon: 'smile', duration: 60, price: 85000, text: 'Near-invisible trays planned on a 3D scan. Most cases finish in 8 to 14 months.' },
  { id: 'braces', category: 'ortho', name: 'Ceramic braces', icon: 'grip', duration: 60, price: 45000, text: 'Tooth-coloured brackets for complex bites, with monthly reviews included.' },
  { id: 'implant', category: 'implants', name: 'Single dental implant', icon: 'anchor', duration: 90, price: 32000, text: 'Swiss-made titanium implant with a zirconia crown. Guided surgery for precise, quick healing.' },
  { id: 'allon4', category: 'implants', name: 'Full-arch implants', icon: 'layers', duration: 120, price: 280000, text: 'A fixed set of teeth on four to six implants — no more removable dentures. Price per arch.' },
  { id: 'kidscheck', category: 'kids', name: 'First dental visit', icon: 'baby', duration: 30, price: 800, text: 'A playful, no-pressure first visit for children from age two, with a ride in the space chair.' },
  { id: 'sealants', category: 'kids', name: 'Sealants & fluoride', icon: 'droplet', duration: 30, price: 1500, text: 'Protective coatings for new molars that cut childhood cavities by more than half.' },
]

/* ---------- Smile results (before / after slider) ---------- */

export const cases = [
  {
    id: 'whitening',
    label: 'Whitening',
    photo: '1494790108377-be9c29b29330',
    before: 'sepia(0.55) saturate(0.75) brightness(0.9) contrast(0.95)',
    stats: [
      { value: '7', label: 'shades brighter' },
      { value: '75', label: 'minutes, one visit' },
    ],
    note: 'In-clinic whitening with a take-home top-up kit.',
  },
  {
    id: 'aligners',
    label: 'Clear aligners',
    photo: '1609840114035-3c981b782dfe',
    before: 'sepia(0.3) saturate(0.7) brightness(0.92) blur(0.4px)',
    stats: [
      { value: '11', label: 'months of treatment' },
      { value: '22', label: 'sets of aligners' },
    ],
    note: 'Crowding corrected with clear aligners and refinement.',
  },
  {
    id: 'veneers',
    label: 'Veneers',
    photo: '1507003211169-0a1dd7228f2d',
    before: 'sepia(0.45) saturate(0.65) brightness(0.88) contrast(0.92)',
    stats: [
      { value: '6', label: 'E.max veneers' },
      { value: '2', label: 'visits, 3 weeks apart' },
    ],
    note: 'Chipped and uneven front teeth restored with porcelain veneers.',
  },
]

/* ---------- First visit ---------- */

export const journey = [
  { id: 'welcome', minutes: 5, title: 'Welcome', text: 'Herbal tea, a quiet lounge and a two-minute health form on a tablet. No clipboards.' },
  { id: 'scan', minutes: 15, title: 'Scan & X-ray', text: 'A 3D intra-oral scan and low-dose digital X-rays, shown to you on screen as we go.' },
  { id: 'consult', minutes: 20, title: 'Unhurried consult', text: 'Your dentist walks you through what they see, what can wait and what can’t.' },
  { id: 'plan', minutes: 5, title: 'A written plan', text: 'Options, timelines and exact prices in writing — with no pressure to decide today.' },
]

/* ---------- Technology ---------- */

export const technology = [
  { id: 'scan', title: '3D intra-oral scanning', text: 'No goopy impression trays. A wand captures your teeth in minutes.', stat: '4 min', statLabel: 'full-mouth scan', photo: '1606811841689-23dfddce3e95' },
  { id: 'xray', title: 'Digital X-ray', text: 'Images appear instantly at a fraction of the radiation.', stat: '90%', statLabel: 'less radiation', photo: '1600170311833-c2cf5280ce49' },
  { id: 'sterile', title: 'Sterilisation you can watch', text: 'Our glass-walled sterilisation room sits right by reception.', stat: 'Class B', statLabel: 'autoclaves', photo: '1588776814546-1ffcf47267a5' },
]

/* ---------- Dentists ---------- */

export const dentists = [
  {
    id: 'anjali',
    name: 'Dr. Anjali Menon',
    role: 'Founder · Cosmetic dentist',
    quals: 'BDS, MDS (Prosthodontics)',
    years: 14,
    languages: ['English', 'Tamil', 'Malayalam'],
    focus: ['Veneers', 'Smile design', 'Full-mouth rehab'],
    photo: '1594824476967-48c8b964273f',
    days: [0, 1, 2, 4, 5],
  },
  {
    id: 'karthik',
    name: 'Dr. Karthik Raman',
    role: 'Implantologist',
    quals: 'BDS, MDS (Periodontics), Fellowship ITI',
    years: 11,
    languages: ['English', 'Tamil', 'Hindi'],
    focus: ['Implants', 'Gum care', 'Guided surgery'],
    photo: '1622253692010-333f2da6031d',
    days: [0, 2, 3, 5, 6],
  },
  {
    id: 'sneha',
    name: 'Dr. Sneha Iyer',
    role: 'Orthodontist',
    quals: 'BDS, MDS (Orthodontics)',
    years: 9,
    languages: ['English', 'Tamil', 'Kannada'],
    focus: ['Clear aligners', 'Braces', 'Teen ortho'],
    photo: '1559839734-2b71ea197ec2',
    days: [1, 2, 3, 4, 5],
  },
  {
    id: 'farhan',
    name: 'Dr. Farhan Ali',
    role: 'Endodontist & paediatric care',
    quals: 'BDS, MDS (Endodontics)',
    years: 8,
    languages: ['English', 'Hindi', 'Urdu', 'Tamil'],
    focus: ['Root canals', 'Kids', 'Emergencies'],
    photo: '1622902046580-2b47f47f5471',
    days: [0, 1, 3, 4, 6],
  },
]

/* Which dentists can take each treatment category */
export const dentistsByCategory = {
  general: ['anjali', 'karthik', 'sneha', 'farhan'],
  cosmetic: ['anjali'],
  ortho: ['sneha'],
  implants: ['karthik'],
  kids: ['farhan'],
}

/* ---------- Reviews ---------- */

export const rating = {
  score: 4.9,
  count: 1862,
  distribution: [92, 6, 1, 0.5, 0.5], // % for 5★ → 1★
}

export const reviews = [
  { id: 1, name: 'Priya S.', treatment: 'Root canal', category: 'general', when: '2 weeks ago', text: 'I have avoided dentists for ten years. Dr. Farhan explained every step and the root canal was genuinely painless. I actually fell asleep.' },
  { id: 2, name: 'Rahul V.', treatment: 'Clear aligners', category: 'ortho', when: '1 month ago', text: 'Eleven months with aligners and my crooked lower teeth are completely straight. Monthly scans meant I could see progress every visit.' },
  { id: 3, name: 'Meenakshi R.', treatment: 'Implant', category: 'implants', when: '3 weeks ago', text: 'The written plan had the exact price, and the final bill matched it to the rupee. The implant feels like my own tooth.' },
  { id: 4, name: 'Arvind K.', treatment: 'Whitening', category: 'cosmetic', when: '5 days ago', text: 'Booked online at midnight, walked in at 7 pm the next day. Teeth are visibly brighter and zero sensitivity.' },
  { id: 5, name: 'Lakshmi N.', treatment: 'Kids', category: 'kids', when: '2 months ago', text: 'My four-year-old now asks when we are going back to “the space chair dentist”. That says everything.' },
  { id: 6, name: 'Joseph D.', treatment: 'Veneers', category: 'cosmetic', when: '1 month ago', text: 'Dr. Anjali showed me a digital preview of the veneers before starting. The result is natural — nobody can tell, they just say I look well.' },
]

/* ---------- FAQs ---------- */

export const faqs = [
  { q: 'Will it hurt?', a: 'We use topical numbing gel before every injection, computer-controlled anaesthesia for sensitive patients, and agree a “stop” signal before we begin. Most patients rate their comfort above 9 out of 10.' },
  { q: 'How much will my treatment cost?', a: 'Every plan comes with exact, written prices before treatment starts. Use the estimator on this page for a ballpark; your dentist will confirm after the examination.' },
  { q: 'Do you accept dental insurance?', a: 'We provide itemised invoices and treatment notes for reimbursement with most insurers, and offer direct billing for a growing list of corporate plans.' },
  { q: 'How does 0% EMI work?', a: 'Treatments above ₹15,000 can be split into 3, 6 or 12 monthly instalments at no extra cost through our lending partners, subject to a quick eligibility check.' },
  { q: 'Can I get an appointment today?', a: 'We hold same-day slots for emergencies every day. For routine visits, online booking usually shows a slot within 48 hours.' },
]

/* ---------- Clinic ---------- */

/* Opening hours, Monday = 0 … Sunday = 6, as [open, close] in decimal hours */
export const hours = [
  [9, 21],
  [9, 21],
  [9, 21],
  [9, 21],
  [9, 21],
  [9, 21],
  [10, 14],
]

/* Placeholder contact details — replace before using for a real client. */
export const contact = {
  address: '18, 2nd Main Road, Gandhi Nagar, Adyar, Chennai 600020',
  landmark: 'Opposite Adyar Ananda Bhavan, 2 min from Adyar signal',
  phone: '+91 44 0000 0000',
  phoneHref: 'tel:+914400000000',
  emergency: '+91 90000 00000',
  emergencyHref: 'tel:+919000000000',
  email: 'care@albadental.example',
  whatsapp: '919000000000',
  map: 'https://maps.google.com/?q=Gandhi+Nagar+Adyar+Chennai',
  parking: 'Free valet parking for cars · two-wheeler parking on site',
}
