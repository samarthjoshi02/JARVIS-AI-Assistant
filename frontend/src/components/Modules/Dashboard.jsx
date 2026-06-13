import React from 'react';
import { 
  BarChart2, 
  CloudSun, 
  ShieldCheck, 
  Brain, 
  Activity, 
  Trophy, 
  Compass 
} from 'lucide-react';
import '../../styles/hud.css';
import '../../styles/animations.css';

export default function Dashboard({ stats, weather, isOnline, apiKeyConfigured }) {
  // Mock timeline events for JARVIS system logs
  const systemLogs = [
    { time: '02:14:05', event: 'Gemini cognitive linkage established' },
    { time: '02:14:08', event: 'HUD interface elements calibrated' },
    { time: '02:15:30', event: 'Web speech node verification complete' },
    { time: '02:20:12', event: 'Malibu weather node synced successfully' }
  ];

  // Helper for weather condition mapping (WMO weather codes)
  const getWeatherDesc = (code) => {
    if (code === undefined || code === null) return 'Syncing...';
    if (code === 0) return 'Clear Sky';
    if (code >= 1 && code <= 3) return 'Partly Cloudy';
    if (code >= 45 && code <= 48) return 'Foggy';
    if (code >= 51 && code <= 55) return 'Drizzle';
    if (code >= 61 && code <= 65) return 'Rainy';
    if (code >= 71 && code <= 77) return 'Snowy';
    if (code >= 80 && code <= 82) return 'Rain Showers';
    if (code >= 95 && code <= 99) return 'Thunderstorm';
    return 'Overcast';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }} className="animate-slide-left">
      
      {/* Top Banner Message */}
      <div className="hud-panel" style={{ padding: '15px 20px', background: 'rgba(0, 200, 255, 0.03)' }}>
        <div className="hud-panel-tr"></div>
        <div className="hud-panel-bl"></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Activity className="glow-text animate-pulse-text" size={20} color="var(--accent-cyan)" />
          <span style={{ fontSize: '0.95rem', letterSpacing: '0.5px' }}>
            <strong>SYSTEM REPORT:</strong> J.A.R.V.I.S. cognitive and sensor arrays are operating within optimal parameters. Core temp: 32°C.
          </span>
        </div>
      </div>

      {/* Info Cards Grid */}
      <div className="hud-grid-3">
        {/* Weather Card */}
        <div className="hud-panel">
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
            <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-gold)' }}>
              WEATHER_GRID_NODE
            </div>
            <CloudSun size={18} color="var(--accent-gold)" />
          </div>
          {weather ? (
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: '600', color: 'var(--accent-gold)' }}>
                {weather.temperature}°C
              </div>
              <div style={{ fontSize: '0.9rem', marginTop: '4px', textTransform: 'uppercase' }}>
                Malibu, CA — {getWeatherDesc(weather.weathercode)}
              </div>
              <div style={{ display: 'flex', gap: '15px', fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '8px' }}>
                <span>WIND: {weather.windspeed} km/h</span>
                <span>SYS_TIME: {weather.time ? weather.time.split('T')[1] : 'N/A'}</span>
              </div>
            </div>
          ) : (
            <div style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>
              Retrieving atmospheric coordinates...
            </div>
          )}
        </div>

        {/* Cognitive Link / Key Status */}
        <div className="hud-panel">
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
            <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>
              AI_COGNITIVE_SECURE
            </div>
            <Brain size={18} color="var(--accent-cyan)" />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: '600', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={20} />
              <span>{apiKeyConfigured ? 'GEMINI_ACTIVE' : 'KEY_MISSING'}</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '8px', lineHeight: '1.4' }}>
              {apiKeyConfigured 
                ? 'Security handshakes verified. Direct high-speed connection established with Google Generative AI servers.'
                : 'Warning: SECURE_LINK is currently unauthenticated. Set your GEMINI_API_KEY environment variable to restore brain access.'
              }
            </p>
          </div>
        </div>

        {/* Stats Card */}
        <div className="hud-panel">
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
            <div style={{ fontFamily: 'var(--font-hud)', fontSize: '0.75rem', color: 'var(--accent-blue)' }}>
              DIAGNOSTIC_METRICS
            </div>
            <Trophy size={18} color="var(--accent-blue)" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.85rem' }}>
            <div>
              <div style={{ fontSize: '1.2rem', color: 'var(--accent-blue)', fontWeight: '600' }}>{stats.messagesSent}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '2px' }}>QUERIES_RESOLVED</div>
            </div>
            <div>
              <div style={{ fontSize: '1.2rem', color: 'var(--accent-blue)', fontWeight: '600' }}>{stats.tasksCompleted}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '2px' }}>TASKS_CLEARED</div>
            </div>
            <div>
              <div style={{ fontSize: '1.2rem', color: 'var(--accent-blue)', fontWeight: '600' }}>{stats.imagesAnalyzed}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '2px' }}>IMAGES_PROCESSED</div>
            </div>
            <div>
              <div style={{ fontSize: '1.2rem', color: 'var(--accent-blue)', fontWeight: '600' }}>{stats.docsProcessed}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '2px' }}>DOCS_PARSED</div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom SVG Telemetry Chart & Log Terminal */}
      <div className="hud-grid-2">
        {/* Custom SVG telemetry charts */}
        <div className="hud-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>
          <div 
            style={{ 
              fontFamily: 'var(--font-hud)', 
              fontSize: '0.75rem', 
              color: 'var(--accent-cyan)', 
              marginBottom: '15px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <BarChart2 size={14} />
            <span>NEURAL_LOAD_TELEMETRY</span>
          </div>
          
          <div style={{ flex: 1, minHeight: '180px', position: 'relative' }}>
            {/* Custom SVG Vector Area/Line Chart */}
            <svg 
              viewBox="0 0 400 180" 
              style={{ width: '100%', height: '100%', display: 'block' }}
            >
              {/* Grid Lines */}
              <line x1="40" y1="20" x2="380" y2="20" stroke="rgba(0, 200, 255, 0.05)" strokeWidth="1" />
              <line x1="40" y1="60" x2="380" y2="60" stroke="rgba(0, 200, 255, 0.05)" strokeWidth="1" />
              <line x1="40" y1="100" x2="380" y2="100" stroke="rgba(0, 200, 255, 0.05)" strokeWidth="1" />
              <line x1="40" y1="140" x2="380" y2="140" stroke="rgba(0, 200, 255, 0.1)" strokeWidth="1" />
              
              {/* Vertical grids */}
              <line x1="90" y1="20" x2="90" y2="140" stroke="rgba(0, 200, 255, 0.03)" strokeWidth="1" />
              <line x1="160" y1="20" x2="160" y2="140" stroke="rgba(0, 200, 255, 0.03)" strokeWidth="1" />
              <line x1="230" y1="20" x2="230" y2="140" stroke="rgba(0, 200, 255, 0.03)" strokeWidth="1" />
              <line x1="300" y1="20" x2="300" y2="140" stroke="rgba(0, 200, 255, 0.03)" strokeWidth="1" />
              <line x1="370" y1="20" x2="370" y2="140" stroke="rgba(0, 200, 255, 0.03)" strokeWidth="1" />

              {/* Axes */}
              <line x1="40" y1="20" x2="40" y2="140" stroke="rgba(0, 200, 255, 0.2)" strokeWidth="1.5" />
              <line x1="40" y1="140" x2="380" y2="140" stroke="rgba(0, 200, 255, 0.2)" strokeWidth="1.5" />

              {/* Axis Ticks */}
              <text x="15" y="25" fill="var(--text-dim)" fontSize="8" fontFamily="var(--font-mono)">100%</text>
              <text x="20" y="65" fill="var(--text-dim)" fontSize="8" fontFamily="var(--font-mono)">50%</text>
              <text x="25" y="105" fill="var(--text-dim)" fontSize="8" fontFamily="var(--font-mono)">25%</text>
              <text x="30" y="145" fill="var(--text-dim)" fontSize="8" fontFamily="var(--font-mono)">0</text>

              {/* Area Path (Neural Cache) */}
              <path 
                d="M40,140 L40,110 Q90,70 160,95 T280,45 Q330,75 370,30 L370,140 Z" 
                fill="url(#area-gradient)" 
              />
              
              {/* Line Path (Neural Cache) */}
              <path 
                d="M40,110 Q90,70 160,95 T280,45 Q330,75 370,30" 
                fill="none" 
                stroke="var(--accent-cyan)" 
                strokeWidth="2" 
                style={{ filter: 'drop-shadow(0 0 5px var(--accent-cyan))' }}
              />

              {/* Data points */}
              <circle cx="160" cy="95" r="3" fill="var(--text-primary)" stroke="var(--accent-cyan)" strokeWidth="1.5" />
              <circle cx="280" cy="45" r="3" fill="var(--text-primary)" stroke="var(--accent-cyan)" strokeWidth="1.5" />

              {/* Labels */}
              <text x="90" y="155" fill="var(--text-dim)" fontSize="8" textAnchor="middle" fontFamily="var(--font-hud)">T-20m</text>
              <text x="160" y="155" fill="var(--text-dim)" fontSize="8" textAnchor="middle" fontFamily="var(--font-hud)">T-15m</text>
              <text x="230" y="155" fill="var(--text-dim)" fontSize="8" textAnchor="middle" fontFamily="var(--font-hud)">T-10m</text>
              <text x="300" y="155" fill="var(--text-dim)" fontSize="8" textAnchor="middle" fontFamily="var(--font-hud)">T-5m</text>
              <text x="370" y="155" fill="var(--text-dim)" fontSize="8" textAnchor="middle" fontFamily="var(--font-hud)">NOW</text>

              {/* Gradients definition */}
              <defs>
                <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="var(--accent-cyan)" stopOpacity="0.0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Live system logs */}
        <div className="hud-panel">
          <div className="hud-panel-tr"></div>
          <div className="hud-panel-bl"></div>
          <div 
            style={{ 
              fontFamily: 'var(--font-hud)', 
              fontSize: '0.75rem', 
              color: 'var(--accent-cyan)', 
              marginBottom: '15px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Compass size={14} />
            <span>SYS_EVENT_LOGGER</span>
          </div>
          <div 
            style={{ 
              fontFamily: 'var(--font-mono)', 
              fontSize: '0.75rem', 
              color: 'var(--text-dim)', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '10px' 
            }}
          >
            {systemLogs.map((log, index) => (
              <div key={index} style={{ borderBottom: '1px dashed rgba(0, 200, 255, 0.05)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--accent-blue)', marginRight: '10px' }}>[{log.time}]</span>
                <span style={{ color: 'var(--text-primary)' }}>{log.event}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
