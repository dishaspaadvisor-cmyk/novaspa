
import React, { useState } from "react";
import {
  Phone,
  MapPin,
  Mail,
  Send,
  Clock,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import "../style/Contact.css";

const Contact = ({ data }) => {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    service: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*New Appointment Enquiry - Nova Spa*

Customer Name: ${formData.name}
Address: ${formData.address}
Phone Number: ${formData.phone}
Service Name: ${formData.service}
Notes: ${formData.notes || "No additional notes"}
    `;

    const whatsappURL = `https://wa.me/${
      data.whatsapp
    }?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    setFormData({
      name: "",
      address: "",
      phone: "",
      service: "",
      notes: "",
    });
  };

  return (
    <section className="contact-section" id="contact">

      {/* Heading */}
      <div className="contact-heading">
        <span>{data.subtitle}</span>
        <h2>{data.title}</h2>
        <p>{data.description}</p>
      </div>

      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-left">

          <h3>Let's Connect With Us</h3>

          <p className="contact-intro">
            We are here to help you enjoy a peaceful
            and relaxing spa experience.
          </p>

          <div className="contact-info-card">
            <div className="contact-icon">
              <Phone />
            </div>

            <div>
              <h4>Phone Number</h4>
              <a href={`tel:${data.phone}`}>
                {data.phone}
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <FaWhatsapp size={24} />
            </div>

            <div>
              <h4>WhatsApp</h4>
              <a
                href={`https://wa.me/${data.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat With Us
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <MapPin />
            </div>

            <div>
              <h4>Our Address</h4>
              <p>{data.address}</p>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <Mail />
            </div>

            <div>
              <h4>Email Address</h4>
              <a href={`mailto:${data.email}`}>
                {data.email}
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <Clock />
            </div>

            <div>
              <h4>Our Location</h4>
              <p>{data.location}</p>
            </div>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form-box">

          <h3>Book Your Appointment</h3>

          <p>Fill in your details and send us an enquiry.</p>

          <form onSubmit={handleSubmit}>

            <div className="contact-form-group">
              <label>Customer Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9+\-\s()]{10,18}"
                title="Enter a valid phone number"
                required
              />
            </div>

            <div className="contact-form-group">
              <label>Select Spa Service *</label>

              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Choose a service</option>

                {data.services.map((service, index) => (
                  <option key={index} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-form-group">
              <label>Notes</label>

              <textarea
                name="notes"
                placeholder="Write your message or special requirements..."
                rows="4"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit Enquiry
              <Send size={18} />
            </button>

          </form>
        </div>

      </div>

      {/* Google Map */}
      <div className="contact-map-section">

        <div className="map-heading">
          <span>FIND US</span>
          <h2>Visit Our Spa</h2>
          <p>{data.address}</p>
        </div>

        <div className="contact-map">
          <iframe
            title="Nova Spa Google Map"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              data.mapQuery
            )}&output=embed`}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            data.mapQuery
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="map-direction-btn"
        >
          <MapPin size={18} />
          Get Directions
        </a>

      </div>

    </section>
  );
};

export default Contact;
