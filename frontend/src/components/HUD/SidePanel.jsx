import React from 'react';
import { 
  LayoutDashboard, 
  MessageSquareCode, 
  Mic, 
  Eye, 
  Code2, 
  FileSearch, 
  ListTodo,
  Terminal
} from 'lucide-react';
import '../../styles/hud.css';

export default function SidePanel({ activeModule, setActiveModule }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'chat', label: 'AI Brain', icon: MessageSquareCode },
    { id: 'voice', label: 'Voice Mode', icon: Mic },
    { id: 'vision', label: 'Image Analyzer', icon: Eye },
    { id: 'code', label: 'Code Assistant', icon: Code2 },
    { id: 'document', label: 'Doc Analyzer', icon: FileSearch },
    { id: 'tasks', label: 'Task Manager', icon: ListTodo }
  ];

  return (
    <aside className="hud-sidebar">
      {/* Navigation Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div 
          style={{ 
            fontFamily: 'var(--font-hud)', 
            fontSize: '0.75rem', 
            color: 'var(--text-dim)', 
            letterSpacing: '2px', 
            marginBottom: '10px',
            textTransform: 'uppercase'
          }}
        >
          System Modules
        </div>
        
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`hud-btn ${isActive ? 'hud-btn-active' : ''}`}
              style={{ justifyContent: 'flex-start', width: '100%' }}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sidebar Footer Details */}
      <div 
        style={{ 
          borderTop: '1px solid rgba(0, 200, 255, 0.15)', 
          paddingTop: '15px', 
          fontFamily: 'var(--font-mono)', 
          fontSize: '0.7rem',
          color: 'var(--text-dim)',
          display: 'flex',
          flexDirection: 'column',
          gap: '5px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Terminal size={10} />
          <span>PORT: 8000 (LOCAL)</span>
        </div>
        <div>OS: WINDOWS_X64</div>
        <div>VER: StarkOS v10.4</div>
      </div>
    </aside>
  );
}
