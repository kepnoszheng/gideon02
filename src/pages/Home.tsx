import { useState, useEffect } from 'react';
import ParticleBackground from '../components/ParticleBackground';
import GideonAvatar from '../components/GideonAvatar';
import VoiceInteraction from '../components/VoiceInteraction';
import CommandInput from '../components/CommandInput';
import MessageHistory from '../components/MessageHistory';
import DataPanel from '../components/DataPanel';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

const predefinedResponses = [
  '你好，巴里。今天我能帮你什么？',
  '正在分析情况，请稍等。',
  '神速力稳定。所有系统正常运行。',
  '需要我运行诊断扫描吗？',
  '我已定位到异常。是否要执行收容协议？',
  '时间线分析完成。未检测到时序扰动。',
  '你的战衣系统运行在最佳水平。',
  '需要查看最新的威胁评估吗？',
  '多元宇宙坐标已计算完成。',
  '是否启动吉迪恩协议？',
  '所有系统正常。准备好接受你的指令。',
];

const Home = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: '吉迪恩已上线。准备好协助你，指挥官。（使用关键词回复模式）',
      role: 'assistant',
      timestamp: new Date(),
    },
  ]);
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  // 检查API状态
  useEffect(() => {
    const checkAPI = async () => {
      try {
        const response = await fetch('/api/test');
        if (response.ok) {
          setApiStatus('online');
        } else {
          setApiStatus('offline');
        }
      } catch (error) {
        setApiStatus('offline');
      }
    };
    checkAPI();
  }, []);

  const getKeywordResponse = (message: string): string => {
    const keywords = message.toLowerCase();
    
    if (keywords.includes('hello') || keywords.includes('hi') || keywords.includes('你好')) {
      return '你好，指挥官。今天我能帮你什么？';
    }
    if (keywords.includes('diagnostic') || keywords.includes('scan') || keywords.includes('诊断')) {
      return '正在运行诊断扫描...所有系统正常。神速力连接稳定。';
    }
    if (keywords.includes('time') || keywords.includes('timeline') || keywords.includes('时间')) {
      return '时间线分析完成。未检测到时序扰动。';
    }
    if (keywords.includes('suit') || keywords.includes('armor') || keywords.includes('战衣')) {
      return '你的战衣系统运行在最佳水平。所有修改已应用。';
    }
    if (keywords.includes('help') || keywords.includes('assist') || keywords.includes('帮助')) {
      return '我在这里帮助你。你需要什么？';
    }
    if (keywords.includes('barry') || keywords.includes('闪电侠')) {
      return '检测到巴里·艾伦。欢迎回来，极速者。';
    }
    
    return predefinedResponses[Math.floor(Math.random() * predefinedResponses.length)];
  };

  const getAIResponse = async (message: string): Promise<{ content: string; isAI: boolean }> => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      if (response.ok) {
        const data = await response.json();
        setApiStatus('online');
        return { content: data.response, isAI: true };
      } else {
        throw new Error('API调用失败');
      }
    } catch (error) {
      console.error('AI API调用失败:', error);
      setApiStatus('offline');
      const keywordResponse = getKeywordResponse(message);
      return { content: keywordResponse + '\n\n（关键词回复）', isAI: false };
    }
  };

  const handleSend = async (command: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        content: command,
        role: 'user',
        timestamp: new Date(),
      },
    ]);

    setIsLoading(true);

    try {
      const { content } = await getAIResponse(command);
      
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: String(Date.now()),
            content: content,
            role: 'assistant',
            timestamp: new Date(),
          },
        ]);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      setIsLoading(false);
    }
  };

  const handleToggleListening = () => {
    setIsListening(!isListening);
  };

  const handleVoiceResult = (text: string) => {
    handleSend(text);
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('Hello, I am Gideon. Your personal AI assistant.');
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen relative">
      <ParticleBackground />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/2 flex flex-col items-center justify-center min-h-[60vh]">
            <GideonAvatar isActive={true} />
            
            <div className="mt-8">
              <VoiceInteraction
                isListening={isListening}
                onToggleListening={handleToggleListening}
                onSpeak={handleSpeak}
                onVoiceResult={handleVoiceResult}
              />
            </div>
          </div>

          <div className="lg:w-1/2 space-y-6">
            <DataPanel apiStatus={apiStatus} />
            
            <div className="glass-panel p-4 glow-border">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-orbitron text-gideon-primary tracking-wider">COMMAND CENTER</span>
              </div>
              
              <MessageHistory messages={messages} />
              
              {isLoading && (
                <div className="flex items-center gap-2 text-gideon-primary/50 text-sm py-2">
                  <div className="w-2 h-2 rounded-full bg-gideon-primary animate-pulse" />
                  GIDEON is analyzing...
                </div>
              )}
              
              <div className="mt-4">
                <CommandInput onSend={handleSend} />
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center">
          <p className="text-gideon-primary/30 text-xs font-mono tracking-wider">
            GIDEON v2.0.0 | QUANTUM PROCESSING SYSTEM
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Home;
