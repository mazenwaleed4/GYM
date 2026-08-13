import React, { useState } from 'react';
import {
  LineChart as LineChartIcon,
  TrendingUp,
  Award,
  Calendar,
  Dumbbell,
  Clock,
  Zap,
  ChevronDown
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { MOCK_PROGRESS } from '../data/mockData';

export const ProgressPage: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '3m' | '1y'>('30d');

  const timeframes: { id: '7d' | '30d' | '3m' | '1y'; label: string }[] = [
    { id: '7d', label: '7 Days' },
    { id: '30d', label: '30 Days' },
    { id: '3m', label: '3 Months' },
    { id: '1y', label: '1 Year' }
  ];

  // Weight record SVG Chart rendering helper
  const maxWeight = Math.max(...MOCK_PROGRESS.weightRecords.map((r) => r.weightKg)) + 1;
  const minWeight = Math.min(...MOCK_PROGRESS.weightRecords.map((r) => r.weightKg)) - 1;

  const points = MOCK_PROGRESS.weightRecords
    .map((r, idx) => {
      const x = (idx / (MOCK_PROGRESS.weightRecords.length - 1)) * 300 + 10;
      const y = 100 - ((r.weightKg - minWeight) / (maxWeight - minWeight)) * 80;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <LineChartIcon className="w-6 h-6 text-emerald-400" />
            Analytics & Progress
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Track your physical body weight, total training volume, and strength overload history.
          </p>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-1.5 p-1 bg-[#151515] border border-zinc-800 rounded-xl">
          {timeframes.map((tf) => (
            <button
              key={tf.id}
              onClick={() => setTimeframe(tf.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                timeframe === tf.id
                  ? 'bg-emerald-400 text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Dumbbell className="w-4 h-4" />
            </div>
            <span className="text-[10px] uppercase font-bold text-zinc-400">Total Volume</span>
          </div>
          <span className="text-2xl font-black text-white">184,500 <span className="text-xs font-normal text-zinc-400">kg</span></span>
          <span className="text-[11px] text-emerald-400 font-bold block mt-1">+12.4% vs last period</span>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Calendar className="w-4 h-4" />
            </div>
            <span className="text-[10px] uppercase font-bold text-zinc-400">Total Workouts</span>
          </div>
          <span className="text-2xl font-black text-white">{MOCK_PROGRESS.totalWorkouts} <span className="text-xs font-normal text-zinc-400">sessions</span></span>
          <span className="text-[11px] text-emerald-400 font-bold block mt-1">4.5 workouts / wk avg</span>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-[10px] uppercase font-bold text-zinc-400">Total Time</span>
          </div>
          <span className="text-2xl font-black text-white">38.5 <span className="text-xs font-normal text-zinc-400">hours</span></span>
          <span className="text-[11px] text-zinc-400 font-medium block mt-1">55 min per workout avg</span>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <Award className="w-4 h-4" />
            </div>
            <span className="text-[10px] uppercase font-bold text-zinc-400">Personal Records</span>
          </div>
          <span className="text-2xl font-black text-purple-400">18 PRs <span className="text-xs font-normal text-zinc-400">set</span></span>
          <span className="text-[11px] text-purple-400 font-bold block mt-1">Bench +5kg, Squat +10kg</span>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CHART 1: Weight Progression */}
        <Card className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-white">Body Weight Tracker</h3>
              <p className="text-[11px] text-zinc-400">Last 30 days evolution</p>
            </div>
            <Badge variant="emerald">Current: 76.5 kg</Badge>
          </div>

          <div className="h-48 relative flex items-end pt-6 pb-2">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 320 110">
              <defs>
                <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`10,110 ${points} 310,110`} fill="url(#weightGrad)" />
              <polyline fill="none" stroke="#10B981" strokeWidth="3" points={points} />
              {MOCK_PROGRESS.weightRecords.map((r, idx) => {
                const x = (idx / (MOCK_PROGRESS.weightRecords.length - 1)) * 300 + 10;
                const y = 100 - ((r.weightKg - minWeight) / (maxWeight - minWeight)) * 80;
                return (
                  <circle key={idx} cx={x} cy={y} r="4" fill="#10B981" stroke="#000" strokeWidth="2" />
                );
              })}
            </svg>
          </div>

          <div className="flex justify-between text-[10px] text-zinc-500 font-mono pt-2 border-t border-zinc-800">
            {MOCK_PROGRESS.weightRecords.map((r, i) => (
              <span key={i}>{r.date.slice(5)}</span>
            ))}
          </div>
        </Card>

        {/* CHART 2: Weekly Training Volume */}
        <Card className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-white">Weekly Training Volume (kg)</h3>
              <p className="text-[11px] text-zinc-400">Total weight lifted per week</p>
            </div>
            <Badge variant="cyan">Avg: 28.5k kg</Badge>
          </div>

          <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2">
            {MOCK_PROGRESS.volumeProgress.map((v, idx) => {
              const maxVol = 35000;
              const heightPct = (v.volumeKg / maxVol) * 100;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[9px] font-bold text-emerald-400 font-mono">{(v.volumeKg / 1000).toFixed(1)}k</span>
                  <div
                    className="w-full bg-gradient-to-t from-emerald-500 to-teal-400 rounded-t-lg transition-all duration-500 hover:brightness-125"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-[10px] text-zinc-500 font-semibold">{v.date}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Personal Records Table */}
      <Card className="space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" />
          Personal Overload Records (PRs)
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-zinc-900 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3 rounded-l-xl">Exercise</th>
                <th className="p-3">Max Weight</th>
                <th className="p-3">Best Reps</th>
                <th className="p-3">Est. 1RM</th>
                <th className="p-3 rounded-r-xl text-right">Date Achieved</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {[
                { name: 'Barbell Bench Press', weight: '65 kg', reps: '10 Reps', max: '86 kg', date: 'Yesterday' },
                { name: 'Barbell Back Squat', weight: '90 kg', reps: '8 Reps', max: '112 kg', date: '3 days ago' },
                { name: 'Cable Lat Pulldown', weight: '55 kg', reps: '12 Reps', max: '72 kg', date: '5 days ago' },
                { name: 'Overhead Barbell Press', weight: '42.5 kg', reps: '8 Reps', max: '53 kg', date: '1 week ago' }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-zinc-800/40 transition-colors">
                  <td className="p-3 font-bold text-white">{row.name}</td>
                  <td className="p-3 font-bold text-emerald-400">{row.weight}</td>
                  <td className="p-3 text-zinc-300">{row.reps}</td>
                  <td className="p-3 font-mono font-bold text-white">{row.max}</td>
                  <td className="p-3 text-right text-zinc-500">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
