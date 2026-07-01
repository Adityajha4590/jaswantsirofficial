import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-col animate-on-scroll">
          <img 
            src="/images/cropped-ChatGPT_Image_Apr_5__2026__11_24_55_PM-removebg-preview-e1775411979569.png" 
            alt="Jaswant Sir Foundation Logo" 
            className="footer-logo" 
          />
          <p className="footer-about-text">
            At Jaswant Sir Foundation, we believe that every child deserves access to quality education, regardless of their financial background.
          </p>
        </div>
        
        <div className="footer-col animate-on-scroll" style={{animationDelay: '0.1s'}}>
          <h4 className="footer-heading">Useful Links</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#">Terms and Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#gallery">Gallery</a></li>
          </ul>
        </div>
        
        <div className="footer-col animate-on-scroll" style={{animationDelay: '0.2s'}}>
          <h4 className="footer-heading">Contact Us</h4>
          <form className="contact-form">
            <input type="email" placeholder="Email *" required className="form-input" />
            <textarea placeholder="Comment or Message" className="form-input form-textarea"></textarea>
            <button type="submit" className="btn submit-btn">Submit</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>Copyright © 2026 Jaswant Sir Official | Powered by Jaswant Sir Official</p>
      </div>
    </footer>
  );
};

export default Footer;
