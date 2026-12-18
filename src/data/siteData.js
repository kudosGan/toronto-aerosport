// Edit this file to change the words on the site.
// Facts taken from torontoaerosport.com: Stouffville, Ontario; ultralight & light sport aircraft; at least 10 hours of flying, and more depending on the student's and instructor's confidence.
// PLACEHOLDER = replace with your real details.

export const navLinks = [
  { label: 'Learn to Fly', href: '#learning-to-fly' },
  { label: 'For Sale', href: '#aircraft-for-sale' },
  { label: 'Costs', href: '#costs' },
  { label: 'Try a Flight', href: '#intro-flight' },
  { label: 'Visit Us', href: '#where' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Student Corner', href: '#student-corner' },
];

export const heroFacts = [
  { big: '10+', small: 'hours of flying. 10 is the minimum. More if you or your instructor feel you need it' },
  { big: '2+', small: 'hours of flying on your own (solo)' },
  { big: '100%', small: 'of the theory can be studied online' },
];

// Set `price` to text like '$199' to show it on the card. While it is null the card says "Call for price".
export const features = [
  { art: 'learn', title: 'Easy to start', text: 'No flying experience needed. We teach you step by step.', link: '#learn', cta: 'See how it works', priceLabel: 'Introductory flight', price: null },
  { art: 'plane', title: 'Fun, simple aircraft', text: 'Fly ultralight and light sport aircraft. They are light, modern and fun.', link: '#costs', cta: 'Compare permits', priceLabel: 'Ground school (20 hours)', price: null },
  { art: 'cost', title: 'Costs less', text: 'Fewer training hours means flying is less expensive than ever.', link: '#costs', cta: 'See the costs', priceLabel: 'Flight training, per hour', price: null },
];

export const steps = [
  { title: 'Try a flight', text: 'Meet an instructor and fly with us. See if you love it.' },
  { title: 'Learn the basics', text: 'Study the theory online, at your own speed.' },
  { title: 'Train in the air', text: 'Practise with your instructor until you are ready to fly solo.' },
  { title: 'Get your permit', text: 'Pass your exam and your flight test. Then go fly!' },
];

export const faqs = [
  { q: 'How long does it take to get a permit?', a: 'The Transport Canada minimum for the Ultralight Pilot Permit is 10 hours of flying. Most students need more. It depends on how confident you feel, and how confident your instructor is in your flying. We tell you honestly how you are doing, so you only fly the hours you need.' },
  { q: 'Is flying really less expensive now?', a: 'Yes. New sport aircraft and new permit types make flying cheaper and open to more people.' },
  { q: 'Can I study at home?', a: 'Yes. Our ultralight ground school is online, so you can study the theory when it suits you.' },
  { q: 'Where are you?', a: 'In Stouffville, Ontario, north-east of Toronto in the GTA.' },
  { q: 'How do I try it first?', a: 'Fill in the form on this page to ask for an introductory flight. We will call you.' },
];

// PLACEHOLDER contact details
// Contact details come from the current website.
export const contact = {
  phone: '647-218-5403',
  phoneLink: '+16472185403',
  phoneLabel: 'Airport',
  email: 'torontoaerosport@yahoo.ca',
  people: ['Bill Bryan', 'Manny Morales', 'Harpreet Walia'],
  flyingAt: 'Stouffville, Ontario',
  officeAddress: '13282 Ninth Line, Whitchurch-Stouffville, ON L4A 3C7, Canada',   // CHECK: office or mailing address?
};

// Who is told when a student sends flying time for sign-off. WhatsApp number: digits only, with the country code.
// CHECK: this uses the airport phone for now. Put the instructor's own WhatsApp number here.
export const signoff = { whatsapp: contact.phoneLink.replace(/\D/g, ''), email: contact.email };

// Where students send their Interac e-Transfer. Students see this address on the Payments tab.
export const payments = { etransferEmail: 'torontoaerosport@yahoo.ca' };

// What a trip costs (CAD). One price per logbook entry, however long the flight is.
// A trip with any dual time is a dual trip. A trip with only solo time is a solo trip.
export const rates = { dualTrip: 240, soloTrip: 100 };

// Pages from the old site that can be added next:
// About Us, What Are Ultralights, What You Fly, Introductory Flight, Aircraft Ownership,
// Maintenance/Building, Aircraft For Sale, Links Of Interest
