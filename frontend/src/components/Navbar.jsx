import { useState } from 'react';

export default function Navbar({ theme, toggleTheme, setActivePage, handleStartEngine, engineStarted }) {
  const [showPlatform, setShowPlatform] = useState(false);

  return (
    <div className="navbar-container">
      <nav className={`pill-navbar-base fade-in-up ${showPlatform ? 'expanded' : ''}`}>

        {/* Persistent Pill Header */}
        <div className="pill-header">
          <div className="pill-brand" style={{ cursor: 'pointer' }} onClick={() => setActivePage && setActivePage('home')}>medwaste.ai</div>

          <div className="pill-links hidden-mobile">
            <button
              className={`nav-link-btn ${showPlatform ? 'active' : ''}`}
              onClick={() => setShowPlatform(!showPlatform)}
            >
              PLATFORM
            </button>
            <a href="#developers" onClick={(e) => { e.preventDefault(); if (setActivePage) setActivePage('developers'); }}>DEVELOPERS</a>
            <a href="#resources">RESOURCES</a>
            <a href="#company">COMPANY</a>
          </div>

          <div className="pill-actions">
            {!engineStarted && (
              <button className="pill-btn-dark" onClick={handleStartEngine}>Experience Engine</button>
            )}
            <button onClick={toggleTheme} className="pill-btn-light">
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </div>

        {/* Expandable Megamenu Block */}
        <div className="pill-expanded-panel">
          <div className="panel-grid">
            <div className="panel-col">
              <h3 className="panel-title">MedWaste Guardian <span className="text-gradient">Platform</span></h3>
              <p className="panel-desc">
                An advanced AI-powered neural sorting engine engineered to flawlessly categorize, secure, and dispose of biomedical waste.
                Deploying cutting-edge Computer Vision via YOLOv8 and dynamic Natural Language Processing, our platform ensures absolute compliance,
                safety, and environmental sustainability within modern healthcare facilities.
              </p>
            </div>
            <div className="panel-col panel-quick-links">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#docs">→ Real-time Documentation</a></li>
                <li><a href="#compliance">→ Legal Compliance Module</a></li>
                <li><a href="#api">→ Developer API</a></li>
              </ul>
            </div>
          </div>
        </div>

      </nav>
    </div>
  );
}
