export default function Loader({ loadingText }) {
  return (
    <div className="holographic-loader">
      <div className="orb-ring">
        <div className="orb-core"></div>
      </div>
      <div className="scanline"></div>
      <p className="loader-status">{loadingText}</p>
    </div>
  );
}
