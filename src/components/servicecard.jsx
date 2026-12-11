
import React from "react";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import "../style/service.css";

const ServiceCard = ({ title, image, phone, whatsapp }) => {
  return (
    <div className="service-card">

      {/* Service Image */}
      <div className="service-image">
        <img src={image} alt={title} />
      </div>

      {/* Service Details */}
      <div className="service-info">
        <h3>{title}</h3>

        {/* Action Buttons */}
        <div className="service-buttons">

          <a href={`tel:${phone}`} className="call-btn">
            <Phone size={17} />
            Call Now
          </a>

          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <FaWhatsapp size={17} />
            WhatsApp
          </a>

        </div>
      </div>

    </div>
  );
};

export default ServiceCard;
