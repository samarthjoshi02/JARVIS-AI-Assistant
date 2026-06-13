import { useState, useEffect, useRef } from 'react';

export default function useVoice(onResult) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);
  const onResultRef = useRef(onResult);

  // Keep callback ref updated
  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    // Check speech recognition support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition && window.speechSynthesis) {
      setSupported(true);
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => setIsListening(true);
      rec.onend = () => setIsListening(false);
      rec.onerror = (e) => {
        console.error("Speech recognition error:", e);
        setIsListening(false);
      };
      rec.onresult = (e) => {
        const text = e.results[0][0].transcript;
        if (onResultRef.current) {
          onResultRef.current(text);
        }
      };
      recognitionRef.current = rec;
      synthRef.current = window.speechSynthesis;

      return () => {
        try {
          rec.abort();
        } catch (err) {
          console.error("Error aborting speech recognition on cleanup:", err);
        }
      };
    }
  }, []);

  const startListening = () => {
    if (!supported || !recognitionRef.current) return;
    try {
      // If speaking, cancel it first
      if (synthRef.current && synthRef.current.speaking) {
        synthRef.current.cancel();
        setIsSpeaking(false);
      }
      recognitionRef.current.start();
    } catch (e) {
      console.error(e);
    }
  };

  const stopListening = () => {
    if (!supported || !recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch (e) {
      console.error(e);
    }
  };

  const speak = (text) => {
    if (!supported || !synthRef.current) return;
    try {
      synthRef.current.cancel(); // Cancel active speech
      
      // Filter out markdown formatting for speech synthesis
      const cleanText = text
        .replace(/`{3}[\s\S]*?`{3}/g, '[code block omitted]')
        .replace(/`[^`]*`/g, '')
        .replace(/[*#_\-]/g, '')
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanText);
      
      // Find a premium-sounding voice if possible (usually Google US English or Microsoft David)
      const voices = synthRef.current.getVoices();
      const idealVoice = voices.find(v => v.name.includes("Google") && v.lang.startsWith("en")) || 
                          voices.find(v => v.lang.startsWith("en"));
      if (idealVoice) {
        utterance.voice = idealVoice;
      }
      
      utterance.pitch = 0.95; // Witty and slightly lower pitched
      utterance.rate = 1.05;  // Slightly faster

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      synthRef.current.speak(utterance);
    } catch (e) {
      console.error("Speech synthesis failed:", e);
    }
  };

  const cancelSpeech = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  return {
    isListening,
    isSpeaking,
    supported,
    startListening,
    stopListening,
    speak,
    cancelSpeech
  };
}
