
import React from "react";
import { offers } from "../Data/Offers";
import Offercard from "../components/Offercard";
import "../style/Offers.css";

const Offers = () => {

  // Replace with your actual spa number
  const phone = "918655846596";
  const whatsapp = "918655846596";

  return (
    <section className="offers-section" id="offers">

      <div className="offers-heading">
        <span>Special Deals</span>

        <h2>Exclusive Spa Offers</h2>

        <p>
          Enjoy our special spa packages and experience
          complete relaxation at Nova Spa Malad.
        </p>
      </div>

      <div className="offers-grid">

        {offers.map((offer) => (
          <Offercard
            key={offer.id}
            title={offer.title}
            image={offer.image}
            phone={phone}
            whatsapp={whatsapp}
          />
        ))}

      </div>

    </section>
  );
};

export default Offers;
