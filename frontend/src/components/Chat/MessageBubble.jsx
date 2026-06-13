import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';
import '../../styles/hud.css';

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  
  // Custom markdown & code block parser
  const parseContent = (content) => {
    if (!content) return null;
    
    // Split by triple-backtick code blocks
    const parts = content.split(/(```[\s\S]*?```)/g);
    
    return parts.map((part, index) => {
      // Is code block?
      if (part.startsWith('```') && part.endsWith('```')) {
        const rawCode = part.slice(3, -3);
        const lines = rawCode.split('\n');
        // Extract language from first line if specified
        let language = 'code';
        let codeContent = rawCode;
        
        if (lines[0] && lines[0].trim() && !lines[0].includes(' ') && lines[0].length < 15) {
          language = lines[0].trim();
          codeContent = lines.slice(1).join('\n');
        }

        return <CodeBlock key={index} code={codeContent.trim()} language={language} />;
      }
      
      // Inline formatting (paragraphs, bold, inline code)
      return (
        <div key={index} style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6', margin: '8px 0' }}>
          {parseInlineElements(part)}
        </div>
      );
    });
  };

  // Helper to parse inline elements: bold (**), inline code (`)
  const parseInlineElements = (text) => {
    // Split by bold (**text**)
    const boldParts = text.split(/(\*\*[\s\S]*?\*\*)/g);
    
    return boldParts.map((bPart, bIdx) => {
      if (bPart.startsWith('**') && bPart.endsWith('**')) {
        return <strong key={bIdx} style={{ color: 'var(--accent-cyan)' }}>{bPart.slice(2, -2)}</strong>;
      }
      
      // Split by inline code (`code`)
      const codeParts = bPart.split(/(`[^`]+`)/g);
      return codeParts.map((cPart, cIdx) => {
        if (cPart.startsWith('`') && cPart.endsWith('`')) {
          return (
            <code 
              key={cIdx} 
              style={{ 
                fontFamily: 'var(--font-mono)', 
                background: 'rgba(0, 200, 255, 0.15)', 
                padding: '2px 6px', 
                borderRadius: '3px',
                color: 'var(--accent-cyan)',
                border: '1px solid rgba(0, 200, 255, 0.2)'
              }}
            >
              {cPart.slice(1, -1)}
            </code>
          );
        }
        return cPart;
      });
    });
  };

  return (
    <div 
      className="animate-slide-in"
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        margin: '15px 0',
        width: '100%'
      }}
    >
      <div 
        className="hud-panel"
        style={{
          maxWidth: '85%',
          background: isUser ? 'rgba(0, 200, 255, 0.05)' : 'var(--bg-panel)',
          borderColor: isUser ? 'rgba(0, 200, 255, 0.2)' : 'rgba(0, 200, 255, 0.1)',
          padding: '12px 18px',
          borderRadius: '4px',
          boxShadow: isUser ? '0 0 10px rgba(0, 200, 255, 0.05)' : 'var(--hud-glow-shadow)'
        }}
      >
        {/* HUD panel corner brackets for AI response, cleaner layout for User */}
        {!isUser && (
          <>
            <div className="hud-panel-tr"></div>
            <div className="hud-panel-bl"></div>
          </>
        )}
        
        {/* Role label */}
        <div 
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.7rem',
            color: isUser ? 'var(--accent-blue)' : 'var(--accent-cyan)',
            letterSpacing: '1.5px',
            marginBottom: '6px',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          {isUser ? 'USER' : 'J.A.R.V.I.S.'}
        </div>
        
        {/* Content */}
        <div style={{ color: 'var(--text-primary)', fontSize: '0.95rem' }}>
          {parseContent(message.content)}
        </div>
      </div>
    </div>
  );
}

// Inner CodeBlock Component with copy functionality
function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      style={{
        margin: '12px 0',
        border: '1px solid rgba(0, 200, 255, 0.2)',
        borderRadius: '4px',
        overflow: 'hidden',
        background: '#040b14'
      }}
    >
      {/* Header bar */}
      <div 
        style={{
          background: 'rgba(0, 200, 255, 0.08)',
          borderBottom: '1px solid rgba(0, 200, 255, 0.15)',
          padding: '6px 12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--text-dim)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Terminal size={12} color="var(--accent-blue)" />
          <span style={{ textTransform: 'uppercase' }}>{language}</span>
        </div>
        <button 
          onClick={copyToClipboard}
          style={{
            background: 'none',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            transition: 'color 0.2s'
          }}
          className="glow-text"
        >
          {copied ? <Check size={12} color="var(--accent-cyan)" /> : <Copy size={12} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Code Text */}
      <pre 
        style={{
          padding: '12px',
          overflowX: 'auto',
          fontSize: '0.85rem',
          fontFamily: 'var(--font-mono)',
          color: '#e0f4ff',
          margin: 0
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
