import React, { useState } from 'react';
import { FileText, Upload, CheckCircle2, Play, AlertCircle, RefreshCw } from 'lucide-react';
import '../../styles/hud.css';
import '../../styles/animations.css';

export default function DocumentAnalyzer({ updateStats }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [prompt, setPrompt] = useState('Summarize the key points of this document in bullet points.');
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
    const filename = file.name.toLowerCase();
    if (!filename.endsWith('.pdf') && !filename.endsWith('.txt')) {
      setError('Invalid file format. Please upload a PDF or TXT file.');
      return;
    }
    setError('');
    setSelectedFile(file);
    setResult('');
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
      const response = await fetch('http://localhost:8000/api/document', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Document extraction failed.');
      }

      const data = await response.json();
      setResult(data.analysis);
      updateStats('docsProcessed');
    } catch (e) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setResult('');
    setError('');
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-slide-left">
      <div className="hud-panel">
        <div className="hud-panel-tr"></div>
        <div className="hud-panel-bl"></div>
        <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.9rem', color: 'var(--accent-cyan)', marginBottom: '5px' }}>
          DOCUMENT_STRUCTURE_PARSER
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          Extract text and perform Q&A queries on PDF or TXT records using Gemini models
        </span>
      </div>

      <div className="hud-grid-2">
        {/* Left Side: Drag and Drop & Query config */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {/* File drag zone */}
          {!selectedFile ? (
            <div 
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              style={{
                height: '220px',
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
              onClick={() => document.getElementById('doc-upload-input').click()}
            >
              <Upload size={32} color="var(--accent-blue)" />
              <div style={{ fontSize: '0.9rem', letterSpacing: '1px', fontFamily: 'var(--font-hud)' }}>
                DRAG_&_DROP RECORD OR CLICK TO BROWSE
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                PDF or TXT documents supported
              </span>
              <input 
                id="doc-upload-input"
                type="file"
                accept=".pdf,.txt"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
          ) : (
            <div 
              className="hud-panel glow-border" 
              style={{ 
                height: '220px', 
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                gap: '15px',
                background: 'rgba(0, 200, 255, 0.03)'
              }}
            >
              <div className="hud-panel-tr"></div>
              <div className="hud-panel-bl"></div>
              
              <CheckCircle2 size={38} color="var(--accent-cyan)" />
              
              <div style={{ textAlign: 'center', maxWidth: '80%' }}>
                <div style={{ fontWeight: '600', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', fontSize: '1rem', color: 'var(--accent-cyan)' }}>
                  {selectedFile.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '4px' }}>
                  Size: {formatSize(selectedFile.size)} | Format: {selectedFile.name.split('.').pop().toUpperCase()}
                </div>
              </div>

              <button
                onClick={clearFile}
                className="hud-btn hud-btn-danger"
                style={{ position: 'absolute', top: '10px', right: '10px', padding: '4px 10px', fontSize: '0.7rem' }}
              >
                UNLOAD_FILE
              </button>
            </div>
          )}

          {/* Analysis prompt box */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
              PARSING_QUERY_DIRECTIVE
            </label>
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={!selectedFile || isLoading}
              className="hud-input"
              placeholder="What instructions should J.A.R.V.I.S. execute?"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!selectedFile || isLoading}
            className="hud-btn"
            style={{ width: '100%' }}
          >
            {isLoading ? (
              <>
                <RefreshCw size={14} className="animate-spin-cw" />
                <span>EXTRACTING_TEXT...</span>
              </>
            ) : (
              <>
                <Play size={14} />
                <span>PARSE_DOCUMENT</span>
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
            minHeight: '320px', 
            maxHeight: '400px', 
            display: 'flex', 
            flexDirection: 'column' 
          }}
        >
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>
          <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-cyan)', borderBottom: '1px solid rgba(0, 200, 255, 0.15)', paddingBottom: '8px', marginBottom: '12px' }}>
            DOCUMENT_TELEM_SYNOPSIS
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto', fontSize: '0.9rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
            {isLoading ? (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)' }} className="animate-blink">
                <FileText size={24} style={{ marginRight: '10px' }} />
                <span>PARSING LOGICAL STRUCTURES...</span>
              </div>
            ) : result ? (
              result
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', textAlign: 'center' }}>
                <span>Record channels standby. Extract file content to populate metrics dashboard.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
