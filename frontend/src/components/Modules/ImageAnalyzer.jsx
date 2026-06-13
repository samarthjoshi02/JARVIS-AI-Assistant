import React, { useState } from 'react';
import { Image, Upload, Play, AlertCircle, RefreshCw } from 'lucide-react';
import '../../styles/hud.css';
import '../../styles/animations.css';

export default function ImageAnalyzer({ updateStats }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [prompt, setPrompt] = useState('Describe this image in detail and identify key elements.');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG, JPG, WEBP).');
      return;
    }
    setError('');
    setSelectedFile(file);
    
    // Create base64 preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      processFile(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    setError('');
    setResult('');

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('prompt', prompt);

    try {
      const response = await fetch('http://localhost:8000/api/vision', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis request failed on J.A.R.V.I.S. core.');
      }

      const data = await response.json();
      setResult(data.analysis);
      updateStats('imagesAnalyzed');
    } catch (e) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  const clearImage = () => {
    setSelectedFile(null);
    setImagePreview(null);
    setResult('');
    setError('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-slide-left">
      <div className="hud-panel">
        <div className="hud-panel-tr"></div>
        <div className="hud-panel-bl"></div>
        <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.9rem', color: 'var(--accent-cyan)', marginBottom: '5px' }}>
          VISUAL_SPECTRUM_ANALYZER
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          Upload image feeds for J.A.R.V.I.S. multimodal analysis
        </span>
      </div>

      <div className="hud-grid-2">
        {/* Left Side: Upload & Prompts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {/* Upload Drop Zone */}
          {!imagePreview ? (
            <div 
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              style={{
                height: '240px',
                border: '1px dashed rgba(0, 200, 255, 0.3)',
                background: 'rgba(5, 13, 26, 0.4)',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                gap: '12px',
                transition: 'all 0.3s'
              }}
              onClick={() => document.getElementById('image-upload-input').click()}
            >
              <Upload size={32} color="var(--accent-blue)" />
              <div style={{ fontSize: '0.9rem', letterSpacing: '1px', fontFamily: 'var(--font-hud)' }}>
                DRAG_&_DROP FEED OR CLICK TO BROWSE
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                PNG, JPG, WEBP formats accepted
              </span>
              <input 
                id="image-upload-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
          ) : (
            <div 
              className="hud-panel" 
              style={{ 
                height: '240px', 
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                background: 'black'
              }}
            >
              <div className="hud-panel-tr"></div>
              <div className="hud-panel-bl"></div>
              <img 
                src={imagePreview} 
                alt="Upload preview" 
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
              />
              <button
                onClick={clearImage}
                className="hud-btn hud-btn-danger"
                style={{ position: 'absolute', top: '10px', right: '10px', padding: '4px 10px', fontSize: '0.7rem' }}
              >
                REMOVE_FEED
              </button>
            </div>
          )}

          {/* Analysis prompt box */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
              ANALYSIS_PROMPT_DIRECTIVE
            </label>
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={!imagePreview || isLoading}
              className="hud-input"
              placeholder="What should J.A.R.V.I.S. analyze in this feed?"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!imagePreview || isLoading}
            className="hud-btn"
            style={{ width: '100%' }}
          >
            {isLoading ? (
              <>
                <RefreshCw size={14} className="animate-spin-cw" />
                <span>PROCESSING_FEED...</span>
              </>
            ) : (
              <>
                <Play size={14} />
                <span>RUN_VISUAL_ANALYSIS</span>
              </>
            )}
          </button>

          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: 'rgba(255, 51, 51, 0.1)', border: '1px solid var(--accent-red)', borderRadius: '4px' }}>
              <AlertCircle size={16} className="glow-text-red" />
              <span className="glow-text-red" style={{ fontSize: '0.85rem' }}>{error}</span>
            </div>
          )}
        </div>

        {/* Right Side: Analysis Output */}
        <div 
          className="hud-panel"
          style={{ 
            minHeight: '340px', 
            maxHeight: '420px', 
            display: 'flex', 
            flexDirection: 'column' 
          }}
        >
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>
          <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-cyan)', borderBottom: '1px solid rgba(0, 200, 255, 0.15)', paddingBottom: '8px', marginBottom: '12px' }}>
            COGNITIVE_VISUAL_REPORT
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto', fontSize: '0.9rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
            {isLoading ? (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)' }} className="animate-blink">
                <Image size={24} style={{ marginRight: '10px' }} />
                <span>DECODING VISUAL STREAM...</span>
              </div>
            ) : result ? (
              result
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', textAlign: 'center' }}>
                <span>Feed standby. Provide visual input to populate telemetry data.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
