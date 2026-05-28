import { Cpu, HardDrive, Wifi, Battery, Activity, Clock, Zap, Server } from 'lucide-react';
import { useState, useEffect } from 'react';

interface DataPanelProps {
  apiStatus: 'checking' | 'online' | 'offline';
}

const DataPanel = ({ apiStatus }: DataPanelProps) => {
  const [metrics, setMetrics] = useState({
    cpu: 42,
    memory: 68,
    network: 95,
    battery: 87,
    uptime: '04:32:15',
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        cpu: Math.min(100, Math.max(20, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.min(100, Math.max(40, prev.memory + (Math.random() - 0.5) * 5)),
        network: Math.min(100, Math.max(70, prev.network + (Math.random() - 0.5) * 15)),
        battery: Math.max(0, prev.battery - Math.random() * 0.1),
        uptime: prev.uptime,
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { icon: Cpu, label: 'CPU', value: Math.round(metrics.cpu), unit: '%', color: '#00D4FF' },
    { icon: HardDrive, label: 'MEMORY', value: Math.round(metrics.memory), unit: '%', color: '#00FF88' },
    { icon: Wifi, label: 'NETWORK', value: Math.round(metrics.network), unit: '%', color: '#8B5CF6' },
    { icon: Battery, label: 'POWER', value: Math.round(metrics.battery), unit: '%', color: '#FFD700' },
  ];

  return (
    <div className="glass-panel p-4 glow-border">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-4 h-4 text-gideon-primary" />
        <span className="text-sm font-orbitron text-gideon-primary tracking-wider">SYSTEM METRICS</span>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-2">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="rgba(0, 212, 255, 0.1)"
                  strokeWidth="4"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke={stat.color}
                  strokeWidth="4"
                  strokeDasharray={`${stat.value * 1.76} 176`}
                  style={{ transition: 'stroke-dasharray 0.5s ease' }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
              </div>
            </div>
            <p className="text-lg font-orbitron font-bold" style={{ color: stat.color }}>
              {stat.value}{stat.unit}
            </p>
            <p className="text-xs text-gideon-primary/50 tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gideon-glassBorder">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gideon-primary/50" />
            <span className="text-xs text-gideon-primary/50 tracking-wider">运行时间</span>
          </div>
          <span className="font-mono text-sm text-gideon-secondary">{metrics.uptime}</span>
        </div>
        
        <div className="mt-4 pt-4 border-t border-gideon-glassBorder">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4" style={{ color: apiStatus === 'online' ? '#00FF88' : apiStatus === 'checking' ? '#FFD700' : '#FF4444' }} />
              <span className="text-xs text-gideon-primary/50 tracking-wider">AI核心</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono" style={{ color: apiStatus === 'online' ? '#00FF88' : apiStatus === 'checking' ? '#FFD700' : '#FF4444' }}>
                {apiStatus === 'online' ? '在线' : apiStatus === 'checking' ? '检查中...' : '离线'}
              </span>
              {apiStatus === 'online' && <Zap className="w-3 h-3" style={{ color: '#00FF88' }} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPanel;
