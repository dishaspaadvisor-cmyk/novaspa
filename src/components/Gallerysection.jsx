
import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import "../style/Gallary.css";

const Gallerysection = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <div className="gallery-grid">
        {images.map((item) => (
          <div
            className="gallery-item"
            key={item.id}
            onClick={() => setSelectedImage(item)}
          >
            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <h3>{item.title}</h3>
              <ZoomIn size={25} />
            </div>
          </div>
        ))}
      </div>

      {/* Image Preview */}
      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="gallery-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            <X size={30} />
          </button>

          <img
            src={selectedImage.image}
            alt={selectedImage.title}
            onClick={(e) => e.stopPropagation()}
          />

          <h3>{selectedImage.title}</h3>
        </div>
      )}
    </>
  );
};

export default Gallerysection;
