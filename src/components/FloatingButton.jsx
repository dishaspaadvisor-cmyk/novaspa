
import { Phone, MessageCircle } from 'lucide-react'
import '../style/FloatingButton.css'


export default function FloatingButtons() {
  const phoneNumber = '919876543210'

  return (
    <div className="floating-buttons">

      {/* Call Button */}
      <a
        href={`tel:+${phoneNumber}`}
        className="float-btn call-btn"
        aria-label="Call us"
        title="Call Us"
      >
        <Phone size={23} />
        <span>Call Us</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber}?text=Hello%2C%20I%20want%20to%20book%20a%20spa%20appointment.`}
        target="_blank"
        rel="noopener noreferrer"
        className="float-btn whatsapp-btn"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
      >
        <MessageCircle size={23} />
        <span>WhatsApp</span>
      </a>

    </div>
  )
}
