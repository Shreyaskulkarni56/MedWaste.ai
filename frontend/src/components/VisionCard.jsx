import { CameraIcon, UploadIcon } from './Icons';

export default function VisionCard({ imagePreview, fileInputRef, handleImageChange, uploadImage, isLoading, t }) {
  return (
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
          disabled={isLoading || !imagePreview}
        >
          {t.runDiag}
        </button>
      </div>
    </div>
  );
}
