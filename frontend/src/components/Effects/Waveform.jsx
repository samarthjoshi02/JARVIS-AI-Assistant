import React, { useEffect, useRef } from 'react';

export default function Waveform({ isListening, isSpeaking }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let width = (canvas.width = canvas.parentElement.clientWidth || 300);
    let height = (canvas.height = canvas.parentElement.clientHeight || 150);
    let phase = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const centerY = height / 2;
      
      // Determine active states
      const isActive = isListening || isSpeaking;
      const ampMultiplier = isListening ? 1.5 : isSpeaking ? 1.0 : 0.15;
      const speed = isListening ? 0.15 : isSpeaking ? 0.08 : 0.01;

      // Draw baseline / grid reference lines
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.strokeStyle = 'rgba(0, 200, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // We will draw 3 offset sine waves for a modern, sci-fi Siri/Jarvis look
      const wavesCount = isActive ? 3 : 1;
      const colors = [
        'rgba(0, 200, 255, 0.75)',  // Cyan
        'rgba(0, 255, 247, 0.4)',   // Bright blue
        'rgba(255, 165, 0, 0.3)'    // Stark gold (accent)
      ];

      for (let w = 0; w < wavesCount; w++) {
        ctx.beginPath();
        const waveOffset = w * Math.PI / 4;
        const amplitude = (20 - w * 5) * ampMultiplier;
        const frequency = 0.015 - w * 0.003;

        for (let x = 0; x < width; x++) {
          // Flatten wave edges (envelope function)
          const envelope = Math.sin((x / width) * Math.PI);
          const y = centerY + Math.sin(x * frequency + phase + waveOffset) * amplitude * envelope;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = colors[w % colors.length];
        ctx.lineWidth = w === 0 ? 2 : 1;
        ctx.stroke();
      }

      phase += speed;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth || 300;
        height = canvas.height = canvas.parentElement.clientHeight || 150;
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isListening, isSpeaking]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
      {isListening && (
        <span 
          style={{
            position: 'absolute',
            top: '10px',
            right: '15px',
            fontFamily: 'var(--font-hud)',
            fontSize: '0.75rem',
            color: 'var(--accent-cyan)',
            letterSpacing: '1px'
          }}
          className="animate-blink"
        >
          LISTENING...
        </span>
      )}
    </div>
  );
}
