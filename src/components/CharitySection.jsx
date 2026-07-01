import React from 'react';
import './CharitySection.css';

const CharitySection = () => {
  const images = [
    '/images/media__1782890740895.jpg',
    '/images/media__1782890740907.jpg',
    '/images/media__1782890741004.jpg',
    '/images/media__1782890741027.jpg',
    '/images/media__1782890741035.jpg'
  ];

  return (
    <div className="custom-charity-container">
      <div className="charity-text-column">
        <p>
          At Jaswant Sir Foundation, we believe that every child deserves access to quality education, regardless of their financial background. Through our NGO initiative, we provide free education, study materials, and guidance to underprivileged students across Bihar.
        </p>
        <p>
          Education is the most powerful tool to eradicate poverty and build a strong society. Many talented students are forced to drop out due to financial constraints, losing their chance to contribute to the nation. We aim to bridge this gap by offering a supportive environment where children can thrive and learn without the burden of educational expenses.
        </p>
        <p>
          Our programs involve community-driven tutoring, regular distribution of notebooks, textbooks, and essential stationery. By focusing on concept-based learning, we are not just teaching them for exams, but preparing them for life. We invite you to join our mission—your support, big or small, directly empowers these young minds and transforms their futures.
        </p>
      </div>

      <div className="charity-images-grid">
        {images.map((src, index) => (
          <div key={index} className={`grid-img-wrap img-box-${index}`}>
            <img src={src} alt={`Charity Activity ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CharitySection;
