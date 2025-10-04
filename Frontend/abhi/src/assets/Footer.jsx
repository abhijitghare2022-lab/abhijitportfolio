import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <p>© {new Date().getFullYear()} Abhijit Ghare. All rights reserved.</p>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/abhijit-ghare-3b1947296?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/ABHIJITGHARE" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="mailto:abhijitghare2022@gmail.com">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;