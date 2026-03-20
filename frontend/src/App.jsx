import { useState, useRef, useEffect } from 'react';
import './index.css';

import { translations } from './utils/translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Loader from './components/Loader';
import ResultsDashboard from './components/ResultsDashboard';
import Sidebar from './components/Sidebar';
import Developers from './components/Developers';
import ChatView from './components/ChatView';
import SpeechToTextView from './components/SpeechToTextView';
import TextToSpeechView from './components/TextToSpeechView';
import VisionView from './components/VisionView';
import TranslateView from './components/TranslateView';
import Footer from './components/Footer';

function App() {
  const [engineStarted, setEngineStarted] = useState(false);
  const [animationState, setAnimationState] = useState('idle');

  const handleStartEngine = () => {
    if (engineStarted) return;
    setAnimationState('zooming');
    setTimeout(() => {
      setEngineStarted(true);
      setAnimationState('completed');
    }, 800);
  };

  const [textInput, setTextInput] = useState('');
  const [speechOutput, setSpeechOutput] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [loadingText, setLoadingText] = useState('Consulting core intelligence...');

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activePage, setActivePage] = useState('home');

  const [result, setResult] = useState({
    visible: false,
    title: '',
    desc: '',
    confidence: null,
    binColor: '',
    binLabel: ''
  });

  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');
  const t = translations[language];

  const fileInputRef = useRef(null);
  const containerRef = useRef(null);

  // Magic Mouse Glow Effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const cards = containerRef.current.querySelectorAll('.glow-card');
      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark'; // Force dark by default for visual wow
    document.documentElement.setAttribute('data-theme', savedTheme);
    setTheme(savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    setTheme(newTheme);
  };

  // --- TTS Implementation ---
  const speakText = async (text, langCode) => {
    if (!text) return;

    // Convert 'en', 'hi', 'kn' passed by context to standard gTTS expected keys
    // Since gTTS expects 'kn', 'hi', 'en', we can just pass the langCode directly.
    try {
      const res = await fetch("http://127.0.0.1:5000/synthesize_speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text, language: langCode })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      // Stop any existing audio
      if (window.currentAudio) {
        window.currentAudio.pause();
        window.currentAudio.currentTime = 0;
      }

      const audio = new Audio('data:audio/mp3;base64,' + data.audio);
      window.currentAudio = audio; // Keep a reference to stop it if needed
      audio.play();

    } catch (err) {
      console.error("Text-to-Speech Error:", err);
    }
  };

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const determineBin = (description) => {
    const lowerDesc = description.toLowerCase();

    // RED BIN keywords
    const isRed = lowerDesc.includes('red bag') || lowerDesc.includes('syringe') ||
      lowerDesc.includes('sharp') || lowerDesc.includes('red') ||
      lowerDesc.includes('ಕೆಂಪು') || lowerDesc.includes('blood');


    // YELLOW BIN keywords
    const isYellow = lowerDesc.includes('yellow bag') || lowerDesc.includes('bandage') ||
      lowerDesc.includes('yellow') || lowerDesc.includes('cotton') ||
      lowerDesc.includes('glove') || lowerDesc.includes('लाल') ||
      lowerDesc.includes('पीला') || lowerDesc.includes('ಹಳದಿ') ||  
      lowerDesc.includes('placenta') || lowerDesc.includes('tissue');

    // BLUE BIN keywords
    const isBlue = lowerDesc.includes('blue') || lowerDesc.includes('glass') ||
      lowerDesc.includes('vial') || lowerDesc.includes('ampoule') ||
      lowerDesc.includes('नीला') || lowerDesc.includes('ನೀಲಿ') ||
      lowerDesc.includes('plastic');

    if (isRed) {
      return { binColor: '#ef4444', binLabel: 'RED BIN' };
    } else if (isYellow) {
      return { binColor: '#f59e0b', binLabel: 'YELLOW BIN' };
    } else if (isBlue) {
      return { binColor: '#3b82f6', binLabel: 'BLUE BIN' };
    } else {
      return { binColor: '#64748b', binLabel: 'GENERAL' };
    }
  };

  const updateResult = (title, desc, confidence, rawDesc = desc) => {
    const { binColor, binLabel } = determineBin(rawDesc || desc);
    setResult({ visible: true, title, desc, confidence, binColor, binLabel });
    setActivePage('tts');
  };

  // --- Voice Input via Backend ---
  const startSpeechRecognition = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = async () => {
        // Stop audio tracks after recording
        stream.getTracks().forEach(track => track.stop());

        const mimeType = mediaRecorderRef.current.mimeType || "audio/webm";
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        console.log("Audio payload ready. Size:", audioBlob.size, "Mime:", mimeType);

        const formData = new FormData();
        formData.append("audio", audioBlob, "recording.webm");

        setSpeechOutput("Processing audio via backend...");
        setLoadingText("Transcribing speech...");
        setIsLoading(true);

        try {
          const res = await fetch("http://127.0.0.1:5000/predict/speech", {
            method: "POST",
            body: formData
          });
          const data = await res.json();
          if (data.error) throw new Error(data.error);

          const transcribedText = data.response;
          setSpeechOutput(`"${transcribedText}"`);
          setTextInput(transcribedText);

          if (!transcribedText || !transcribedText.trim()) {
            setSpeechOutput("No recognizable text in audio.");
            setIsLoading(false);
            return;
          }

          // Send recognized text to the standard RAG query
          await sendQuery(transcribedText);

        } catch (err) {
          setSpeechOutput("Voice interface error.");
          updateResult("Speech Processing Failed", err.message, null);
          setIsLoading(false);
        }
      };

      mediaRecorderRef.current.start();
      setIsListening(true);
      setSpeechOutput("Listening to environment... (Click again to stop)");
      setResult(prev => ({ ...prev, visible: false }));

    } catch (err) {
      alert("Microphone permission denied or not supported.");
    }
  };

  const stopSpeechRecognition = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
      setIsListening(false);
    }
  };

  // --- Text Input ---
  const sendQuery = async (queryText = textInput) => {
    if (!queryText || !queryText.trim()) {
      setIsLoading(false);
      return;
    }

    setLoadingText("Synthesizing RAG logic...");
    setIsLoading(true);
    setResult(prev => ({ ...prev, visible: false }));

    try {
      const res = await fetch("http://127.0.0.1:5000/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: queryText, language: language })
      });
      const data = await res.json();

      if (data.error) throw new Error(data.error);
      const rawText = data.raw_response || data.response;
      updateResult("Cognitive Analysis Complete", data.response, null, rawText);
      speakText(data.response, language);
    } catch (err) {
      updateResult("System Error", err.message, null);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Image Input ---
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const uploadImage = async () => {
    if (!imageFile) {
      alert("Please initialize image sequence first.");
      return;
    }

    setLoadingText("Running Computer Vision Engine...");
    setIsLoading(true);
    setResult(prev => ({ ...prev, visible: false }));

    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("language", language);

    try {
      const res = await fetch("http://127.0.0.1:5000/predict/image", {
        method: "POST",
        body: formData
      });
      const data = await res.json();

      if (data.error) throw new Error(data.error);

      if (data.classification && data.classification.length > 0 && typeof data.classification !== 'string') {
        const item = data.classification[0];
        const guidance = data.disposal_guidance;
        const rawGuidance = data.raw_guidance || guidance;
        // Pass original detected label along with guidance to ensure correct bin detection
        updateResult(`Visual Target: ${item.label}`, guidance, item.confidence, rawGuidance + " " + item.label);
        speakText(guidance, language);
      } else {
        updateResult("No Bio-Hazard Detected", "Visual spectrum clear. No categorized medical waste detected.", "Low");
      }
    } catch (err) {
      updateResult("Vision Sync Error", err.message, null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div ref={containerRef} className="app-wrapper app-layout">
      {engineStarted && (
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          toggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          activePage={activePage}
          setActivePage={setActivePage}
        />
      )}
      <div className={`main-wrapper ${(!engineStarted || isSidebarCollapsed) ? 'sidebar-collapsed' : ''}`}>
        <div className={`main-scroll-area ${(!engineStarted) ? 'full-width' : ''}`}>

        {/* Cinematic Ambient Background */}
        <div className="ambient-bg">
          <div className="aurora aurora-1"></div>
          <div className="aurora aurora-2"></div>
          <div className="aurora aurora-3"></div>
          <div className="grain-overlay"></div>
        </div>

        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          t={t}
          setActivePage={setActivePage}
          handleStartEngine={handleStartEngine}
          engineStarted={engineStarted}
        />

        <main className="main-content">
          {engineStarted && activePage === 'developers' && <Developers />}

          {engineStarted && activePage === 'chat' && !result.visible && !isLoading && (
            <ChatView textInput={textInput} setTextInput={setTextInput} isLoading={isLoading} sendQuery={sendQuery} />
          )}

          {engineStarted && activePage === 'stt' && !result.visible && !isLoading && (
            <SpeechToTextView
              isListening={isListening}
              startSpeechRecognition={startSpeechRecognition}
              stopSpeechRecognition={stopSpeechRecognition}
              isLoading={isLoading}
            />
          )}

          {engineStarted && activePage === 'tts' && !result.visible && !isLoading && (
            <TextToSpeechView speakText={speakText} language={language} />
          )}

          {engineStarted && activePage === 'vision' && !result.visible && !isLoading && (
            <VisionView
              imagePreview={imagePreview}
              fileInputRef={fileInputRef}
              handleImageChange={handleImageChange}
              uploadImage={uploadImage}
              isLoading={isLoading}
            />
          )}

          {activePage === 'home' && !result.visible && !isLoading && (
            <>
              <Hero t={t} language={language} setLanguage={setLanguage} engineStarted={engineStarted} animationState={animationState} />

              {engineStarted && (
                <div id="translate-section" style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid var(--card-border)', width: '100%', paddingBottom: '4rem' }}>
                  <TranslateView />
                </div>
              )}
            </>
          )}

          {/* Futuristic Loading State */}
          {isLoading && <Loader loadingText={loadingText} />}

          {/* Intelligent Output Dashboard */}
          {(activePage === 'home' || activePage === 'chat' || activePage === 'stt' || activePage === 'tts') && !isLoading && result.visible && (
            <ResultsDashboard
              result={result}
              setResult={setResult}
              setImagePreview={setImagePreview}
              setImageFile={setImageFile}
              setTextInput={setTextInput}
              t={t}
            />
          )}
        </main>

        {engineStarted && <Footer t={t} />}
        </div>
      </div>
    </div>
  );
}

export default App;
