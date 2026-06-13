import React, { useState } from 'react';
import { Play, Code2, AlertTriangle, Cpu, Terminal, Copy, Check } from 'lucide-react';
import '../../styles/hud.css';
import '../../styles/animations.css';

export default function CodeHelper() {
  const [code, setCode] = useState('// Enter or paste code here...\n\nfunction calculateMatrix(x, y) {\n  return x * y;\n}');
  const [language, setLanguage] = useState('javascript');
  const [directive, setDirective] = useState('Optimize this code for execution speed and add comments.');
  const [mode, setMode] = useState('optimize'); // optimize, debug, explain, write
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const modeOptions = [
    { id: 'optimize', label: 'OPTIMIZE', desc: 'Optimize load & speed' },
    { id: 'debug', label: 'DEBUG', desc: 'Identify & fix anomalies' },
    { id: 'explain', label: 'EXPLAIN', desc: 'Detail code mechanics' },
    { id: 'write', label: 'WRITE', desc: 'Generate fresh functions' }
  ];

  const handleAction = async () => {
    setIsLoading(true);
    setResult('');

    // Construct custom systemic code prompt
    let fullPrompt = '';
    if (mode === 'optimize') {
      fullPrompt = `Please optimize the following ${language} code for execution speed and clean structure. Return the optimized code inside a markdown code block, and list the key optimizations you made:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nSpecific requirement: ${directive}`;
    } else if (mode === 'debug') {
      fullPrompt = `Please find and fix any bugs or issues in this ${language} code. Show the corrected code inside a markdown code block, explain what the errors were, and how you fixed them:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\nError description or context: ${directive}`;
    } else if (mode === 'explain') {
      fullPrompt = `Please explain how the following ${language} code works in detail, breaking down key logic and structures:\n\n\`\`\`${language}\n${code}\n\`\`\``;
    } else { // write
      fullPrompt = `Please write a ${language} script or function based on the following instructions. Return the complete code inside a markdown code block, followed by usage explanations:\n\nInstructions: ${directive}\n\nExisting codebase context (if any):\n${code}`;
    }

    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: fullPrompt,
          history: [] // Code helper is self-contained single-turn requests
        })
      });

      if (!response.ok) {
        throw new Error('API failure during compilation.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let accumulatedText = '';

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          const chunk = decoder.decode(value, { stream: !done });
          accumulatedText += chunk;
          setResult(accumulatedText);
        }
      }
    } catch (e) {
      setResult(`[Error compiling response: ${e.message}]`);
    } finally {
      setIsLoading(false);
    }
  };

  const copyResult = () => {
    if (!result) return;
    // Extract code block content if present
    const match = result.match(/```[a-zA-Z]*\n([\s\S]*?)```/);
    const textToCopy = match ? match[1] : result;
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-slide-left">
      <div className="hud-panel">
        <div className="hud-panel-tr"></div>
        <div className="hud-panel-bl"></div>
        <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.9rem', color: 'var(--accent-cyan)', marginBottom: '5px' }}>
          COGNITIVE_DEVELOPMENT_NODE
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          Assists with script generation, syntax debugging, logic explanation, and performance optimization
        </span>
      </div>

      {/* Mode Selectors */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
        {modeOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setMode(opt.id)}
            className={`hud-btn ${mode === opt.id ? 'hud-btn-active' : ''}`}
            style={{ flexDirection: 'column', padding: '10px', height: '65px', gap: '4px' }}
          >
            <span style={{ fontSize: '0.85rem' }}>{opt.label}</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', textTransform: 'none', letterSpacing: '0px' }}>
              {opt.desc}
            </span>
          </button>
        ))}
      </div>

      <div className="hud-grid-2">
        {/* Left Side: Code Editor input */}
        <div className="hud-panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-blue)' }}>
              <Code2 size={14} />
              <span>SOURCE_CODE_EDITOR</span>
            </div>
            
            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="hud-input"
              style={{ padding: '3px 8px', fontSize: '0.75rem', background: '#050d1a', border: '1px solid rgba(0,200,255,0.3)', color: 'var(--accent-cyan)' }}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="html">HTML / CSS</option>
              <option value="cpp">C++</option>
              <option value="rust">Rust</option>
              <option value="typescript">TypeScript</option>
              <option value="sql">SQL Query</option>
            </select>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="hud-textarea"
            style={{
              flex: 1,
              minHeight: '220px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              color: '#aed9ff',
              background: '#020710'
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
              COMPILER_DIRECTIVE
            </label>
            <input 
              type="text" 
              value={directive}
              onChange={(e) => setDirective(e.target.value)}
              className="hud-input"
              placeholder="Provide directives for the AI assistant..."
            />
          </div>

          <button
            onClick={handleAction}
            disabled={isLoading || (mode !== 'explain' && !directive.trim())}
            className="hud-btn"
            style={{ width: '100%' }}
          >
            <Play size={14} />
            <span>EXECUTE_DIRECTIVE</span>
          </button>
        </div>

        {/* Right Side: Compiler Output */}
        <div className="hud-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(0, 200, 255, 0.15)', paddingBottom: '8px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>
              <Terminal size={14} />
              <span>COMPILER_OUTPUT_STREAM</span>
            </div>
            {result && (
              <button 
                onClick={copyResult}
                className="hud-btn"
                style={{ padding: '3px 8px', fontSize: '0.7rem' }}
              >
                {copied ? <Check size={12} color="var(--accent-cyan)" /> : <Copy size={12} />}
                <span>{copied ? 'COPIED' : 'COPY_CODE'}</span>
              </button>
            )}
          </div>

          <div 
            style={{ 
              flex: 1, 
              overflowY: 'auto', 
              fontFamily: 'var(--font-mono)', 
              fontSize: '0.85rem', 
              color: '#d0ebff', 
              whiteSpace: 'pre-wrap', 
              lineHeight: '1.5',
              paddingRight: '6px',
              minHeight: '280px',
              maxHeight: '380px'
            }}
          >
            {isLoading && !result ? (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', gap: '10px' }} className="animate-blink">
                <Cpu size={24} className="animate-spin-cw" />
                <span>COMPILING LOGIC MATRIX...</span>
              </div>
            ) : result ? (
              result
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', textAlign: 'center' }}>
                <span>Output channel standby. Execute a directive to populate terminal feed.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
