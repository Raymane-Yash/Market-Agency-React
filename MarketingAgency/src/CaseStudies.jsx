import { useState, useEffect } from "react";
import "./CaseStudies.css";
import InfluencerGrowth from "./assets/influencerGrowth.png";
import Content from "./assets/ContentMonetize.jpg"
import Partnership from "./assets/Partnership.jpg"

// Example case study data 
const caseStudiesData = [
  {
    id: 1,
    title: "Influencer Growth Campaign",
    description:
      "Helped a lifestyle influencer grow from 50K to 200K followers in 6 months through optimized content strategy and brand collaborations.",
    result: "4x audience growth",
    image: InfluencerGrowth
  },
  {
    id: 2,
    title: "Brand Partnership Success",
    description:
      "Connected a fashion brand with 10+ influencers, generating a combined reach of 5M+ within 3 months.",
    result: "5M+ impressions",
    image: Partnership,
  },
  {
    id: 3,
    title: "Monetization Boost",
    description:
      "Guided a gaming creator to monetize streams effectively, resulting in a 200% revenue increase.",
    result: "200% revenue growth",
    image:Content
  },
];

export default function CaseStudies({dark}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={`case-studies ${visible ? "visible" : ""}`}>
      <h2 className="highlight">Case Studies</h2>
      <p>Real stories of how we helped creators and brands grow.</p>

      <div className="case-grid">
        {caseStudiesData.map((study) => (
          <div className="case-card" key={study.id}>
            <div className="case-image">
              <img src={study.image} alt={study.title} />
            </div>
            <div className="case-content">
              <h3>{study.title}</h3>
              <p>{study.description}</p>
              <span className="case-result">{study.result}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
