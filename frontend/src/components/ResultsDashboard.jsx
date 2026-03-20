import { ArrowLeftIcon, SparkleIcon } from './Icons';

export default function ResultsDashboard({ result, setResult, setImagePreview, setImageFile, setTextInput, t }) {
  return (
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
  );
}
