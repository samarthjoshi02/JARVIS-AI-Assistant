import React, { useState, useEffect } from 'react';
import { Shield, ShieldAlert, Cpu, HardDrive, Wifi, WifiOff } from 'lucide-react';
import '../../styles/hud.css';
import '../../styles/animations.css';

export default function TopBar({ isOnline, apiKeyConfigured }) {
  const [time, setTime] = useState(new Date());
  const [cpuLoad, setCpuLoad] = useState(14);
  const [ramLoad, setRamLoad] = useState(42);

  useEffect(() => {
    // Clock update
    const timer = setInterval(() => setTime(new Date()), 1000);

    // CPU/RAM simulation
    const loadTimer = setInterval(() => {
      setCpuLoad(Math.floor(Math.random() * 15) + 8);
      setRamLoad((prev) => {
        const delta = Math.floor(Math.random() * 3) - 1;
        const next = prev + delta;
        return next > 45 ? 45 : next < 40 ? 40 : next;
      });
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(loadTimer);
    };
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase();
  };

  return (
    <header className="hud-topbar glow-text">
      {/* Left side: System Name & Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <h1 
          style={{ 
            fontFamily: 'var(--font-hud)', 
            fontSize: '1.25rem', 
            fontWeight: '900', 
            letterSpacing: '2px',
            color: 'var(--accent-cyan)'
          }}
        >
          ⚡ J.A.R.V.I.S.
        </h1>
        <div style={{ borderLeft: '1px solid rgba(0, 200, 255, 0.3)', height: '20px' }}></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          {isOnline ? (
            <>
              <Wifi size={14} color="var(--accent-cyan)" />
              <span style={{ color: 'var(--accent-cyan)' }}>SYS_CORE: ONLINE</span>
            </>
          ) : (
            <>
              <WifiOff size={14} className="glow-text-red animate-blink" />
              <span className="glow-text-red animate-blink">SYS_CORE: DISCONNECTED</span>
            </>
          )}
        </div>
      </div>

      {/* Center side: Telemetry Simulation */}
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '25px', 
          fontSize: '0.8rem',
          fontFamily: 'var(--font-hud)',
          color: 'var(--text-dim)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Cpu size={12} />
          <span>CPU: {cpuLoad}%</span>
          <div 
            style={{ 
              width: '50px', 
              height: '4px', 
              background: 'rgba(0, 200, 255, 0.1)', 
              borderRadius: '2px',
              overflow: 'hidden'
            }}
          >
            <div style={{ width: `${cpuLoad}%`, height: '100%', background: 'var(--accent-blue)', transition: 'width 0.5s ease' }}></div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <HardDrive size={12} />
          <span>RAM: {ramLoad}%</span>
          <div 
            style={{ 
              width: '50px', 
              height: '4px', 
              background: 'rgba(0, 200, 255, 0.1)', 
              borderRadius: '2px',
              overflow: 'hidden'
            }}
          >
            <div style={{ width: `${ramLoad}%`, height: '100%', background: 'var(--accent-blue)', transition: 'width 0.5s ease' }}></div>
          </div>
        </div>
      </div>

      {/* Right side: DateTime & Key Config Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
          {apiKeyConfigured ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-cyan)' }}>
              <Shield size={14} />
              <span>SECURE_LINK: ACTIVE</span>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-gold)' }} className="animate-blink">
              <ShieldAlert size={14} />
              <span>SECURE_LINK: MISSING KEY</span>
            </div>
          )}
        </div>

        <div style={{ borderLeft: '1px solid rgba(0, 200, 255, 0.3)', height: '20px' }}></div>

        <div 
          style={{ 
            fontFamily: 'var(--font-hud)', 
            fontSize: '0.9rem', 
            textAlign: 'right',
            letterSpacing: '1px'
          }}
        >
          <div style={{ color: 'var(--text-primary)' }}>{formatTime(time)}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '2px' }}>{formatDate(time)}</div>
        </div>
      </div>
    </header>
  );
}
