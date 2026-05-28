import { Bot, User } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

interface MessageHistoryProps {
  messages: Message[];
}

const MessageHistory = ({ messages }: MessageHistoryProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 max-h-64 overflow-y-auto pr-2">
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.role === 'user'
                ? 'bg-gideon-accent/20 border border-gideon-accent/50'
                : 'bg-gideon-primary/20 border border-gideon-primary/50'
            }`}
          >
            {message.role === 'user' ? (
              <User className="w-5 h-5 text-gideon-accent" />
            ) : (
              <Bot className="w-5 h-5 text-gideon-primary" />
            )}
          </div>
          <div
            className={`max-w-xs md:max-w-sm p-4 rounded-lg ${
              message.role === 'user'
                ? 'bg-gideon-accent/10 border border-gideon-accent/30 rounded-tr-none'
                : 'bg-gideon-primary/10 border border-gideon-primary/30 rounded-tl-none'
            }`}
          >
            <p className="text-gray-200 text-sm font-roboto">{message.content}</p>
            <p className="text-gideon-primary/40 text-xs mt-1 font-mono">
              {message.timestamp.toLocaleTimeString()}
            </p>
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageHistory;
