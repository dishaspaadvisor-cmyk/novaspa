
import React from "react";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import "../style/Offers.css";

const Offercard = ({ title, image, phone, whatsapp }) => {
  return (
    <article className="offer-card">

      {/* Offer Image */}
      <div className="offer-image">
        <img src={image} alt={title} loading="lazy" width="370" height="485" />
      </div>

      {/* Offer Details */}
      <div className="offer-info">
        <h3>{title}</h3>

        {/* Action Buttons */}
        <div className="offer-buttons">

          <a href={`tel:+${phone}`} className="offer-call-btn">
            <Phone size={17} />
            Call Now
          </a>

          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hello, I want to know more about ${title}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="offer-whatsapp-btn"
          >
            <FaWhatsapp size={17} />
            WhatsApp
          </a>

        </div>
      </div>

    </article>
  );
};

export default Offercard;
