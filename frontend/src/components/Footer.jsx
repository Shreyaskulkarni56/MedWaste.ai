import React from 'react';
import { ShieldIcon, SparkleIcon } from './Icons';

const Footer = ({ t }) => {
  return (
    <footer className="footer fade-in-up delay-3">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <SparkleIcon />
            <span>MedWaste.ai</span>
          </div>
          <p className="footer-description">
            Advanced Neural Engine for precise medical waste classification. Encrypted, secure, and AI-powered.
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-column">
            <h4>Technology</h4>
            <ul>
              <li><a href="#">Neural Engine v2.0</a></li>
              <li><a href="#">Computer Vision</a></li>
              <li><a href="#">Voice Synthesis</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Compliance</h4>
            <ul>
              <li><a href="#">Biohazard Guidelines</a></li>
              <li><a href="#">Privacy Protocol</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-security">
          <ShieldIcon />
          <span>End-to-End Encrypted</span>
        </div>
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} MedWaste Guardian. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
