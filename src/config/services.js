import { Truck, Package, PackageCheck, Route, Building2, MapPin } from 'lucide-react'

/**
 * Service content. Descriptions stay within what the business has confirmed:
 * no prices, delivery-time guarantees, tracking systems or certifications are claimed.
 */
export const SERVICES = [
  {
    slug: 'domestic-courier',
    icon: Truck,
    title: 'Domestic Courier Services',
    short: 'Professional parcel and shipment transportation for domestic destinations.',
    description:
      'Send parcels and shipments to domestic destinations with a team that handles your consignment with care and keeps you informed along the way. Share your pickup and delivery locations and we will take it from there.',
    benefits: [
      'One point of contact for your domestic shipment',
      'Careful handling of every parcel',
      'Friendly, professional support by phone or WhatsApp',
      'Regular communication on your shipment',
    ],
    examples: ['Documents & letters', 'Personal parcels & gifts', 'Small commercial consignments', 'Boxed items'],
    image: 'domestic',
    shipmentType: 'Parcel / package',
  },
  {
    slug: 'cargo-transportation',
    icon: PackageCheck,
    title: 'Cargo Transportation',
    short: 'Movement of goods and cargo with attention to safe handling.',
    description:
      'For larger or heavier consignments, Bhairav Express arranges the movement of goods and cargo with attention to safe handling from loading to delivery. Tell us what you are moving and we will advise on the right arrangement.',
    benefits: [
      'Safe handling of goods and cargo',
      'Suitable for larger and heavier consignments',
      'Clear discussion of your requirements before you commit',
      'Responsive team for questions along the way',
    ],
    examples: ['Boxed household goods', 'Commercial goods in cartons', 'Bulk or heavier packages', 'Mixed consignments'],
    image: 'cargo',
    shipmentType: 'Cargo / goods',
  },
  {
    slug: 'parcel-delivery',
    icon: Package,
    title: 'Parcel Delivery',
    short: 'Convenient transportation of parcels and packages.',
    description:
      'A simple way to get everyday parcels and packages from one place to another. Whether it is a single carton or several, our team will help you plan the delivery and stay in touch.',
    benefits: [
      'Straightforward process for everyday parcels',
      'Care taken with packages of all sizes',
      'Easy to reach before and after you send',
      'Suitable for individuals and small businesses',
    ],
    examples: ['Cartons & boxes', 'Gifts & personal belongings', 'Online seller consignments', 'Family parcels'],
    image: 'parcel',
    shipmentType: 'Parcel / package',
  },
  {
    slug: 'intercity-logistics',
    icon: Route,
    title: 'Intercity Logistics',
    short: 'Transportation support for shipments between cities.',
    description:
      'Transportation support for shipments moving between cities, planned around your route and the nature of your goods. Speak with our team about your cities and requirements.',
    benefits: [
      'Support for city-to-city shipments',
      'Route and shipment details discussed upfront',
      'Dependable movement for one-off and repeat requirements',
      'Consistent communication between pickup and delivery points',
    ],
    examples: ['City-to-city parcels', 'Recurring business routes', 'Stock transfers between locations', 'Palletised or boxed goods'],
    image: 'transport',
    shipmentType: 'Cargo / goods',
  },
  {
    slug: 'business-shipping',
    icon: Building2,
    title: 'Business Shipping Solutions',
    short: 'Courier and transportation support for businesses and commercial shipping requirements.',
    description:
      'Courier and transportation support for businesses with commercial shipping needs. From documents to stock, we work with you to keep shipments moving and your customers informed.',
    benefits: [
      'Support for commercial and repeat shipping needs',
      'Careful handling of business goods',
      'Clear communication your team can rely on',
      'Enquire once and discuss arrangements for ongoing requirements',
    ],
    examples: ['Business documents', 'Trade samples', 'Retail & wholesale orders', 'Stock and inventory transfers'],
    image: 'business',
    shipmentType: 'Business shipment',
  },
  {
    slug: 'kerala-cargo',
    icon: MapPin,
    title: 'Kerala Cargo Services',
    short: 'Cargo transportation on Kerala routes, a route customers specifically mention.',
    description:
      'Customers have mentioned Bhairav Express for cargo transportation on Kerala routes. Speak to our team to confirm the exact destinations, shipment types and arrangements for your consignment.',
    benefits: [
      'Cargo movement on Kerala routes',
      'Exact destinations and arrangements confirmed with our team',
      'Careful handling of goods in transit',
      'Direct communication with the team handling your enquiry',
    ],
    examples: ['Household & personal goods', 'Commercial cartons', 'Family consignments', 'Boxed goods'],
    image: 'kerala',
    shipmentType: 'Kerala cargo',
    note: 'Route coverage is confirmed by our team at the time of enquiry.', // CONFIRM exact Kerala coverage with the owner
  },
]
