import React, { useEffect, useState } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Terminal, ShieldAlert } from 'lucide-react';
import StatusRing from '../HUD/StatusRing';
import Waveform from '../Effects/Waveform';
import '../../styles/hud.css';
import '../../styles/animations.css';

export default function VoiceMode({ 
  isListening, 
  isSpeaking, 
  supported, 
  startListening, 
  stopListening, 
  cancelSpeech, 
  chatHistory,
  sendChatMessage 
}) {
  const [transcriptLog, setTranscriptLog] = useState([]);

  // Sync transcription history logs
  useEffect(() => {
    // Gather last few voice transactions
    const voiceMsgs = chatHistory.filter(msg => 
      msg.role === 'user' || (msg.role === 'model' && !msg.content.includes('```'))
    );
    setTranscriptLog(voiceMsgs.slice(-4));
  }, [chatHistory]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }} className="animate-slide-left">
      <div className="hud-panel">
        <div className="hud-panel-tr"></div>
        <div className="hud-panel-bl"></div>
        <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.9rem', color: 'var(--accent-cyan)', marginBottom: '5px' }}>
          VOCAL_INTEGRATION_CHANNEL
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          Direct voice interface using Web Speech API synthesis and recognition modules
        </span>
      </div>

      <div className="hud-grid-2" style={{ flex: 1 }}>
        {/* Left Side: Circular Status & Waveforms */}
        <div 
          className="hud-panel"
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            padding: '30px 20px',
            gap: '20px',
            minHeight: '340px'
          }}
        >
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>

          {!supported ? (
            <div style={{ textAlign: 'center', color: 'var(--accent-red)', maxWidth: '280px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <ShieldAlert size={36} className="glow-text-red" />
              <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.85rem' }}>SPEECH_SYSTEM_ERROR</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                Your browser does not support the Web Speech API. Use Chrome, Edge, or Safari for voice operations.
              </p>
            </div>
          ) : (
            <>
              {/* Central Arc Reactor */}
              <StatusRing 
                isThinking={false} 
                isSpeaking={isSpeaking} 
                isListening={isListening} 
              />

              {/* Sine Waveform */}
              <div 
                style={{ 
                  width: '90%', 
                  height: '70px', 
                  border: '1px solid rgba(0,200,255,0.08)',
                  background: 'rgba(5, 13, 26, 0.3)',
                  borderRadius: '4px',
                  overflow: 'hidden'
                }}
              >
                <Waveform isListening={isListening} isSpeaking={isSpeaking} />
              </div>

              {/* Large Cyber Button Activator */}
              <div style={{ display: 'flex', gap: '15px' }}>
                <button
                  onClick={isListening ? stopListening : startListening}
                  className={`hud-btn ${isListening ? 'hud-btn-active glow-border' : ''}`}
                  style={{
                    padding: '12px 25px',
                    borderColor: isListening ? 'var(--accent-gold)' : 'var(--accent-blue)',
                    fontSize: '0.9rem'
                  }}
                >
                  {isListening ? (
                    <>
                      <MicOff size={16} color="var(--accent-gold)" />
                      <span style={{ color: 'var(--accent-gold)' }}>MUTE_MIC</span>
                    </>
                  ) : (
                    <>
                      <Mic size={16} />
                      <span>LISTEN_DIRECTIVE</span>
                    </>
                  )}
                </button>

                {isSpeaking && (
                  <button
                    onClick={cancelSpeech}
                    className="hud-btn hud-btn-danger"
                    style={{ padding: '12px 20px', fontSize: '0.9rem' }}
                  >
                    <VolumeX size={16} />
                    <span>SILENCE</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Right Side: Live Vocal Log Feed */}
        <div className="hud-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-cyan)', borderBottom: '1px solid rgba(0,200,255,0.15)', paddingBottom: '8px', marginBottom: '12px' }}>
            <Terminal size={14} />
            <span>VOCAL_TRANSCRIPT_FEED</span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px', paddingRight: '5px', maxHeight: '380px' }}>
            {transcriptLog.length === 0 ? (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', textAlign: 'center' }}>
                <span>Voice channel standby. Tap microphone to record instructions.</span>
              </div>
            ) : (
              transcriptLog.map((log, index) => {
                const isUser = log.role === 'user';
                return (
                  <div 
                    key={index} 
                    style={{ 
                      borderBottom: '1px solid rgba(0, 200, 255, 0.05)', 
                      paddingBottom: '10px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px'
                    }}
                  >
                    <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.65rem', color: isUser ? 'var(--accent-blue)' : 'var(--accent-cyan)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                      {isUser ? 'USER_INPUT' : 'JARVIS_REPLY'}
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#e0f4ff', fontFamily: 'var(--font-main)', lineHeight: '1.4' }}>
                      {log.content}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
