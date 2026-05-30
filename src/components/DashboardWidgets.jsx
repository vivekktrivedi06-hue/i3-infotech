import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Shield, Cpu, Activity, Server, TrendingUp } from 'lucide-react';

// 1. LineChart using SVG
export function InteractiveChart({ data = [20, 45, 28, 80, 59, 95, 88, 120, 110, 140, 160], color = '#00E5FF' }) {
  const width = 500;
  const height = 180;
  const padding = 20;

  const maxVal = Math.max(...data);
  const minVal = Math.min(...data);
  const range = maxVal - minVal || 1;

  // Convert points to SVG coordinates
  const points = data.map((val, index) => {
    const x = padding + (index * (width - padding * 2)) / (data.length - 1);
    const y = height - padding - ((val - minVal) * (height - padding * 2)) / range;
    return { x, y };
  });

  const pathD = points.reduce((acc, p, i) => {
    return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
        <defs>
          <linearGradient id={`areaGrad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
          <filter id="glowFilter">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
          const y = padding + r * (height - padding * 2);
          return (
            <line 
              key={i} 
              x1={padding} 
              y1={y} 
              x2={width - padding} 
              y2={y} 
              stroke="rgba(255, 255, 255, 0.03)" 
              strokeWidth="1"
            />
          );
        })}

        {/* Fill Area */}
        <path d={areaD} fill={`url(#areaGrad-${color})`} />

        {/* Glowing Path */}
        <path 
          d={pathD} 
          fill="none" 
          stroke={color} 
          strokeWidth="2.5" 
          filter="url(#glowFilter)"
        />

        {/* Data points */}
        {points.map((p, i) => (
          <circle 
            key={i} 
            cx={p.x} 
            cy={p.y} 
            r="3.5" 
            fill="#030303" 
            stroke={color} 
            strokeWidth="2" 
            className="cursor-pointer hover:r-5 transition-all duration-200"
          />
        ))}
      </svg>
    </div>
  );
}

// 2. Automated Terminal Simulator
export function TerminalConsole() {
  const [logs, setLogs] = useState([
    { id: 1, text: 'System boot successful. Nodes responsive.', type: 'info', time: '18:22:10' },
    { id: 2, text: 'Initial security handshake complete. Encryption RSA-4096.', type: 'success', time: '18:22:11' },
    { id: 3, text: 'Cognitive models loading into GPU array [7-A].', type: 'info', time: '18:22:12' },
  ]);

  const logIndexRef = useRef(0);
  const terminalEndRef = useRef(null);

  const mockMessages = [
    { text: 'Model weights successfully localized. Compression: 86%.', type: 'success' },
    { text: 'Incoming request routed via London node-4.', type: 'info' },
    { text: 'Firewall trace alert: blocked unauthorized port scanner from IP 192.168.4.19.', type: 'warn' },
    { text: 'Synchronizing DB cluster across primary replication zones.', type: 'info' },
    { text: 'Optimization complete. System overhead decreased by 18.4%.', type: 'success' },
    { text: 'API token validated for client corporate-portal-v3.', type: 'info' },
    { text: 'AI neural layers adjusted. Current validation accuracy: 99.87%.', type: 'success' },
    { text: 'Cloud latency optimized to 14ms globally.', type: 'info' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeString = now.toTimeString().split(' ')[0];
      const randomMsg = mockMessages[logIndexRef.current % mockMessages.length];
      
      setLogs(prev => [
        ...prev.slice(-8), // Keep last 10 logs
        {
          id: Date.now(),
          text: randomMsg.text,
          type: randomMsg.type,
          time: timeString
        }
      ]);
      logIndexRef.current++;
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const colorMap = {
    info: 'text-sky-400',
    success: 'text-cyber-green',
    warn: 'text-cyber-pink font-semibold',
  };

  return (
    <div className="flex flex-col h-full bg-black/60 rounded-xl border border-white/5 font-mono text-[11px] leading-relaxed p-4 overflow-hidden">
      <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Terminal size={12} className="text-cyber-cyan animate-pulse" />
          <span className="text-white/60 tracking-wider text-[10px]">INTELLIGENCE_CORE_CONSOLE</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cyber-green animate-ping" />
          <span className="text-white/40 text-[9px] uppercase">Active Session</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1 select-none">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2">
            <span className="text-white/30 shrink-0 font-medium">[{log.time}]</span>
            <span className="text-cyber-cyan shrink-0 font-semibold">&gt;</span>
            <span className={`${colorMap[log.type]}`}>{log.text}</span>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
}

// 3. System Gauge Circle
export function GaugeWidget({ label = "CPU Engine Load", value = 78, color = '#bf5af2' }) {
  const radius = 50;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-3 text-center">
      <div className="relative flex items-center justify-center">
        <svg height={radius * 2} width={radius * 2} className="-rotate-90">
          <circle
            stroke="rgba(255, 255, 255, 0.03)"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            stroke={color}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-lg font-bold font-mono tracking-tight">{value}%</span>
        </div>
      </div>
      <span className="mt-3 text-[10px] text-white/50 uppercase tracking-widest font-mono">{label}</span>
    </div>
  );
}
