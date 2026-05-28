import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

interface VoiceInteractionProps {
  isListening: boolean;
  onToggleListening: () => void;
  onSpeak: () => void;
  onVoiceResult: (text: string) => void;
}

const VoiceInteraction = ({ isListening, onToggleListening, onSpeak, onVoiceResult }: VoiceInteractionProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'zh-CN';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        onVoiceResult(transcript);
      };

      recognitionRef.current.onerror = () => {
        onToggleListening();
      };

      recognitionRef.current.onend = () => {
        if (isListening) {
          recognitionRef.current?.start();
        }
      };
    }

    return () => {
      recognitionRef.current?.stop();
    };
  }, [isListening, onToggleListening, onVoiceResult]);

  useEffect(() => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.start();
    } else if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, [isListening]);

  const handleSpeak = () => {
    setIsSpeaking(true);
    onSpeak();
    setTimeout(() => setIsSpeaking(false), 3000);
  };

  return (
    <div className="flex items-center justify-center gap-6">
      <button
        onClick={onToggleListening}
        className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
          isListening 
            ? 'bg-gideon-secondary/20 border-2 border-gideon-secondary' 
            : 'bg-gideon-primary/10 border-2 border-gideon-primary/50 hover:border-gideon-primary'
        }`}
        style={{
          boxShadow: isListening 
            ? '0 0 30px rgba(0, 255, 136, 0.5), inset 0 0 30px rgba(0, 255, 136, 0.1)'
            : 'none',
        }}
      >
        {isListening ? (
          <>
            <Mic className="w-7 h-7 text-gideon-secondary" />
            <div className="absolute inset-0 rounded-full border-2 border-gideon-secondary/30 animate-ping" />
          </>
        ) : (
          <MicOff className="w-7 h-7 text-gideon-primary" />
        )}
      </button>
      
      {isListening && (
        <div className="voice-wave">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="voice-bar" />
          ))}
        </div>
      )}

      <button
        onClick={handleSpeak}
        disabled={isSpeaking}
        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
          isSpeaking 
            ? 'bg-gideon-accent/20 border-2 border-gideon-accent animate-pulse-glow' 
            : 'bg-gideon-primary/10 border-2 border-gideon-primary/50 hover:border-gideon-primary'
        }`}
      >
        <Volume2 className={`w-7 h-7 ${isSpeaking ? 'text-gideon-accent' : 'text-gideon-primary'}`} />
      </button>
    </div>
  );
};

export default VoiceInteraction;
