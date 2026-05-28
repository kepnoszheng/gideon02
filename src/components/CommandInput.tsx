import { useState } from 'react';
import { Send, Terminal } from 'lucide-react';

interface CommandInputProps {
  onSend: (command: string) => void;
}

const CommandInput = ({ onSend }: CommandInputProps) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSend(input.trim());
      setInput('');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gideon-primary/50">
          <Terminal className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter command..."
          className="w-full bg-gideon-darker/80 border border-gideon-glassBorder rounded-lg py-4 pl-12 pr-12 text-gideon-primary placeholder-gideon-primary/30 focus:outline-none focus:border-gideon-primary transition-colors font-mono text-sm"
          style={{
            boxShadow: '0 0 20px rgba(0, 212, 255, 0.1), inset 0 0 20px rgba(0, 212, 255, 0.05)',
          }}
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-gideon-primary/20 border border-gideon-primary/50 flex items-center justify-center hover:bg-gideon-primary/30 transition-colors"
        >
          <Send className="w-4 h-4 text-gideon-primary" />
        </button>
      </form>
    </div>
  );
};

export default CommandInput;
