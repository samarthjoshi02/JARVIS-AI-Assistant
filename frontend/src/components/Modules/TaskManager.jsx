import React, { useState } from 'react';
import { ListTodo, CheckSquare, Square, Trash2, Plus, Sparkles, AlertOctagon, HelpCircle } from 'lucide-react';
import '../../styles/hud.css';
import '../../styles/animations.css';

export default function TaskManager({ tasks, addTask, toggleTask, removeTask }) {
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [naturalLanguage, setNaturalLanguage] = useState('');
  const [isParsing, setIsParsing] = useState(false);

  const handleManualAdd = (e) => {
    if (e) e.preventDefault();
    if (!taskText.trim()) return;

    addTask(taskText.trim(), priority);
    setTaskText('');
    setPriority('medium');
  };

  // AI Task Parsing request via Gemini
  const handleAIParse = async (e) => {
    if (e) e.preventDefault();
    if (!naturalLanguage.trim()) return;

    setIsParsing(true);
    
    const prompt = (
      `Analyze the following natural language task statement: "${naturalLanguage}".\n`
      `Extract the core task description (brief and clear) and determine the priority (must be one of: "high", "medium", or "low").\n`
      `Respond strictly in JSON format matching this schema: {"description": "clean task detail", "priority": "high"|"medium"|"low"}.\n`
      `Do not include markdown blocks, write ONLY the raw JSON string.`
    );

    try {
      const response = await fetch('http://localhost:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt, history: [] })
      });

      if (!response.ok) throw new Error('AI parser linkage failed.');
      
      const text = await response.text();
      // Clean up potential markdown formatting wrapping JSON
      const cleanJsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJsonStr);
      
      if (parsed.description) {
        addTask(parsed.description, parsed.priority || 'medium');
        setNaturalLanguage('');
      }
    } catch (e) {
      console.warn('AI Parsing failed, falling back to local heuristic parsing:', e);
      
      // Fallback regex parsing
      let localPriority = 'medium';
      if (/high|urgent|important|asap/i.test(naturalLanguage)) localPriority = 'high';
      else if (/low|trivial|later/i.test(naturalLanguage)) localPriority = 'low';
      
      let localDesc = naturalLanguage
        .replace(/add task|create task|task|high|medium|low|priority/ig, '')
        .replace(/\s+/g, ' ')
        .trim();
        
      if (localDesc) {
        addTask(localDesc, localPriority);
        setNaturalLanguage('');
      }
    } finally {
      setIsParsing(false);
    }
  };

  const getPriorityColor = (prio) => {
    if (prio === 'high') return 'var(--accent-red)';
    if (prio === 'medium') return 'var(--accent-gold)';
    return 'var(--accent-blue)';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-slide-left">
      <div className="hud-panel">
        <div className="hud-panel-tr"></div>
        <div className="hud-panel-bl"></div>
        <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.9rem', color: 'var(--accent-cyan)', marginBottom: '5px' }}>
          STRATEGIC_OBJECTIVE_SCHEDULER
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          Manage mission objectives using direct directives or J.A.R.V.I.S. natural language processing
        </span>
      </div>

      <div className="hud-grid-2">
        {/* Left Side: Adding Tasks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* AI Task Parser */}
          <div className="hud-panel">
            <div className="hud-panel-tr"></div>
            <div className="hud-panel-bl"></div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-cyan)', marginBottom: '12px' }}>
              <Sparkles size={14} className="animate-pulse-text" />
              <span>J.A.R.V.I.S. COGNITIVE OBJECTIVE PARSER</span>
            </div>

            <form onSubmit={handleAIParse} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input 
                type="text"
                value={naturalLanguage}
                onChange={(e) => setNaturalLanguage(e.target.value)}
                placeholder="e.g. 'Add high priority task: calibrate main sensor array by 6 PM'"
                className="hud-input"
                disabled={isParsing}
              />
              <button
                type="submit"
                className="hud-btn"
                disabled={isParsing || !naturalLanguage.trim()}
              >
                {isParsing ? 'COMPILING OBJECTIVE...' : 'PARSE TASK DIRECTIVE'}
              </button>
            </form>
          </div>

          {/* Manual Task Add */}
          <div className="hud-panel">
            <div className="hud-panel-tr"></div>
            <div className="hud-panel-bl"></div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-blue)', marginBottom: '12px' }}>
              <Plus size={14} />
              <span>MANUAL_DIRECTIVE_ENTRY</span>
            </div>

            <form onSubmit={handleManualAdd} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Task Description</label>
                <input 
                  type="text"
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  placeholder="Enter objective details..."
                  className="hud-input"
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Objective Priority</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {['low', 'medium', 'high'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`hud-btn ${priority === p ? 'hud-btn-active' : ''}`}
                      style={{ 
                        flex: 1, 
                        fontSize: '0.75rem',
                        borderColor: priority === p ? getPriorityColor(p) : 'rgba(0,200,255,0.2)',
                        color: priority === p ? getPriorityColor(p) : 'var(--text-primary)'
                      }}
                    >
                      {p.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="hud-btn"
                disabled={!taskText.trim()}
                style={{ marginTop: '5px' }}
              >
                REGISTER_DIRECTIVE
              </button>
            </form>
          </div>

        </div>

        {/* Right Side: Active Task Board */}
        <div className="hud-panel" style={{ display: 'flex', flexDirection: 'column', minHeight: '360px' }}>
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-cyan)', borderBottom: '1px solid rgba(0,200,255,0.15)', paddingBottom: '8px', marginBottom: '12px' }}>
            <ListTodo size={14} />
            <span>ACTIVE_OBJECTIVES_BOARD ({tasks.length})</span>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tasks.length === 0 ? (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)', textAlign: 'center' }}>
                <span>Objectives board clear. Log a directive to begin sequence.</span>
              </div>
            ) : (
              tasks.map((task) => (
                <div 
                  key={task.id} 
                  className="hud-panel"
                  style={{
                    padding: '12px 15px',
                    background: 'rgba(5, 13, 26, 0.5)',
                    border: '1px solid rgba(0,200,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <div className="hud-panel-bl"></div>
                  
                  {/* Task Text & Status */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, overflow: 'hidden' }}>
                    <button
                      onClick={() => toggleTask(task.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-cyan)' }}
                    >
                      {task.completed ? <CheckSquare size={18} /> : <Square size={18} />}
                    </button>
                    
                    <span 
                      style={{ 
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? 'var(--text-dim)' : 'var(--text-primary)',
                        fontSize: '0.9rem',
                        textOverflow: 'ellipsis',
                        overflow: 'hidden',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {task.text}
                    </span>
                  </div>

                  {/* Priority Tag & Delete */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span 
                      style={{ 
                        fontSize: '0.65rem', 
                        fontFamily: 'var(--font-hud)', 
                        padding: '2px 6px', 
                        border: `1px solid ${getPriorityColor(task.priority)}`,
                        color: getPriorityColor(task.priority),
                        borderRadius: '2px'
                      }}
                    >
                      {task.priority.toUpperCase()}
                    </span>

                    <button
                      onClick={() => removeTask(task.id)}
                      className="glow-text-red"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-red)' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
