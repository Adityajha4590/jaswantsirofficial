import React from 'react';
import './MissionVision.css';

const MissionVision = () => {
  return (
    <section className="mission-vision" id="about">
      <div className="container">
        <div className="mv-grid">
          <div className="mv-card animate-on-scroll">
            <h2 className="mv-title">Mission and Vision</h2>
            <p className="mv-quote">
              “To provide quality and concept-based education for BPSC aspirants, while ensuring that every student—regardless of their financial background—gets the opportunity to learn and succeed.”
            </p>
            <p className="mv-author">— Jaswant Sir</p>
            <div className="social-link">
              <a href="#" className="btn">Twitter</a>
            </div>
          </div>
          <div className="mv-card animate-on-scroll" style={{animationDelay: '0.2s'}}>
            <h2 className="mv-title">Our Goal</h2>
            <p className="mv-quote">
              “To become a trusted name in Bihar for education and social impact, empowering thousands of students to achieve their dreams and building a brighter, educated future for society and walefare.”
            </p>
            <p className="mv-author">— Jaswant Sir</p>
            <div className="social-link">
              <a href="#" className="btn">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
