
import React from "react";
import {
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

import { footerData } from "../Data/Footer";
import "../style/Footer.css";

const socialIcons = {
  Instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle className="social-icon-dot" cx="17.5" cy="6.5" r="1" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h1.7V1.4C17 1.2 16 1 14.6 1 11.6 1 10 2.8 10 6v3H7v4h3v8z" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path className="social-icon-play" d="m10 9 5 3-5 3z" />
    </svg>
  ),
};

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src={footerData.logo} alt="Nova Spa Logo" />
       
          </Link>

          <p>{footerData.description}</p>

          <div className="footer-socials">
            {footerData.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                title={social.name}
              >
                {socialIcons[social.name]}
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <ul>
            {footerData.services.map((service) => (
              <li key={service}>
                <Link to="/services">
                  <ArrowUpRight size={14} />
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            {footerData.quickLinks.map((item) => (
              <li key={item.name}>
                <Link to={item.link}>
                  <ArrowUpRight size={14} />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>Get In Touch</h3>

          <a href={`tel:${footerData.phone}`}>
            <Phone size={17} />
            {footerData.phone}
          </a>

          <a
            href={`https://wa.me/${footerData.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp size={17} />
            WhatsApp Us
          </a>

          <p>
            <MapPin size={17} />
            {footerData.address}
          </p>

          <Link to="/contact" className="footer-booking">
            Book Appointment <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Nova Spa Malad. All Rights Reserved.
        </p>
        <Link to="/">Back to Top ↑</Link>
      </div>
    </footer>
  );
};

export default Footer;
