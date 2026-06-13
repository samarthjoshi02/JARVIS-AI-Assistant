import { useState, useEffect, useCallback } from 'react';

const API_BASE_URL = 'http://localhost:8000';

export default function useJarvis() {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [chatHistory, setChatHistory] = useState([]);
  const [isThinking, setIsThinking] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [apiKeyConfigured, setApiKeyConfigured] = useState(false);
  const [weather, setWeather] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    messagesSent: 0,
    imagesAnalyzed: 0,
    docsProcessed: 0,
    tasksCompleted: 0
  });

  // Load initial tasks from local storage
  useEffect(() => {
    const savedTasks = localStorage.getItem('jarvis_tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error('Failed to parse tasks', e);
      }
    }

    const savedStats = localStorage.getItem('jarvis_stats');
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (e) {
        console.error('Failed to parse stats', e);
      }
    }
  }, []);

  // Sync tasks to local storage
  const saveTasks = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem('jarvis_tasks', JSON.stringify(newTasks));
  };

  // Sync stats to local storage
  const updateStats = (key, val = 1) => {
    setStats((prev) => {
      const updated = { ...prev, [key]: prev[key] + val };
      localStorage.setItem('jarvis_stats', JSON.stringify(updated));
      return updated;
    });
  };

  // Check system health
  const checkHealth = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      if (response.ok) {
        const data = await response.json();
        setIsOnline(data.status === 'online');
        setApiKeyConfigured(data.api_key_configured);
      } else {
        setIsOnline(false);
        setApiKeyConfigured(false);
      }
    } catch (e) {
      setIsOnline(false);
      setApiKeyConfigured(false);
    }
  }, []);

  // Fetch current weather (Malibu, CA coords by default)
  const fetchWeather = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/weather?lat=34.0259&lon=-118.7798`);
      if (response.ok) {
        const data = await response.json();
        setWeather(data);
      }
    } catch (e) {
      console.error('Failed to fetch weather', e);
    }
  }, []);

  useEffect(() => {
    checkHealth();
    fetchWeather();
    // Poll health check every 10 seconds
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, [checkHealth, fetchWeather]);

  // SSE / Stream Chat query
  const sendChatMessage = async (messageText) => {
    if (!messageText.trim()) return;

    // Add user message to history
    const userMessage = { role: 'user', content: messageText };
    const updatedHistory = [...chatHistory, userMessage];
    setChatHistory(updatedHistory);
    setIsThinking(true);
    updateStats('messagesSent');

    // Add empty model bubble placeholder
    const assistantPlaceholder = { role: 'model', content: '' };
    setChatHistory((prev) => [...prev, assistantPlaceholder]);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageText,
          history: chatHistory
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to communicate with J.A.R.V.I.S. core.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let accumulatedText = '';

      setIsThinking(false);

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          const chunk = decoder.decode(value, { stream: !done });
          accumulatedText += chunk;
          
          // Update the last message in chat history with streamed text
          setChatHistory((prev) => {
            const newHistory = [...prev];
            newHistory[newHistory.length - 1] = {
              role: 'model',
              content: accumulatedText
            };
            return newHistory;
          });
        }
      }

      return accumulatedText;
    } catch (error) {
      console.error('Chat error:', error);
      setIsThinking(false);
      setChatHistory((prev) => {
        const newHistory = [...prev];
        newHistory[newHistory.length - 1] = {
          role: 'model',
          content: `[System Error: ${error.message}]`
        };
        return newHistory;
      });
      return null;
    }
  };

  // Add a task
  const addTask = (text, priority = 'medium') => {
    const newTask = {
      id: Date.now().toString(),
      text,
      priority,
      completed: false,
      createdAt: new Date().toISOString()
    };
    saveTasks([...tasks, newTask]);
  };

  // Toggle task completeness
  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        const nextState = !task.completed;
        if (nextState) {
          updateStats('tasksCompleted');
        }
        return { ...task, completed: nextState };
      }
      return task;
    });
    saveTasks(updatedTasks);
  };

  // Remove task
  const removeTask = (id) => {
    saveTasks(tasks.filter((task) => task.id !== id));
  };

  const clearChat = () => {
    setChatHistory([]);
  };

  return {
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
  };
}
