import React, { useState, useEffect, useRef } from 'react';
import { Send, Trash2, Mic, MicOff, CornerDownLeft } from 'lucide-react';
import MessageBubble from './MessageBubble';
import '../../styles/hud.css';
import '../../styles/animations.css';

export default function ChatWindow({ 
  chatHistory, 
  sendChatMessage, 
  clearChat, 
  isThinking, 
  isOnline,
  startListening,
  isListening,
  voiceSupported
}) {
  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of conversation
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isThinking]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;

    // Call submit function
    sendChatMessage(inputVal);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div 
      className="hud-panel animate-slide-left"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: '400px',
        padding: '15px'
      }}
    >
      <div className="hud-panel-tr"></div>
      <div className="hud-panel-bl"></div>

      {/* Header Area */}
      <div 
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(0, 200, 255, 0.15)',
          paddingBottom: '10px',
          marginBottom: '15px'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.9rem', color: 'var(--accent-cyan)' }}>
            J.A.R.V.I.S. MAIN_COGNITIVE_NODE
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '2px' }}>
            Direct neural chat link with Gemini brain
          </span>
        </div>
        
        <button 
          onClick={clearChat}
          className="hud-btn hud-btn-danger"
          style={{ padding: '6px 12px', fontSize: '0.75rem' }}
          title="Clear Chat Logs"
        >
          <Trash2 size={13} />
          <span>WIPE_LOGS</span>
        </button>
      </div>

      {/* Messages Feed Area */}
      <div 
        style={{
          flex: 1,
          overflowY: 'auto',
          paddingRight: '8px',
          marginBottom: '15px',
          borderBottom: '1px solid rgba(0, 200, 255, 0.05)'
        }}
      >
        {chatHistory.length === 0 ? (
          <div 
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-dim)',
              textAlign: 'center',
              padding: '20px'
            }}
          >
            <div 
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '1rem',
                color: 'var(--accent-blue)',
                marginBottom: '8px',
                letterSpacing: '1.5px'
              }}
            >
              INITIALIZE ASSISTANT INTEGRATION
            </div>
            <p style={{ fontSize: '0.85rem', maxWidth: '350px' }}>
              Welcome back, Agent. Core systems are standing by. Enter a query or invoke voice interface to begin analysis.
            </p>
          </div>
        ) : (
          chatHistory.map((msg, idx) => (
            <MessageBubble key={idx} message={msg} />
          ))
        )}

        {/* Thinking Indicator */}
        {isThinking && (
          <div 
            className="animate-slide-in"
            style={{ display: 'flex', margin: '15px 0' }}
          >
            <div 
              className="hud-panel animate-pulse-glow"
              style={{
                background: 'var(--bg-panel)',
                padding: '10px 20px',
                borderRadius: '4px',
                fontFamily: 'var(--font-hud)',
                fontSize: '0.75rem',
                color: 'var(--accent-cyan)',
                letterSpacing: '1.5px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <div className="hud-panel-tr"></div>
              <div className="hud-panel-bl"></div>
              <span>J.A.R.V.I.S. IS PROCESS_THINKING</span>
              <span className="animate-blink">...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar Area */}
      <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <textarea
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isOnline 
                ? "Enter query or command (e.g. '/code write a python script')..." 
                : "System is offline. Reconnecting to backend..."
            }
            disabled={!isOnline}
            className="hud-textarea"
            style={{
              flex: 1,
              resize: 'none',
              height: '52px',
              lineHeight: '1.4',
              paddingRight: '50px'
            }}
          />

          {/* Voice Activator */}
          {voiceSupported && (
            <button
              type="button"
              onClick={startListening}
              className={`hud-btn ${isListening ? 'hud-btn-active glow-border' : ''}`}
              style={{ padding: '0 15px', borderColor: isListening ? 'var(--accent-gold)' : 'var(--accent-blue)' }}
              title="Speak voice query"
            >
              {isListening ? (
                <MicOff size={18} color="var(--accent-gold)" />
              ) : (
                <Mic size={18} />
              )}
            </button>
          )}

          {/* Send Button */}
          <button
            type="submit"
            disabled={!isOnline || !inputVal.trim()}
            className="hud-btn"
            style={{ padding: '0 20px' }}
          >
            <Send size={16} />
          </button>
        </div>
        
        {/* Helper enter tips */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            fontSize: '0.7rem', 
            color: 'var(--text-dim)', 
            marginTop: '6px',
            padding: '0 2px'
          }}
        >
          <div>
            <span>Press </span>
            <span style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }}>Enter</span>
            <span> to send, </span>
            <span style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)' }}>Shift+Enter</span>
            <span> for new line</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <CornerDownLeft size={10} />
            <span>COMMANDS_ONLINE</span>
          </div>
        </div>
      </form>
    </div>
  );
}
