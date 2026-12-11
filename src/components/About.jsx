
import React from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "../style/About.css";

const About = ({
  subtitle,
  title,
  description,
  secondDescription,
  image,
  buttonText,
  stats,
}) => {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* About Image */}
        <div className="about-image-box">
          <img src={image} alt="Nova Spa Relaxation" />

          <div className="about-image-label">
            <span>Relax</span>
            <span>Rejuvenate</span>
            <span>Refresh</span>
          </div>
        </div>

        {/* About Content */}
        <div className="about-content">

          <span className="about-subtitle">
            {subtitle}
          </span>

          <h2>{title}</h2>

          <div className="about-line"></div>

          <p>{description}</p>

          <p>{secondDescription}</p>

          <div className="about-points">
            <div>
              <CheckCircle size={19} />
              Peaceful Environment
            </div>

            <div>
              <CheckCircle size={19} />
              Relaxing Spa Experiences
            </div>

            <div>
              <CheckCircle size={19} />
              Comfort & Personal Care
            </div>
          </div>

          <Link to="/services" className="about-btn">
            {buttonText}
            <ArrowRight size={18} />
          </Link>

        </div>
      </div>

      {/* Statistics */}
      <div className="about-stats">

        {stats.map((item) => (
          <div className="about-stat-card" key={item.id}>
            <h3>{item.number}</h3>
            <p>{item.label}</p>
          </div>
        ))}

      </div>

    </section>
  );
};

export default About;
