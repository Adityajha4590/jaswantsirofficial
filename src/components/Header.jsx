import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo-container">
          <a href="/">
            <img 
              src="/images/cropped-ChatGPT_Image_Apr_5__2026__11_24_55_PM-removebg-preview-e1775411979569.png" 
              alt="Jaswant Sir Official Logo" 
              className="logo"
            />
          </a>
        </div>
        <nav className="navbar">
          <ul className="nav-links">
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#achievements" className="nav-link">Achievement's</a></li>
            <li><a href="#charity" className="nav-link">Trust & walefare</a></li>
            <li><a href="#gallery" className="nav-link">Gallery</a></li>
            <li><a href="#library" className="nav-link highlight">My Library</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
