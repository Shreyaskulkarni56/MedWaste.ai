import { UploadIcon } from './Icons';

export default function VisionView({ 
  imagePreview, 
  fileInputRef, 
  handleImageChange, 
  uploadImage, 
  isLoading 
}) {
  return (
    <div className="stt-view-page fade-in-up">
      <div className="stt-header">
        <div>
          <h2 className="chat-title">Vision</h2>
          <p className="chat-subtitle">Analyze images and digitize documents with AI</p>
        </div>
      </div>

      <div className="stt-center-stage">
        
        <div className="vision-toggles">
           <div className="vision-toggle-main">
             <button className="vision-toggle-btn active">Turbo</button>
             <button className="vision-toggle-btn">Pro</button>
           </div>
        </div>

        <h1 className="chat-greeting" style={{ marginBottom: '1rem', fontSize: '2rem' }}>Analyze images and digitize documents</h1>
        <p className="stt-descriptor">Upload an image of biomedical waste to process risk classification</p>
        
        <div className="stt-action-buttons" style={{ flexDirection: 'column', alignItems: 'center' }}>
          
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef}
            onChange={handleImageChange}
            style={{ display: 'none' }}
          />

          {!imagePreview ? (
            <button 
               className="stt-btn stt-btn-dark"
               onClick={() => fileInputRef.current.click()}
               disabled={isLoading}
            >
               <UploadIcon /> Upload File
            </button>
          ) : (
            <div className="vision-preview-container" style={{ textAlign: 'center' }}>
               <img 
                 src={imagePreview} 
                 alt="Waste Preview" 
                 style={{ width: '240px', height: '240px', objectFit: 'cover', borderRadius: '16px', marginBottom: '1.5rem', border: '2px solid var(--primary)' }} 
               />
               <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                 <button 
                   className="stt-btn stt-btn-light" 
                   onClick={() => fileInputRef.current.click()}
                   disabled={isLoading}
                 >
                   Change Target
                 </button>
                 <button 
                   className="stt-btn stt-btn-dark" 
                   onClick={uploadImage}
                   disabled={isLoading}
                 >
                   {isLoading ? 'Scanning Object...' : 'Analyze Image'}
                 </button>
               </div>
            </div>
          )}
        </div>

        {!imagePreview && (
          <>
            <div className="stt-divider">
               <span>or try an example</span>
            </div>

            <div className="stt-examples-container">
               <div className="stt-example-card">
                  <div className="stt-example-icon blue-gradient"></div>
                  <div className="stt-example-text">
                     <h4>Extract Table</h4>
                     <p>Airport arrivals board in Kannada</p>
                  </div>
               </div>

               <div className="stt-example-card">
                  <div className="stt-example-icon pink-gradient"></div>
                  <div className="stt-example-text">
                     <h4>Image Caption</h4>
                     <p>Railway station scene in Hindi</p>
                  </div>
               </div>

               <div className="stt-example-card">
                  <div className="stt-example-icon green-gradient"></div>
                  <div className="stt-example-text">
                     <h4>Read Text</h4>
                     <p>Gujarati notice board</p>
                  </div>
               </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
