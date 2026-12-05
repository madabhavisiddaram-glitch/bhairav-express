import EnquiryForm from './EnquiryForm'
import { SHIPMENT_TYPES } from '../../config/site'
import { indianMobile, optionalEmail, positiveNumber, required } from '../../lib/submit'

// Field names must match the static Netlify form definition in index.html (name="quote").
const FIELDS = [
  { name: 'customerName', label: 'Customer Name', required: true, autoComplete: 'name', validate: required('Customer name') },
  { name: 'mobile', label: 'Mobile Number', type: 'tel', required: true, autoComplete: 'tel', inputMode: 'tel', placeholder: '98765 43210', validate: indianMobile },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', span: 2, validate: optionalEmail },
  { name: 'pickupCity', label: 'Pickup City', required: true, placeholder: 'e.g. Bengaluru', validate: required('Pickup city') },
  { name: 'destinationCity', label: 'Destination City', required: true, validate: required('Destination city') },
  { name: 'shipmentType', label: 'Shipment Type', type: 'select', options: SHIPMENT_TYPES, required: true, validate: required('Shipment type') },
  { name: 'weight', label: 'Approximate Weight', required: true, inputMode: 'decimal', suffix: 'kg', placeholder: 'e.g. 12', validate: positiveNumber('Approximate weight') },
  { name: 'requirements', label: 'Additional Requirements', type: 'textarea', span: 2, placeholder: 'Package size, fragile items, preferred timing, anything else we should know.' },
]

export default function QuoteForm({ shipmentType = '' }) {
  const initial = {
    customerName: '', mobile: '', email: '', pickupCity: '', destinationCity: '',
    shipmentType, weight: '', requirements: '',
  }
  return (
    <EnquiryForm
      formName="quote"
      fields={FIELDS}
      initial={initial}
      nameField="customerName"
      whatsappTitle="I would like a quote for a shipment."
      submitLabel="Submit Enquiry"
    />
  )
}
