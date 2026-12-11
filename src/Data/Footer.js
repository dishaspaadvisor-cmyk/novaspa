import { contactData } from "./Contact";

export const footerData = {
  logo: "/Image/1.png",
  name: "Nova Spa",
  location: "Malad",

  description:
    "Relax, refresh and rejuvenate your mind and body with our professional spa and wellness services.",

  services: [
    "Full Body Massage",
    "Swedish Massage",
    "Deep Tissue Massage",
    "Aromatherapy",
    "Foot Reflexology",
    "Body Scrub",
  ],

  quickLinks: [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Services", link: "/services" },
    { name: "Gallery", link: "/gallery" },
    { name: "Offers", link: "/offers" },
    { name: "Contact", link: "/contact" },
  ],

  socialLinks: [
    { name: "Instagram", link: "https://www.instagram.com/" },
    { name: "Facebook", link: "https://www.facebook.com/" },
    { name: "YouTube", link: "https://www.youtube.com/" },
  ],

  phone: "+91 8655846596",
  whatsapp: "918655846596",
  address: contactData.address,
};