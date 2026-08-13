import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Trash2, Check, User, Lock, Globe } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { useApp } from '../context/AppContext';

export const SettingsPage: React.FC = () => {
  const { user, updateUser, logout } = useApp();

  const [unit, setUnit] = useState<'kg' | 'lbs'>(user.unit || 'kg');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [language, setLanguage] = useState('English');
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSaveSettings = () => {
    updateUser({ unit });
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2000);
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset your local workout history? This action cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <SettingsIcon className="w-6 h-6 text-emerald-400" />
            Account & Application Settings
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage your account preferences, measurement units, and security parameters.
          </p>
        </div>

        {savedMessage && (
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20 flex items-center gap-1.5">
            <Check className="w-4 h-4" /> Settings Saved!
          </span>
        )}
      </div>

      {/* ACCOUNT SECTION */}
      <Card className="space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-zinc-800 pb-3">
          <User className="w-4 h-4 text-emerald-400" />
          Account Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-zinc-400 mb-1">Account Email</label>
            <input
              type="email"
              disabled
              value={user.email}
              className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-3 py-2 text-zinc-400 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block font-bold text-zinc-400 mb-1">Password</label>
            <input
              type="password"
              disabled
              value="••••••••••••"
              className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-3 py-2 text-zinc-400 cursor-not-allowed"
            />
          </div>
        </div>
      </Card>

      {/* PREFERENCES SECTION */}
      <Card className="space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-zinc-800 pb-3">
          <Globe className="w-4 h-4 text-cyan-400" />
          Display & Measurement Preferences
        </h3>

        <div className="space-y-4 text-xs">
          {/* Units */}
          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold text-white block">Weight Units</span>
              <span className="text-zinc-400">Choose metric (kg) or imperial (lbs) units.</span>
            </div>

            <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800">
              <button
                onClick={() => setUnit('kg')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  unit === 'kg' ? 'bg-emerald-400 text-black' : 'text-zinc-400'
                }`}
              >
                KG
              </button>
              <button
                onClick={() => setUnit('lbs')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  unit === 'lbs' ? 'bg-emerald-400 text-black' : 'text-zinc-400'
                }`}
              >
                LBS
              </button>
            </div>
          </div>

          {/* Notifications Toggle */}
          <div className="flex items-center justify-between border-t border-zinc-800 pt-3">
            <div>
              <span className="font-bold text-white block">Streak & Workout Reminders</span>
              <span className="text-zinc-400">Receive daily reminders before scheduled workout sessions.</span>
            </div>

            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="w-5 h-5 rounded bg-zinc-900 border-zinc-700 text-emerald-500 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="pt-2">
          <Button variant="accent" size="sm" onClick={handleSaveSettings}>
            Save Preferences
          </Button>
        </div>
      </Card>

      {/* DANGER ZONE */}
      <Card className="space-y-4 border-rose-500/30 bg-rose-500/5">
        <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2 border-b border-rose-500/20 pb-3">
          <Trash2 className="w-4 h-4" />
          Danger Zone
        </h3>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <span className="font-bold text-white block">Reset Local Data & History</span>
            <span className="text-zinc-400">Clear all local workout logs and restore initial state.</span>
          </div>

          <Button variant="danger" size="sm" onClick={handleResetData}>
            Reset Data
          </Button>
        </div>
      </Card>
    </div>
  );
};
