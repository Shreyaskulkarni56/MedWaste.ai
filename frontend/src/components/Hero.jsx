import { SparkleIcon, MicIcon, ChatIcon, CameraIcon } from './Icons';
import { useState, useEffect } from 'react';

export default function Hero({ t, language, setLanguage, engineStarted, animationState }) {
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = "medwaste.ai";

  // Typing animation state for the main hero title
  const [typedTitleIndex, setTypedTitleIndex] = useState(0);
  const l1 = (t.heroTitleLine1 || '') + ' ';
  const l2 = t.heroTitleLine2 || '';
  const l3 = t.heroTitleLine3 || '';
  const fullTitleLength = l1.length + l2.length + l3.length;

  const [scrollTransform, setScrollTransform] = useState({ scale: 1, opacity: 1 });

  useEffect(() => {
    if (engineStarted || animationState === 'zooming') return;
    const scrollArea = document.querySelector('.main-scroll-area');
    if (!scrollArea) return;

    const handleScroll = (e) => {
      const st = e.target.scrollTop;
      requestAnimationFrame(() => {
        const scale = Math.max(0.5, 1 - st * 0.0012);
        const opacity = Math.max(0, 1 - st * 0.002);
        setScrollTransform({ scale, opacity });
      });
    };

    scrollArea.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollArea.removeEventListener('scroll', handleScroll);
  }, [engineStarted, animationState]);

  useEffect(() => {
    if (engineStarted && animationState !== 'zooming') return;
    
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.substring(0, typedText.length + 1));
      }, 120); 
      return () => clearTimeout(timeout);
    } else {
      setIsTypingComplete(true);         
    }
  }, [typedText, engineStarted, animationState]);

  // Reset title typing when language or engine state changes
  useEffect(() => {
    setTypedTitleIndex(0);
  }, [language, engineStarted]);

  // Type title sequentially
  useEffect(() => {
    if (engineStarted && typedTitleIndex < fullTitleLength) {
      const timeout = setTimeout(() => {
        setTypedTitleIndex(prev => prev + 1);
      }, 50); // fast typing speed
      return () => clearTimeout(timeout);
    }
  }, [typedTitleIndex, engineStarted, fullTitleLength]);

  const currentL1 = l1.substring(0, typedTitleIndex);
  const currentL2 = typedTitleIndex > l1.length ? l2.substring(0, typedTitleIndex - l1.length) : '';
  const currentL3 = typedTitleIndex > l1.length + l2.length ? l3.substring(0, typedTitleIndex - l1.length - l2.length) : '';

  if (!engineStarted || animationState === 'zooming') {
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column' }}>
        <header className="hero-section fade-in-up" style={{ height: '80vh', display: 'flex', flexDirection: 'column', justifyItems: 'center', justifyContent: 'center', alignItems: 'center', width: '100%', maxWidth: '100%' }}>
          
          <div style={{ 
            transform: animationState !== 'zooming' ? `scale(${scrollTransform.scale})` : 'none', 
            opacity: animationState !== 'zooming' ? scrollTransform.opacity : 1, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            width: '100%',
            willChange: 'transform, opacity'
          }}>
            <h1 className={`medwaste-splash-text ${animationState === 'zooming' ? 'zoom-out-anim' : ''}`}>
              {typedText}<span className="cursor-blink">|</span>
            </h1>
            <p className="hero-subtitle" style={{ marginTop: '1.5rem', maxWidth: '600px', textAlign: 'center', transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)', opacity: (isTypingComplete && animationState !== 'zooming') ? 1 : 0, transform: (isTypingComplete && animationState !== 'zooming') ? 'translateY(0)' : 'translateY(20px)' }}>
              The intelligent platform for biomedical hazard processing and Guidance.
            </p>
          </div>

          <div className="tech-stack-ticker-container" style={{ opacity: (isTypingComplete && animationState !== 'zooming') ? 1 : 0, transition: 'opacity 1s ease 0.5s' }}>
            <div className="tech-stack-ticker">
              {[
                "OpenAI GPT-4", "YOLOv8 Vision", "React.js", "Flask API", "Google Cloud", 
                "PyTorch", "TailwindCSS", "Bio-Medical DB", "STT/TTS Neural", 
                "OpenAI GPT-4", "YOLOv8 Vision", "React.js", "Flask API", "Google Cloud", 
                "PyTorch", "TailwindCSS", "Bio-Medical DB", "STT/TTS Neural"
              ].map((tech, i) => (
                <div key={i} className="tech-stack-item">
                  <div className="tech-stack-dot"></div>
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </header>

        <section style={{ 
          padding: '2rem 1rem 6rem', 
          maxWidth: '1300px', 
          margin: '0 auto', 
          width: '100%', 
          transition: 'all 0.5s ease',
          opacity: (isTypingComplete && animationState !== 'zooming') ? 1 : 0, 
          transform: (isTypingComplete && animationState !== 'zooming') ? 'translateY(0)' : 'translateY(40px)',
          pointerEvents: animationState === 'zooming' ? 'none' : 'auto'
        }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.2rem', marginBottom: '3.5rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>System Architecture</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', paddingBottom: '4rem' }}>
            <div className="glow-card feature-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '2.5rem', width: '100%', maxWidth: '800px' }}>
               <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, gap: '1.25rem' }}>
                  <div className="audio-eq"><span></span><span></span><span></span></div>
                  <div className="audio-pulse" style={{ color: '#fff', background: 'var(--primary)', padding: '1.25rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
                     <MicIcon />
                  </div>
                  <div className="audio-eq right-eq"><span></span><span></span><span></span></div>
               </div>
               <div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>Speech Intelligence</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>Direct dictation algorithms allowing healthcare workers to securely vocalize complex biomedical payloads for instant, hands-free categorization operations.</p>
               </div>
            </div>

            <div className="glow-card feature-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '2.5rem', width: '100%', maxWidth: '800px' }}>
               <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, paddingRight: '1rem' }}>
                  <div style={{ color: '#fff', background: 'var(--secondary)', padding: '1.25rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
                     <ChatIcon />
                  </div>
                  <div className="typing-dots"><span></span><span></span><span></span></div>
               </div>
               <div>
                 <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>Neural Terminal</h3>
                 <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>An advanced multilingual Natural Language bridge. Request intricate compliance queries in distinct regional languages (English, Hindi, Kannada).</p>
               </div>
            </div>

            <div className="glow-card feature-card" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '2.5rem', width: '100%', maxWidth: '800px' }}>
               <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, paddingRight: '1rem' }}>
                  <div style={{ color: '#fff', background: 'var(--success)', padding: '1.25rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                     <CameraIcon />
                     <div className="vision-scanner-line"></div>
                  </div>
               </div>
               <div>
                 <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>Vision Matrix</h3>
                 <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>Deep-learning YOLOv8 integration parses uploaded bio-hazard visuals, identifying specific anomalies and returning rigid legal routing instructions.</p>
               </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <header className="hero-section fade-in-up delay-1">
      <div className="hero-badge">
        <SparkleIcon />
        <span>{t.heroBadge}</span>
      </div>
      <h1 className="hero-title">
        {currentL1}<span className="text-gradient">{currentL2}</span><br />
        {currentL3}
        {typedTitleIndex < fullTitleLength && <span className="cursor-blink">|</span>}
      </h1>
      <p className="hero-subtitle">
        {t.heroSubtitle}
      </p>

      <div className="lang-switcher hero-lang-switcher">
        <div className="lang-slider" data-lang={language} />
        <button 
          className={`lang-btn ${language === 'en' ? 'active' : ''}`}
          onClick={() => setLanguage('en')}
        >
          English
        </button>
        <button 
          className={`lang-btn ${language === 'hi' ? 'active' : ''}`}
          onClick={() => setLanguage('hi')}
        >
          हिन्दी
        </button>
        <button 
          className={`lang-btn ${language === 'kn' ? 'active' : ''}`}
          onClick={() => setLanguage('kn')}
        >
          ಕನ್ನಡ
        </button>
      </div>

      {!engineStarted && (
        <a href="#workbench" className="btn-primary hero-btn">
          {t.initiateBtn}
        </a>
      )}
    </header>
  );
}
