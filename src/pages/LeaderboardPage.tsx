import React, { useState } from 'react';
import { Trophy, Flame, Dumbbell, Award, Sparkles, Users } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { MOCK_LEADERBOARD } from '../data/mockData';

export const LeaderboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Global' | 'Friends' | 'Weekly' | 'Monthly'>('Global');

  const tabs: ('Global' | 'Friends' | 'Weekly' | 'Monthly')[] = ['Global', 'Friends', 'Weekly', 'Monthly'];

  const top3 = MOCK_LEADERBOARD.slice(0, 3);
  const restList = MOCK_LEADERBOARD.slice(3);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            Global Athlete Leaderboard
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Compete with lifters worldwide based on consistency, volume lifted, and streak milestones.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-[#151515] border border-zinc-800 rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-amber-400 text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
        {/* 2nd Place */}
        {top3[1] && (
          <Card className="order-2 md:order-1 bg-gradient-to-b from-zinc-900 to-[#151515] border-zinc-700/80 text-center space-y-3 relative">
            <span className="absolute top-3 right-3 text-xs font-black px-2 py-0.5 rounded-full bg-slate-400/20 text-slate-300 border border-slate-400/30">
              🥈 2nd Place
            </span>
            <img
              src={top3[1].avatarUrl}
              alt={top3[1].name}
              className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-slate-300 mt-2 shadow-lg"
            />
            <div>
              <h3 className="font-bold text-sm text-white">{top3[1].name}</h3>
              <span className="text-[11px] text-zinc-400">@{top3[1].username}</span>
            </div>
            <div className="pt-2 border-t border-zinc-800 flex justify-around text-xs">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-bold">XP</span>
                <span className="font-black text-amber-400">{top3[1].xp.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-bold">Streak</span>
                <span className="font-black text-white">{top3[1].streakDays}d</span>
              </div>
            </div>
          </Card>
        )}

        {/* 1st Place Gold Podium */}
        {top3[0] && (
          <Card className="order-1 md:order-2 bg-gradient-to-b from-amber-500/10 via-[#181818] to-[#151515] border-2 border-amber-400/50 text-center space-y-3 relative shadow-xl shadow-amber-500/10 scale-105 z-10">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-xs font-black px-3 py-1 rounded-full bg-amber-400 text-black shadow-lg">
              👑 1st Place Leader
            </span>
            <img
              src={top3[0].avatarUrl}
              alt={top3[0].name}
              className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-amber-400 mt-3 shadow-2xl"
            />
            <div>
              <h3 className="font-black text-base text-white">{top3[0].name}</h3>
              <span className="text-[11px] text-amber-400 font-bold">@{top3[0].username}</span>
            </div>
            <div className="pt-2 border-t border-zinc-800/80 flex justify-around text-xs">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-bold">Total XP</span>
                <span className="font-black text-amber-400 text-sm">{top3[0].xp.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-bold">Streak</span>
                <span className="font-black text-white text-sm">{top3[0].streakDays}d 🔥</span>
              </div>
            </div>
          </Card>
        )}

        {/* 3rd Place */}
        {top3[2] && (
          <Card className="order-3 bg-gradient-to-b from-zinc-900 to-[#151515] border-zinc-700/80 text-center space-y-3 relative">
            <span className="absolute top-3 right-3 text-xs font-black px-2 py-0.5 rounded-full bg-amber-700/20 text-amber-600 border border-amber-700/30">
              🥉 3rd Place
            </span>
            <img
              src={top3[2].avatarUrl}
              alt={top3[2].name}
              className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-amber-700 mt-2 shadow-lg"
            />
            <div>
              <h3 className="font-bold text-sm text-white">{top3[2].name}</h3>
              <span className="text-[11px] text-zinc-400">@{top3[2].username}</span>
            </div>
            <div className="pt-2 border-t border-zinc-800 flex justify-around text-xs">
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-bold">XP</span>
                <span className="font-black text-amber-400">{top3[2].xp.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block font-bold">Streak</span>
                <span className="font-black text-white">{top3[2].streakDays}d</span>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Full Leaderboard Table */}
      <Card className="space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Users className="w-4 h-4 text-emerald-400" />
          Rankings Standings
        </h3>

        <div className="space-y-2">
          {MOCK_LEADERBOARD.map((user) => (
            <div
              key={user.id}
              className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                user.isCurrentUser
                  ? 'bg-emerald-500/10 border-emerald-500/50 shadow-lg shadow-emerald-500/5'
                  : 'bg-zinc-900/80 border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 text-center text-xs font-black text-zinc-400">
                  #{user.rank}
                </span>

                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-zinc-700"
                />

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-white truncate">{user.name}</h4>
                    {user.isCurrentUser && (
                      <Badge variant="emerald" size="sm">YOU</Badge>
                    )}
                    {user.badge && (
                      <span className="text-[10px] font-extrabold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                        {user.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-zinc-400">@{user.username}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs shrink-0">
                <div className="text-right">
                  <span className="font-black text-amber-400 block">{user.xp.toLocaleString()} XP</span>
                  <span className="text-[10px] text-zinc-500">{user.workoutsCompleted} workouts</span>
                </div>

                <span className="font-bold text-white px-2.5 py-1 rounded-xl bg-zinc-800 border border-zinc-700 text-xs">
                  🔥 {user.streakDays}d
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
