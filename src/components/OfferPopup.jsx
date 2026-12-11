
import { useEffect, useState } from 'react'
import { X, Phone, MessageCircle, Sparkles } from 'lucide-react'
import '../style/OfferPopup.css'

export default function OfferPopup() {
  const [isOpen, setIsOpen] = useState(false)

  const phoneNumber = '918655846596'

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('offerPopupShown')

    if (!alreadyShown) {
      const timer = setTimeout(() => {
        setIsOpen(true)
        sessionStorage.setItem('offerPopupShown', 'true')
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  if (!isOpen) return null

  const whatsappMessage = encodeURIComponent(
    'Hello! I am interested in your special spa package of ₹1,999.'
  )

  return (
    <div className="offer-overlay" onClick={() => setIsOpen(false)}>
      <div
        className="offer-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-popup-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="offer-close"
          onClick={() => setIsOpen(false)}
          aria-label="Close popup"
        >
          <X size={21} />
        </button>

        {/* Top Image */}
        <div className="offer-popup-image">
          <div className="offer-popup-image-text">
            <Sparkles size={25} />
            <span>EXCLUSIVE SPA EXPERIENCE</span>
          </div>
        </div>

        {/* Offer Details */}
        <div className="offer-content">
          <span className="offer-tag">SPECIAL LIMITED-TIME OFFER</span>

          <h2 id="offer-popup-title">Relax. Refresh. Rejuvenate.</h2>

          <p className="offer-description">
            Escape your daily routine and enjoy a relaxing spa experience.
          </p>

          <div className="offer-price">
            <span>Special Package Only</span>
            <strong>₹1,999</strong>
          </div>

          <p className="offer-note">
            Limited-period offer. Terms and conditions apply.
          </p>

          {/* Call & WhatsApp Buttons */}
          <div className="offer-buttons">
            <a
              href={`tel:+${phoneNumber}`}
              className="offer-call-btn"
            >
              <Phone size={18} />
              CALL NOW
            </a>

            <a
              href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="offer-whatsapp-btn"
            >
              <MessageCircle size={18} />
              WHATSAPP
            </a>
          </div>

          <p className="offer-footer">
            Your relaxation journey starts here.
          </p>
        </div>
      </div>
    </div>
  )
}
