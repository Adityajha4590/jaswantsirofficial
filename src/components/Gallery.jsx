import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const galleryImages = [
    '/images/NCERT-aims-to-improve-Government-Schools-reputation.jpg',
    '/images/images.jpg',
    '/images/education.jpg',
    '/images/How-education-crowdfunding-can-impact-students-from-government-schools.webp'
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div className="text-center animate-on-scroll">
          <h2 className="section-title">Our Gallery</h2>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((src, index) => (
            <div key={index} className="gallery-item animate-on-scroll" style={{animationDelay: `${index * 0.1}s`}}>
              <img src={src} alt={`Gallery Image ${index + 1}`} className="gallery-image" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
