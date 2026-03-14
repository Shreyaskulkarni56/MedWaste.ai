import { useState, useRef, useEffect } from 'react';
import './index.css';

// --- Premium Inline SVG Icons ---
const MoonIcon = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>;
const SunIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>;
const MicIcon = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" /></svg>;
const TextIcon = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
const CameraIcon = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>;
const UploadIcon = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>;
const ShieldIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
const SparkleIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></svg>;
const ArrowLeftIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>;

const translations = {
  en: {
    heroBadge: "AI Neural Sorting Engine",
    heroTitleLine1: "Flawless",
    heroTitleLine2: "Biomedical",
    heroTitleLine3: "Waste Intelligence",
    heroSubtitle: "Deploy cutting-edge artificial intelligence to instantly categorize, secure, and dispose of clinical hazards.",
    initiateBtn: "Initiate Scan Sequence",
    audioTitle: "Auditory Input",
    audioDesc: "Activate microphone to dictate scenarios.",
    systemStandby: "System standing by...",
    initVoice: "Initialize Voice",
    stopVoice: "Stop & Process Audio...",
    textTitle: "Text Terminal",
    textDesc: "Direct text input to the RAG knowledge mesh.",
    textPlaceholder: "Query database: 'Protocol for used sharps?'",
    execQuery: "Execute Query",
    visionTitle: "Vision Scanner",
    visionDesc: "Process visuals via YOLOv8 neural network.",
    dragDrop: "Select or Drag Target Intel",
    runDiag: "Run Diagnostics",
    intelReport: "Intelligence Report",
    precision: "Precision Lock",
    systemsOnline: "Systems Online",
    backBtn: "Scan Another Target"
  },
  hi: {
    heroBadge: "एआई न्यूरल सॉर्टिंग इंजन",
    heroTitleLine1: "त्रुटिहीन",
    heroTitleLine2: "बायोमेडिकल",
    heroTitleLine3: "अपशिष्ट बुद्धिमत्ता",
    heroSubtitle: "नैदानिक खतरों को तुरंत वर्गीकृत करने, सुरक्षित करने और निपटाने के लिए अत्याधुनिक कृत्रिम बुद्धिमत्ता (AI) तैनात करें।",
    initiateBtn: "स्कैन अनुक्रम प्रारंभ करें",
    audioTitle: "श्रवण इनपुट",
    audioDesc: "परिदृश्यों को निर्देशित करने के लिए माइक्रोफ़ोन सक्रिय करें।",
    systemStandby: "सिस्टम स्टैंडबाय पर है...",
    initVoice: "वॉयस प्रारंभ करें",
    stopVoice: "रोकें और ऑडियो प्रोसेस करें...",
    textTitle: "टेक्स्ट टर्मिनल",
    textDesc: "RAG नॉलेज मेश में सीधा टेक्स्ट इनपुट करें।",
    textPlaceholder: "डेटाबेस से पूछें: 'इस्तेमाल किए गए शार्प्स के लिए प्रोटोकॉल?'",
    execQuery: "क्वेरी निष्पादित करें",
    visionTitle: "विज़न स्कैनर",
    visionDesc: "YOLOv8 न्यूरल नेटवर्क के माध्यम से विज़ुअल प्रोसेस करें।",
    dragDrop: "लक्ष्य इंटेलिजेंस चुनें या खींचें",
    runDiag: "डायग्नोस्टिक्स चलाएं",
    intelReport: "इंटेलिजेंस रिपोर्ट",
    precision: "सटीकता",
    systemsOnline: "सिस्टम ऑनलाइन",
    backBtn: "अन्य लक्ष्य स्कैन करें"
  },
  kn: {
    heroBadge: "ಎಐ ನ್ಯೂರಲ್ ವಿಂಗಡಣೆ ಎಂಜಿನ್",
    heroTitleLine1: "ದೋಷರಹಿತ",
    heroTitleLine2: "ಬಯೋಮೆಡಿಕಲ್",
    heroTitleLine3: "ತ್ಯಾಜ್ಯ ಬುದ್ಧಿಮತ್ತೆ",
    heroSubtitle: "ವೈದ್ಯಕೀಯ ಅಪಾಯಗಳನ್ನು ತಕ್ಷಣವೇ ವರ್ಗೀಕರಿಸಲು, ಸುರಕ್ಷಿತಗೊಳಿಸಲು ಮತ್ತು ವಿಲೇವಾರಿ ಮಾಡಲು ಸುಧಾರಿತ ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆಯನ್ನು (AI) ಬಳಸಿ.",
    initiateBtn: "ಸ್ಕ್ಯಾನ್ ಅನುಕ್ರಮವನ್ನು ಪ್ರಾರಂಭಿಸಿ",
    audioTitle: "ಆಡಿಯೋ ಇನ್‌ಪುಟ್",
    audioDesc: "ಸನ್ನಿವೇಶಗಳನ್ನು ವಿವರಿಸಲು ಮೈಕ್ರೊಫೋನ್ ಸಕ್ರಿಯಗೊಳಿಸಿ.",
    systemStandby: "ಸಿಸ್ಟಮ್ ಸಿದ್ಧವಾಗಿದೆ...",
    initVoice: "ಧ್ವನಿ ಪ್ರಾರಂಭಿಸಿ",
    stopVoice: "ನಿಲ್ಲಿಸಿ ಮತ್ತು ಆಡಿಯೋ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಿ...",
    textTitle: "ಪಠ್ಯ ಟರ್ಮಿನಲ್",
    textDesc: "RAG ಜ್ಞಾನ ಜಾಲಕ್ಕೆ ನೇರ ಪಠ್ಯ ಇನ್‌ಪುಟ್ ಮಾಡಿ.",
    textPlaceholder: "ಡೇಟಾಬೇಸ್ ಕೇಳಿ: 'ಬಳಸಿದ ಚೂಪಾದ ವಸ್ತುಗಳ ಪ್ರೋಟೋಕಾಲ್?'",
    execQuery: "ಪ್ರಶ್ನೆ ಕಾರ್ಯಗತಗೊಳಿಸಿ",
    visionTitle: "ವಿಷನ್ ಸ್ಕ್ಯಾನರ್",
    visionDesc: "YOLOv8 ನ್ಯೂರಲ್ ನೆಟ್‌ವರ್ಕ್ ಮೂಲಕ ಚಿತ್ರಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಿ.",
    dragDrop: "ಗುರಿ ಮಾಹಿತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಎಳೆಯಿರಿ",
    runDiag: "ರೋಗನಿರ್ಣಯವನ್ನು ಚಲಾಯಿಸಿ",
    intelReport: "ಗುಪ್ತಚರ ವರದಿ",
    precision: "ನಿಖರತೆ",
    systemsOnline: "ಸಿಸ್ಟಮ್ ಆನ್‌ಲೈನ್",
    backBtn: "ಮತ್ತೊಂದು ಗುರಿಯನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ"
  }
};

function App() {
  const [textInput, setTextInput] = useState('');
  const [speechOutput, setSpeechOutput] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [loadingText, setLoadingText] = useState('Consulting core intelligence...');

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
      lowerDesc.includes('glove') || lowerDesc.includes('लाल') ||
      lowerDesc.includes('ಕೆಂಪು') || lowerDesc.includes('blood') ||
      lowerDesc.includes('plastic');

    // YELLOW BIN keywords
    const isYellow = lowerDesc.includes('yellow bag') || lowerDesc.includes('bandage') ||
      lowerDesc.includes('yellow') || lowerDesc.includes('cotton') ||
      lowerDesc.includes('पीला') || lowerDesc.includes('ಹಳದಿ') ||
      lowerDesc.includes('placenta') || lowerDesc.includes('tissue');

    // BLUE BIN keywords
    const isBlue = lowerDesc.includes('blue') || lowerDesc.includes('glass') ||
      lowerDesc.includes('vial') || lowerDesc.includes('ampoule') ||
      lowerDesc.includes('नीला') || lowerDesc.includes('ನೀಲಿ');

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
    <div ref={containerRef} className="app-wrapper">

      {/* Cinematic Ambient Background */}
      <div className="ambient-bg">
        <div className="aurora aurora-1"></div>
        <div className="aurora aurora-2"></div>
        <div className="aurora aurora-3"></div>
        <div className="grain-overlay"></div>
      </div>

      <nav className="navbar fade-in-up">
        <div className="nav-brand">
          <div className="brand-icon"><ShieldIcon /></div>
          <span className="brand-text">MedWaste Guardian</span>
        </div>
        <div className="nav-actions">
          <select
            className="language-selector sleek-input"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ width: 'auto', minHeight: 'auto', padding: '0.4rem 1rem', marginBottom: '0', borderRadius: '999px', fontSize: '0.85rem' }}
          >
            <option value="en">EN</option>
            <option value="hi">HI</option>
            <option value="kn">KN</option>
          </select>
          <div className="status-indicator">
            <span className="pulse-dot"></span>
            <span className="status-text hidden-mobile">{t.systemsOnline}</span>
          </div>
          <button onClick={toggleTheme} className="theme-btn" aria-label="Toggle Theme">
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </nav>

      <main className="main-content">
        {!result.visible && (
          <>
            <header className="hero-section fade-in-up delay-1">
              <div className="hero-badge">
            <SparkleIcon />
            <span>{t.heroBadge}</span>
          </div>
          <h1 className="hero-title">
            {t.heroTitleLine1} <span className="text-gradient">{t.heroTitleLine2}</span><br />
            {t.heroTitleLine3}
          </h1>
          <p className="hero-subtitle">
            {t.heroSubtitle}
          </p>
          <a href="#workbench" className="btn-primary hero-btn">
            {t.initiateBtn}
          </a>
        </header>

        {/* Dynamic Workbench Grid */}
        <div id="workbench" className="workbench-grid">

          {/* Voice Interface */}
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

          {/* Manual Query */}
          <div className="glow-card feature-card fade-in-up delay-2">
            <div className="card-content">
              <div className="card-header">
                <div className="icon-box"><TextIcon /></div>
                <h2>{t.textTitle}</h2>
              </div>
              <p className="card-desc">{t.textDesc}</p>

              <textarea
                className="sleek-input"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder={t.textPlaceholder}
                disabled={isLoading}
              />

              <button
                className="btn-glass full-width"
                onClick={() => sendQuery()}
                disabled={isLoading || !textInput.trim()}
              >
                {t.execQuery}
              </button>
            </div>
          </div>

          {/* Visual Scanner */}
          <div className="glow-card feature-card fade-in-up delay-3">
            <div className="card-content">
              <div className="card-header">
                <div className="icon-box"><CameraIcon /></div>
                <h2>{t.visionTitle}</h2>
              </div>
              <p className="card-desc">{t.visionDesc}</p>

              <div className="upload-dropzone glow-card" onClick={() => fileInputRef.current.click()}>
                {!imagePreview ? (
                  <div className="dropzone-content">
                    <UploadIcon />
                    <span>{t.dragDrop}</span>
                  </div>
                ) : (
                  <img src={imagePreview} alt="Scanned Target" className="preview-image" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  ref={fileInputRef}
                  onChange={handleImageChange}
                />
              </div>

              <button
                className="btn-glass full-width"
                onClick={uploadImage}
                disabled={isLoading || !imageFile}
              >
                {t.runDiag}
              </button>
            </div>
          </div>
        </div>

        {/* Futuristic Loading State */}
        {isLoading && (
          <div className="holographic-loader">
            <div className="orb-ring">
              <div className="orb-core"></div>
            </div>
            <div className="scanline"></div>
            <p className="loader-status">{loadingText}</p>
          </div>
        )}
          </>
        )}

        {/* Intelligent Output Dashboard */}
        {!isLoading && result.visible && (
          <div className="results-page fade-in-up" style={{ padding: '8rem 0 4rem' }}>
            <button 
              className="btn-glass" 
              onClick={() => {
                setResult(prev => ({ ...prev, visible: false }));
                setImagePreview(null);
                setImageFile(null);
                setTextInput('');
              }}
              style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', width: 'fit-content' }}
            >
              <ArrowLeftIcon />
              {t.backBtn}
            </button>
            <div className="results-container">
              <div className="glow-card results-card">
              <div className="results-header">
                <div className="results-title-group">
                  <SparkleIcon />
                  <h2>{t.intelReport}</h2>
                </div>
                {result.confidence && (
                  <div className="confidence-meter">
                    <span>{t.precision}:</span>
                    <strong className="text-gradient">{(result.confidence * 100).toFixed(1)}%</strong>
                  </div>
                )}
              </div>

              <div className="results-body">
                <div className="disposal-target" style={{ '--target-color': result.binColor }}>
                  <div className="target-orb"></div>
                  <div className="target-label">{result.binLabel}</div>
                </div>

                <div className="guidance-terminal">
                  <div className="terminal-header">
                    <span className="dot bg-red"></span>
                    <span className="dot bg-yellow"></span>
                    <span className="dot bg-green"></span>
                    <span className="terminal-title">RAG.OUTPUT.LOG</span>
                  </div>
                  <div className="terminal-content">
                    <h3>{result.title}</h3>
                    <p>{result.desc}</p>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer fade-in-up delay-3">
        <div className="footer-content">
          <p>MedWaste Guardian v2.0 // Neural Engine Iteration</p>
          <p className="footer-sub">Encrypted • Secure • AI-Powered</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
