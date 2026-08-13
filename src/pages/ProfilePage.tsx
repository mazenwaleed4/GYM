import React, { useState } from 'react';
import { User, Flame, Dumbbell, Clock, Trophy, Edit3, Check, Sparkles } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { useApp } from '../context/AppContext';

export const ProfilePage: React.FC = () => {
  const { user, updateUser, streak, completedWorkoutsHistory } = useApp();
  const [isEditing, setIsEditing] = useState(false);

  const [editForm, setEditForm] = useState({
    name: user.name,
    username: user.username,
    age: user.age,
    heightCm: user.heightCm,
    weightKg: user.weightKg,
    primaryGoal: user.primaryGoal,
    experienceLevel: user.experienceLevel
  });

  const handleSave = () => {
    updateUser({ ...editForm });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn">
      {/* Profile Header Banner */}
      <Card className="bg-gradient-to-r from-zinc-900 via-[#151515] to-zinc-900 border-zinc-800 p-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6 z-10 relative">
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-emerald-400 shadow-xl shrink-0"
          />

          <div className="text-center sm:text-left space-y-2 flex-1 min-w-0">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-black text-white">{user.name}</h1>
              {user.isPremium ? (
                <Badge variant="emerald" icon={<Sparkles className="w-3 h-3" />}>
                  PRO MEMBER
                </Badge>
              ) : (
                <Badge variant="gray">STARTER</Badge>
              )}
            </div>
            <p className="text-xs text-zinc-400 font-mono">@{user.username} • Joined {user.joinedDate}</p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              <Badge variant="purple">{user.primaryGoal}</Badge>
              <Badge variant="cyan">{user.experienceLevel}</Badge>
              <Badge variant="gray">{user.daysPerWeek} Days / Wk</Badge>
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            icon={isEditing ? <Check className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
          >
            {isEditing ? 'Cancel Edit' : 'Edit Profile'}
          </Button>
        </div>
      </Card>

      {/* Edit Form Drawer if editing */}
      {isEditing && (
        <Card className="space-y-4 border-emerald-500/30">
          <h3 className="text-sm font-bold text-white">Edit Profile Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">Full Name</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">Username</label>
              <input
                type="text"
                value={editForm.username}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">Age</label>
              <input
                type="number"
                value={editForm.age}
                onChange={(e) => setEditForm({ ...editForm, age: Number(e.target.value) })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 mb-1">Weight (kg)</label>
              <input
                type="number"
                value={editForm.weightKg}
                onChange={(e) => setEditForm({ ...editForm, weightKg: Number(e.target.value) })}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <Button variant="accent" size="sm" onClick={handleSave}>
            Save Changes
          </Button>
        </Card>
      )}

      {/* Stats Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <span className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Total Workouts</span>
          <span className="text-2xl font-black text-white">42</span>
        </Card>

        <Card>
          <span className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Current Streak</span>
          <span className="text-2xl font-black text-amber-400">{streak.currentStreakDays} Days</span>
        </Card>

        <Card>
          <span className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Best Streak</span>
          <span className="text-2xl font-black text-emerald-400">{streak.bestStreakDays} Days</span>
        </Card>

        <Card>
          <span className="text-[10px] text-zinc-500 font-bold uppercase block mb-1">Total Time</span>
          <span className="text-2xl font-black text-white">38.5 Hours</span>
        </Card>
      </div>

      {/* Body Biometrics & Goals */}
      <Card className="space-y-4">
        <h3 className="text-sm font-bold text-white">Body Biometrics</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
            <span className="text-zinc-500 text-[10px] uppercase font-bold block">Age</span>
            <span className="font-bold text-white text-sm">{user.age} yrs</span>
          </div>
          <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
            <span className="text-zinc-500 text-[10px] uppercase font-bold block">Height</span>
            <span className="font-bold text-white text-sm">{user.heightCm} cm</span>
          </div>
          <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
            <span className="text-zinc-500 text-[10px] uppercase font-bold block">Current Weight</span>
            <span className="font-bold text-emerald-400 text-sm">{user.weightKg} kg</span>
          </div>
          <div className="bg-zinc-900 p-3 rounded-xl border border-zinc-800">
            <span className="text-zinc-500 text-[10px] uppercase font-bold block">Target Weight</span>
            <span className="font-bold text-white text-sm">{user.targetWeightKg || 80.0} kg</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
