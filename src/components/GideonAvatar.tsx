import { Bot } from 'lucide-react';

interface GideonAvatarProps {
  isActive?: boolean;
}

const GideonAvatar = ({ isActive = true }: GideonAvatarProps) => {
  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-48 h-48 md:w-64 md:h-64">
        <div 
          className={`absolute inset-0 rounded-full border-2 ${
            isActive ? 'border-gideon-primary' : 'border-gray-600'
          } animate-pulse-glow`}
          style={{
            background: 'radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 70%)',
          }}
        />
        <div className="absolute inset-4 rounded-full border border-gideon-primary/30" />
        <div className="absolute inset-8 rounded-full border border-gideon-primary/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className={`w-32 h-32 md:w-44 md:h-44 rounded-full flex items-center justify-center ${
              isActive ? 'bg-gideon-primary/10' : 'bg-gray-800/50'
            }`}
            style={{
              boxShadow: isActive 
                ? '0 0 60px rgba(0, 212, 255, 0.4), inset 0 0 60px rgba(0, 212, 255, 0.1)'
                : 'none',
            }}
          >
            <Bot 
              className={`w-16 h-16 md:w-24 md:h-24 ${
                isActive ? 'text-gideon-primary' : 'text-gray-600'
              }`} 
              strokeWidth={1}
            />
          </div>
        </div>
        <div className="absolute -inset-4 animate-float">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00D4FF" />
                <stop offset="100%" stopColor="#00FF88" />
              </linearGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="url(#orbitGradient)"
              strokeWidth="1"
              strokeDasharray="5 10"
              opacity="0.3"
            />
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="#00D4FF"
              strokeWidth="0.5"
              strokeDasharray="3 7"
              opacity="0.2"
            />
          </svg>
        </div>
      </div>
      <div className="mt-6 text-center">
        <h1 className="text-3xl md:text-4xl font-orbitron font-bold holographic-text tracking-wider">
          GIDEON
        </h1>
        <p className="text-gideon-primary/70 text-sm mt-2 font-roboto tracking-wide">
          {isActive ? 'SYSTEM ONLINE' : 'SYSTEM OFFLINE'}
        </p>
      </div>
    </div>
  );
};

export default GideonAvatar;
