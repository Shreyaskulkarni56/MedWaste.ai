import { useState } from 'react';

export default function TextToSpeechView({ speakText, language }) {
  const [text, setText] = useState('');

  return (
    <div className="chat-view-page fade-in-up">
      <div className="chat-header">
        <div>
          <h2 className="chat-title">Text to Speech</h2>
          <p className="chat-subtitle">Generate lifelike speech for medical instructions and warnings in multiple languages.</p>
        </div>
      </div>

      <div className="chat-center-stage">
        <h1 className="chat-greeting" style={{ marginBottom: '1rem' }}>Generate Speech</h1>
        <p className="stt-descriptor">Enter text manually to synthesize across English, Hindi, or Kannada.</p>
        
        <div style={{ width: '100%', maxWidth: '800px' }}>
          <textarea
            className="chat-input-area"
            placeholder="Type content to narrate..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ 
               width: '100%', 
               padding: '1.5rem', 
               background: 'var(--card-bg)', 
               border: '1px solid var(--card-border)', 
               borderRadius: '16px', 
               minHeight: '200px',
               marginBottom: '2rem'
            }}
          />
        </div>
        
        <button 
           className="stt-btn stt-btn-dark"
           onClick={() => text.trim() && speakText && speakText(text, language)}
           disabled={!text.trim()}
        >
           Synthesize Audio
        </button>
      </div>
    </div>
  );
}
