
import React from "react";
import { services } from "../Data/services";
import ServiceCard from "../components/servicecard";
import "../style/service.css";

const Service = () => {

  // Replace with your actual spa contact details
  const phone = "918655846596";
  const whatsapp = "918655846596";

  return (
    <section className="services-section" id="services">

      <div className="services-heading">
        <span>OUR SERVICES</span>
        <h2>Our Spa Services</h2>
        <p>
          Relax, Rejuvenate and Refresh Your Mind & Body
          with our premium spa treatments.
        </p>
      </div>

      <div className="services-grid">

        {services.map((service) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            image={service.image}
            phone={phone}
            whatsapp={whatsapp}
          />
        ))}

      </div>

    </section>
  );
};

export default Service;
