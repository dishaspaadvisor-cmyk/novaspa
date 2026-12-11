
import React from "react";
import AboutSection from "../components/About";
import { aboutData } from "../Data/About";

const AboutPage = () => {
  return (
    <>
      <AboutSection
        subtitle={aboutData.subtitle}
        title={aboutData.title}
        description={aboutData.description}
        secondDescription={aboutData.secondDescription}
        image={aboutData.image}
        buttonText={aboutData.buttonText}
        stats={aboutData.stats}
      />
    </>
  );
};

export default AboutPage;
