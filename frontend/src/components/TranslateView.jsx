import { useState, useEffect } from 'react';
import { TranslateIcon } from './Icons';

const phrases = [
  { lang: "English", text: "Ensuring compliance through intelligent biomedical waste tracking." },
  { lang: "हिंदी (Hindi)", text: "बुद्धिमान जैव चिकित्सा अपशिष्ट ट्रैकिंग के माध्यम से अनुपालन सुनिश्चित करना।" },
  { lang: "ಕನ್ನಡ (Kannada)", text: "ಬುದ್ಧಿವಂತ ಜೈವಿಕ ವೈದ್ಯಕೀಯ ತ್ಯಾಜ್ಯ ಟ್ರ್ಯಾಕಿಂಗ್ ಮೂಲಕ ಅನುಸರಣೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುವುದು." }
];

export default function TranslateView() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex].text;
    let typingSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && displayedText === currentPhrase) {
      const timeout = setTimeout(() => setIsDeleting(true), 2500); // Wait before deleting
      return () => clearTimeout(timeout);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedText((prev) =>
        isDeleting
          ? currentPhrase.substring(0, prev.length - 1)
          : currentPhrase.substring(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, phraseIndex]);

  return (
    <div className="fade-in-up" style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'center' }}>
      <div className="chat-header" style={{ marginBottom: '3rem', paddingBottom: '1rem', borderBottom: 'none', textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
        <div>
          <h2 className="chat-title">Multilingual Translate Core</h2>
          <p className="chat-subtitle">Seamlessly translate medical protocols natively across regions</p>
        </div>
      </div>

      <div className="chat-center-stage" style={{ textAlign: 'center' }}>
        <div style={{ color: 'var(--primary)', transform: 'scale(3)', marginBottom: '3rem' }}>
          <TranslateIcon />
        </div>
        <h1 className="chat-greeting" style={{ marginBottom: '1.5rem', fontSize: '2.5rem' }}>Indian Health Intelligence</h1>

        <div className="translate-showcase glow-card" style={{ padding: '3rem', minHeight: '220px', display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%' }}>
          <span className="lang-badge" style={{ marginBottom: '1.5rem', alignSelf: 'center', background: 'var(--primary)', color: '#fff', padding: '0.4rem 1.2rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600 }}>
            {phrases[phraseIndex].lang}
          </span>
          <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-sans)', color: 'var(--text-primary)', minHeight: '80px', lineHeight: '1.4' }}>
            "{displayedText}<span className="cursor-blink">|</span>"
          </h2>
        </div>

        <p className="stt-descriptor" style={{ marginTop: '3rem', maxWidth: '600px', lineHeight: '1.6' }}>
          The Neural Engine automatically comprehends, generates, and reads out safety protocols seamlessly in English, Hindi, and Kannada. Use the global selector on the Home dashboard to cross the language barrier.
        </p>
      </div>
    </div>
  );
}
