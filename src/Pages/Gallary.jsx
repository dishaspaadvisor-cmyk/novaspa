
import React from "react";
import { galleryData } from "../Data/Gallary";
import Gallerysection from "../components/Gallerysection";
import "../style/Gallary.css";

const Gallary = () => {
  return (
    <section className="gallery-section" id="gallery">

      <div className="gallery-heading">
        <span>Our Gallery</span>

        <h2>Explore Nova Spa</h2>

        <p>
          Discover our peaceful spa environment,
          relaxing treatments and premium wellness experience.
        </p>
      </div>

      <Gallerysection images={galleryData} />

    </section>
  );
};

export default Gallary;
