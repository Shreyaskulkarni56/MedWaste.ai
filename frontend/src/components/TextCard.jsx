import { TextIcon } from './Icons';

export default function TextCard({ textInput, setTextInput, isLoading, t, sendQuery }) {
  return (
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
          onClick={() => sendQuery(textInput)}
          disabled={isLoading || !textInput.trim()}
        >
          {t.execQuery}
        </button>
      </div>
    </div>
  );
}
