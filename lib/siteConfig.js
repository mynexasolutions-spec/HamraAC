export const SITE_CONFIG = {
  brandName: 'Hamra Airconditioner',
  brandFirst: 'Hamra',
  brandSecond: 'Airconditioner',
  ownerName: 'Mohd. Arbaz',
  tagline: 'Installation • Repair • Service • Maintenance',
  phoneDisplay: '9810747428',
  phoneHref: 'tel:+919810747428',
  secondaryPhoneDisplay: '8279753726',
  secondaryPhoneHref: 'tel:+918279753726',
  whatsappNumber: '919810747428',
  email: 'arbazsiddiqui123789@gmail.com',
  instagramHandle: '@arbazsiddiqui123789',
  instagramUrl: 'https://www.instagram.com/arbazsiddiqui123789/',
  hoursLabel: '24 Hours Service',
  address: 'House Number F/74, Near Badi Masjid, Chhatarpur Extension, New Delhi - 110074',
  city: 'New Delhi',
  pincode: '110074',
  areaLead: 'Chhatarpur Extension, New Delhi',
  siteUrl: 'https://hamra-airconditioner.vercel.app',
  serviceAreas: [
    'Chhatarpur Extension',
    'Chhatarpur',
    'Sultanpur',
    'Mehrauli',
    'Andheria Mod',
    'Nearby Areas (110074)',
  ],
};

export function getWhatsAppUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
