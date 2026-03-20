import { MicIcon } from './Icons';

export default function VoiceCard({ isListening, speechOutput, isLoading, t, startSpeechRecognition, stopSpeechRecognition }) {
  return (
    <div className="glow-card feature-card fade-in-up delay-1">
      <div className="card-content">
        <div className="card-header">
          <div className={`icon-box ${isListening ? 'listening-active' : ''}`}>
            <MicIcon />
          </div>
          <h2>{t.audioTitle}</h2>
        </div>
        <p className="card-desc">{t.audioDesc}</p>

        <div className="input-feedback">
          {isListening ? (
            <div className="audio-visualizer">
              <span className="bar"></span><span className="bar"></span><span className="bar"></span><span className="bar"></span><span className="bar"></span>
            </div>
          ) : (
            <span className="feedback-text">{speechOutput || t.systemStandby}</span>
          )}
        </div>

        <button
          className="btn-glass full-width"
          onClick={isListening ? stopSpeechRecognition : startSpeechRecognition}
          disabled={isLoading}
        >
          {isListening ? t.stopVoice : t.initVoice}
        </button>
      </div>
    </div>
  );
}
