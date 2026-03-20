import { MicIcon, UploadIcon } from './Icons';

export default function SpeechToTextView({ isListening, startSpeechRecognition, stopSpeechRecognition, isLoading }) {
  return (
    <div className="stt-view-page fade-in-up">
      <div className="stt-header">
        <div>
          <h2 className="chat-title">Speech to Text</h2>
          <p className="chat-subtitle">Experience SOTA transcription with Saaras v3</p>
        </div>
      </div>

      <div className="stt-center-stage">
        <h1 className="chat-greeting" style={{ marginBottom: '1rem' }}>Transcribe speech and get transcripts</h1>
        <p className="stt-descriptor">Record live or upload audio to transcribe in multiple languages</p>
        
        <div className="stt-action-buttons">
          <button 
             className={`stt-btn stt-btn-dark ${isListening ? 'recording' : ''}`}
             onClick={isListening ? stopSpeechRecognition : startSpeechRecognition}
             disabled={isLoading}
          >
             <MicIcon /> {isListening ? 'Stop Recording' : 'Start Speaking'}
          </button>
          
          <button className="stt-btn stt-btn-light">
             <UploadIcon /> Upload Audio
          </button>
        </div>

        <div className="stt-divider">
           <span>or try an example</span>
        </div>

        <div className="stt-examples-container">
           <div className="stt-example-card">
              <div className="stt-example-icon blue-gradient"></div>
              <div className="stt-example-text">
                 <h4>Code Mixed</h4>
                 <p>Gujarati finance news</p>
              </div>
           </div>

           <div className="stt-example-card">
              <div className="stt-example-icon pink-gradient"></div>
              <div className="stt-example-text">
                 <h4>Verbatim</h4>
                 <p>Marathi cricket commentary</p>
              </div>
           </div>

           <div className="stt-example-card">
              <div className="stt-example-icon green-gradient"></div>
              <div className="stt-example-text">
                 <h4>Diarization</h4>
                 <p>Tamil healthcare conversation</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
