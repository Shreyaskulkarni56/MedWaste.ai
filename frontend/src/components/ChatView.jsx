import { ArrowUpIcon, SettingsIcon, PlusIcon, ExternalLinkIcon, MenuIcon, TranslateIcon, MailIcon, LayersIcon } from './Icons'; 

export default function ChatView({ textInput, setTextInput, isLoading, sendQuery }) {
  return (
    <div className="chat-view-page fade-in-up">
      <div className="chat-header">
        <div>
          <h2 className="chat-title">Chat Completions</h2>
          <p className="chat-subtitle">Experiment with models, tune parameters, and test prompts</p>
        </div>
        <div className="chat-header-actions">
          <button className="chat-action-btn"><ExternalLinkIcon /> Try Indus</button>
          <button className="chat-action-btn primary"><PlusIcon /> New Chat</button>
          <button className="chat-action-icon"><SettingsIcon /></button>
        </div>
      </div>

      <div className="chat-center-stage">
        <h1 className="chat-greeting">How can I help you today?</h1>
        
        <div className="chat-input-container">
          <textarea
            className="chat-input-area"
            placeholder="What's on your mind?"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendQuery(textInput);
              }
            }}
          />
          <button 
            className={`chat-submit-btn ${textInput.trim() ? 'active' : ''}`}
            onClick={() => sendQuery(textInput)}
            disabled={isLoading || !textInput.trim()}
          >
            <ArrowUpIcon />
          </button>
        </div>

        <div className="chat-suggestions">
          <button className="chat-chip" onClick={() => setTextInput("Summarize global waste protocols")}><MenuIcon /> Summarize a topic</button>
          <button className="chat-chip" onClick={() => setTextInput("Translate to Hindi")}><TranslateIcon /> Translate text</button>
          <button className="chat-chip" onClick={() => setTextInput("Draft an email detailing the new disposal rules")}><MailIcon /> Draft an email</button>
          <button className="chat-chip" onClick={() => setTextInput("Explain biomedical hazard bins")}><LayersIcon /> Explain a concept</button>
        </div>
      </div>
    </div>
  );
}
