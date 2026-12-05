/**
 * Central business configuration.
 * Everything marked CONFIRM should be verified with the Bhairav Express owner before launch.
 */
export const SITE = {
  name: 'Bhairav Express',
  tagline: 'Delivering Trust. Connecting Destinations.',
  shortDescription:
    'A courier, parcel and cargo transportation service based on Mission Road, Bengaluru, focused on careful handling, timely movement and responsive customer support.',

  phoneDisplay: '+91 77959 91260',
  phoneTel: '+917795991260',

  // CONFIRM: the verified listing only gives one number. Confirm it is active on WhatsApp,
  // or replace with a dedicated WhatsApp Business number (digits only, with country code).
  whatsappNumber: '917795991260',

  address: {
    line1: '4, 1st Cross, Mission Road',
    line2: 'Electronic Corner',
    city: 'Bengaluru',
    state: 'Karnataka',
    pin: '560027',
    country: 'India',
  },

  // CONFIRM: wording shown on the Coverage section. Update once the owner confirms real coverage.
  coverageStatement:
    'Bengaluru is our operating base. Domestic shipping routes, including Kerala cargo, are confirmed with our team when you enquire.',

  listingUrl:
    'https://www.justdial.com/Bangalore/Bhairav-Express-Mission-Road/080PXX80-XX80-260623134441-P5L5_BZDET',
}

export const fullAddress = () => {
  const a = SITE.address
  return `${a.line1}, ${a.line2}, ${a.city}, ${a.state} ${a.pin}, ${a.country}`
}

export const mapsEmbedUrl = () =>
  `https://maps.google.com/maps?q=${encodeURIComponent(
    `Bhairav Express, ${fullAddress()}`,
  )}&z=16&output=embed`

export const mapsDirectionsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Bhairav Express, ${fullAddress()}`,
  )}`

export const whatsappUrl = (text = 'Hello Bhairav Express, I would like to enquire about a shipment.') =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`

export const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Why Choose Us', to: '/#why-choose-us', hash: true },
  { label: 'Contact', to: '/contact' },
]

export const SHIPMENT_TYPES = [
  'Documents & letters',
  'Parcel / package',
  'Cargo / goods',
  'Business shipment',
  'Kerala cargo',
  'Other',
]
