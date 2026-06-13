import React from 'react';
import '../../styles/animations.css';

export default function StatusRing({ isThinking, isSpeaking, isListening }) {
  // Determine animation speeds/states based on JARVIS activity
  const outerClass = isThinking ? 'animate-spin-cw' : isSpeaking ? 'animate-spin-cw' : 'animate-spin-cw';
  const innerClass = isThinking ? 'animate-spin-ccw' : isSpeaking ? 'animate-spin-ccw' : 'animate-spin-ccw';
  
  // Custom speeds via inline style to make it dynamic
  const outerSpeed = isThinking ? '3s' : isListening ? '6s' : isSpeaking ? '4s' : '15s';
  const innerSpeed = isThinking ? '5s' : isListening ? '8s' : isSpeaking ? '6s' : '25s';

  const coreGlow = isThinking 
    ? 'rgba(0, 255, 247, 0.95)' 
    : isListening 
    ? 'rgba(255, 165, 0, 0.9)' 
    : isSpeaking 
    ? 'rgba(0, 200, 255, 0.9)' 
    : 'rgba(0, 200, 255, 0.5)';

  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        position: 'relative'
      }}
    >
      <div 
        style={{ 
          width: '180px', 
          height: '180px', 
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        className={(isThinking || isSpeaking || isListening) ? 'animate-reactor-pulse' : ''}
      >
        {/* Outer Ring */}
        <svg 
          viewBox="0 0 100 100" 
          style={{ 
            position: 'absolute', 
            width: '100%', 
            height: '100%',
            animationDuration: outerSpeed
          }}
          className={outerClass}
        >
          <circle 
            cx="50" 
            cy="50" 
            r="45" 
            fill="none" 
            stroke="rgba(0, 200, 255, 0.15)" 
            strokeWidth="1" 
          />
          <circle 
            cx="50" 
            cy="50" 
            r="45" 
            fill="none" 
            stroke="var(--accent-blue)" 
            strokeWidth="2.5" 
            strokeDasharray="15 8 35 12" 
            style={{ filter: 'drop-shadow(0 0 4px var(--accent-blue))' }}
          />
        </svg>

        {/* Middle Ring */}
        <svg 
          viewBox="0 0 100 100" 
          style={{ 
            position: 'absolute', 
            width: '82%', 
            height: '82%',
            animationDuration: innerSpeed
          }}
          className={innerClass}
        >
          <circle 
            cx="50" 
            cy="50" 
            r="45" 
            fill="none" 
            stroke="rgba(0, 255, 247, 0.1)" 
            strokeWidth="0.5" 
          />
          <circle 
            cx="50" 
            cy="50" 
            r="45" 
            fill="none" 
            stroke="var(--accent-cyan)" 
            strokeWidth="1.5" 
            strokeDasharray="30 15 5 15" 
            style={{ filter: 'drop-shadow(0 0 6px var(--accent-cyan))' }}
          />
        </svg>

        {/* Inner Ring (Static or slow spin) */}
        <svg 
          viewBox="0 0 100 100" 
          style={{ 
            position: 'absolute', 
            width: '64%', 
            height: '64%',
            animationDuration: '60s'
          }}
          className="animate-spin-cw"
        >
          <circle 
            cx="50" 
            cy="50" 
            r="45" 
            fill="none" 
            stroke="rgba(0, 200, 255, 0.4)" 
            strokeWidth="1" 
            strokeDasharray="4 6" 
          />
        </svg>

        {/* Core Element */}
        <div 
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${coreGlow} 0%, rgba(5, 13, 26, 0.8) 70%)`,
            border: '2px solid rgba(0, 200, 255, 0.6)',
            boxShadow: `0 0 20px ${coreGlow}, inset 0 0 15px rgba(0, 200, 255, 0.4)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 5
          }}
        >
          {/* Stark Core Triangle Icon */}
          <div 
            style={{
              width: '0',
              height: '0',
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderBottom: '14px solid rgba(255, 255, 255, 0.85)',
              filter: 'drop-shadow(0 0 5px var(--accent-cyan))',
              transform: 'translateY(-2px)'
            }}
          />
        </div>
      </div>
      
      {/* Dynamic Status Text Label */}
      <div 
        style={{
          fontFamily: 'var(--font-hud)',
          fontSize: '0.8rem',
          marginTop: '15px',
          letterSpacing: '2px',
          textAlign: 'center',
          height: '20px',
          color: isThinking 
            ? 'var(--accent-cyan)' 
            : isListening 
            ? 'var(--accent-gold)' 
            : isSpeaking 
            ? 'var(--accent-blue)' 
            : 'var(--text-dim)'
        }}
        className={isThinking || isListening ? 'animate-blink' : ''}
      >
        {isThinking 
          ? 'THINKING...' 
          : isListening 
          ? 'LISTENING...' 
          : isSpeaking 
          ? 'SPEAKING...' 
          : 'STANDBY'}
      </div>
    </div>
  );
}
