import React from "react";
import { RefreshCw, TrendingUp, Target, Clock, Trophy } from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { motion } from "motion/react";

interface ResultsProps {
  wpm: number;
  accuracy: number;
  duration: number;
  history: { time: number; wpm: number }[];
  onRestart: () => void;
  key?: string;
}

export function Results({ wpm, accuracy, duration, history, onRestart }: ResultsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 text-slate-400 uppercase tracking-widest text-xs font-bold mb-2">
            <Trophy size={14} className="text-yellow-500" /> Natijalar
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight">Daxshat natija!</h2>
        </div>
        <button
          onClick={onRestart}
          className="group flex items-center gap-3 px-8 py-4 bg-cyan-400 text-slate-900 font-bold rounded-2xl hover:bg-cyan-300 transition-all active:scale-95 shadow-lg shadow-cyan-400/20"
        >
          <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" /> 
          <span>Qayta urinish</span>
          <div className="flex items-center gap-1 border-l border-slate-900/10 pl-3">
             <kbd className="px-1.5 py-0.5 bg-slate-900/10 rounded text-[10px] font-mono">tab</kbd>
             <span className="text-[10px] opacity-40">+</span>
             <kbd className="px-1.5 py-0.5 bg-slate-900/10 rounded text-[10px] font-mono">enter</kbd>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard 
          label="WPM" 
          value={wpm} 
          icon={<TrendingUp className="text-cyan-400" />} 
          description="Daqiqasiga so'zlar"
          delay={0.1}
        />
        <StatCard 
          label="Aniqlik" 
          value={`${accuracy}%`} 
          icon={<Target className="text-emerald-400" />} 
          description="Xatosiz yozish"
          delay={0.2}
        />
        <StatCard 
          label="Vaqt" 
          value={`${duration}s`} 
          icon={<Clock className="text-purple-400" />} 
          description="Test davomiyligi"
          delay={0.3}
        />
      </div>

      <div className="frosted-glass rounded-[40px] p-10 h-96 shadow-2xl backdrop-blur-3xl">
        <h3 className="text-sm font-bold text-slate-400 mb-8 uppercase tracking-widest flex items-center gap-2">
          <TrendingUp size={16} /> Progress Grafigi
        </h3>
        <div className="w-full h-[calc(100%-3rem)]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis 
                dataKey="time" 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                label={{ value: 'Sekund', position: 'insideBottom', offset: -5, fill: '#64748b', fontSize: 10 }}
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                label={{ value: 'WPM', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 10 }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#ffffff10', backdropFilter: 'blur(16px)', border: '1px solid #ffffff10', borderRadius: '16px' }}
                itemStyle={{ color: '#22d3ee' }}
              />
              <Line 
                type="monotone" 
                dataKey="wpm" 
                stroke="#22d3ee" 
                strokeWidth={4} 
                dot={{ fill: '#22d3ee', strokeWidth: 2, r: 4 }} 
                activeDot={{ r: 8, strokeWidth: 0 }}
                animationDuration={1500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value, icon, description, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="frosted-glass p-8 rounded-[32px] shadow-xl group hover:border-white/20 transition-all"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-white/5 rounded-xl group-hover:bg-cyan-400 group-hover:text-slate-900 transition-colors">
          {icon}
        </div>
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</div>
      </div>
      <div className="text-4xl font-black text-white mb-2 tracking-tight">{value}</div>
      <div className="text-xs text-slate-500 font-medium leading-relaxed">{description}</div>
    </motion.div>
  );
}
