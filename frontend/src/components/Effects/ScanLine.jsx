import React from 'react';
import '../../styles/animations.css';

export default function ScanLine() {
  return (
    <div 
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '4px',
        background: 'linear-gradient(to bottom, rgba(0, 200, 255, 0) 0%, rgba(0, 200, 255, 0.15) 50%, rgba(0, 200, 255, 0) 100%)',
        boxShadow: '0 0 10px rgba(0, 200, 255, 0.4)',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
      className="animate-scan"
    />
  );
}
