import React from 'react';
import useJarvis from './hooks/useJarvis';
import useVoice from './hooks/useVoice';
import TopBar from './components/HUD/TopBar';
import SidePanel from './components/HUD/SidePanel';
import ScanLine from './components/Effects/ScanLine';
import ParticleField from './components/Effects/ParticleField';

// Modules
import Dashboard from './components/Modules/Dashboard';
import ChatWindow from './components/Chat/ChatWindow';
import ImageAnalyzer from './components/Modules/ImageAnalyzer';
import CodeHelper from './components/Modules/CodeHelper';
import DocumentAnalyzer from './components/Modules/DocumentAnalyzer';
import TaskManager from './components/Modules/TaskManager';
import VoiceMode from './components/Modules/VoiceMode';

import './styles/index.css';
import './styles/hud.css';
import './styles/animations.css';

function App() {
  const {
    activeModule,
    setActiveModule,
    chatHistory,
    isThinking,
    isOnline,
    apiKeyConfigured,
    weather,
    tasks,
    stats,
    sendChatMessage,
    addTask,
    toggleTask,
    removeTask,
    clearChat,
    updateStats,
    checkHealth
  } = useJarvis();

  // Voice handler loop: user speaks -> send query to Gemini -> speak back response
  const handleVoiceInput = async (transcriptText) => {
    if (!transcriptText.trim()) return;
    const answer = await sendChatMessage(transcriptText);
    if (answer) {
      speak(answer);
    }
  };

  const { 
    isListening, 
    isSpeaking, 
    supported: voiceSupported, 
    startListening, 
    stopListening, 
    speak, 
    cancelSpeech 
  } = useVoice(handleVoiceInput);

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return (
          <Dashboard 
            stats={stats} 
            weather={weather} 
            isOnline={isOnline} 
            apiKeyConfigured={apiKeyConfigured} 
          />
        );
      case 'chat':
        return (
          <ChatWindow 
            chatHistory={chatHistory} 
            sendChatMessage={sendChatMessage} 
            clearChat={clearChat} 
            isThinking={isThinking} 
            isOnline={isOnline}
            startListening={startListening}
            isListening={isListening}
            voiceSupported={voiceSupported}
          />
        );
      case 'voice':
        return (
          <VoiceMode 
            isListening={isListening} 
            isSpeaking={isSpeaking} 
            supported={voiceSupported} 
            startListening={startListening} 
            stopListening={stopListening} 
            cancelSpeech={cancelSpeech} 
            chatHistory={chatHistory}
            sendChatMessage={sendChatMessage}
          />
        );
      case 'vision':
        return <ImageAnalyzer updateStats={updateStats} />;
      case 'code':
        return <CodeHelper />;
      case 'document':
        return <DocumentAnalyzer updateStats={updateStats} />;
      case 'tasks':
        return (
          <TaskManager 
            tasks={tasks} 
            addTask={addTask} 
            toggleTask={toggleTask} 
            removeTask={removeTask} 
          />
        );
      default:
        return (
          <div style={{ padding: '20px' }}>Module {activeModule} standby.</div>
        );
    }
  };

  return (
    <div style={{ position: 'relative', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* Background Particles Canvas */}
      <ParticleField />
      
      {/* Moving Scanline Overlay */}
      <ScanLine />
      
      {/* Hexagonal Grid Layer */}
      <div className="hex-grid" />

      {/* Main Grid Wrapper */}
      <div className="hud-container">
        
        {/* Top telemetry bar */}
        <TopBar isOnline={isOnline} apiKeyConfigured={apiKeyConfigured} />
        
        {/* Left side module navigator */}
        <SidePanel activeModule={activeModule} setActiveModule={setActiveModule} />
        
        {/* Selected content frame */}
        <main className="hud-main">
          {renderActiveModule()}
        </main>
      </div>
    </div>
  );
}

export default App;
