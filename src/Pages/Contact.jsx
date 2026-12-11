
import React from "react";

import ContactSection from "../components/Contact";
import { contactData } from "../Data/Contact";

const ContactPage = () => {
  return (
    <>
      <ContactSection data={contactData} />
    </>
  );
};

export default ContactPage;
