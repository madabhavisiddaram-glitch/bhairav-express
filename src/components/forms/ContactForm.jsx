import EnquiryForm from './EnquiryForm'
import { SHIPMENT_TYPES } from '../../config/site'
import { compose, indianMobile, minLength, optionalEmail, required } from '../../lib/submit'

// Field names must match the static Netlify form definition in index.html (name="contact").
const FIELDS = [
  { name: 'fullName', label: 'Full Name', required: true, autoComplete: 'name', validate: required('Full name') },
  { name: 'phone', label: 'Phone Number', type: 'tel', required: true, autoComplete: 'tel', inputMode: 'tel', placeholder: '98765 43210', validate: indianMobile },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email', span: 2, validate: optionalEmail },
  { name: 'pickupLocation', label: 'Pickup Location', required: true, placeholder: 'Area / city', validate: required('Pickup location') },
  { name: 'deliveryLocation', label: 'Delivery Location', required: true, placeholder: 'Area / city', validate: required('Delivery location') },
  { name: 'shipmentType', label: 'Shipment Type', type: 'select', options: SHIPMENT_TYPES, required: true, span: 2, validate: required('Shipment type') },
  { name: 'message', label: 'Message', type: 'textarea', required: true, span: 2, placeholder: 'Tell us what you are sending and any special requirements.', validate: compose(required('Message'), minLength('Message', 10)) },
]

const INITIAL = { fullName: '', phone: '', email: '', pickupLocation: '', deliveryLocation: '', shipmentType: '', message: '' }

export default function ContactForm() {
  return (
    <EnquiryForm
      formName="contact"
      fields={FIELDS}
      initial={INITIAL}
      nameField="fullName"
      whatsappTitle="I would like to make an enquiry."
      submitLabel="Send Message"
    />
  )
}
