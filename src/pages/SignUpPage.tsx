import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Dumbbell,
  Calendar,
  ChevronRight,
  Target
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { useApp } from '../context/AppContext';

export const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const { signup } = useApp();

  const [step, setStep] = useState<number>(1);
  const totalSteps = 5;

  // Onboarding Form State
  const [formData, setFormData] = useState({
    name: 'Alex Rivera',
    age: 26,
    gender: 'Male' as 'Male' | 'Female' | 'Other' | 'Prefer not to say',
    heightCm: 178,
    weightKg: 76.5,
    experienceLevel: 'Trained a little' as 'Completely new' | 'Trained a little' | 'Experienced',
    primaryGoal: 'Build muscle' as 'Build muscle' | 'Get stronger' | 'Improve fitness' | 'Lose fat' | 'Build consistency',
    daysPerWeek: 4
  });

  const nextStep = () => {
    if (step < totalSteps) setStep((s) => s + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleFinishOnboarding = () => {
    signup({
      name: formData.name,
      age: formData.age,
      gender: formData.gender,
      heightCm: formData.heightCm,
      weightKg: formData.weightKg,
      experienceLevel: formData.experienceLevel,
      primaryGoal: formData.primaryGoal,
      daysPerWeek: formData.daysPerWeek,
      isPremium: false
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col justify-center items-center px-4 py-8 relative overflow-hidden selection:bg-emerald-500 selection:text-black">
      {/* Glow */}
      <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Header back button */}
      <button
        onClick={() => (step === 1 ? navigate('/') : prevStep())}
        className="absolute top-6 left-6 flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{step === 1 ? 'Back to Home' : 'Previous Step'}</span>
      </button>

      <div className="w-full max-w-xl bg-[#151515] border border-zinc-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 space-y-6">
        {/* Progress Bar & Header */}
        <div>
          <div className="flex justify-between items-center text-xs font-bold text-zinc-400 mb-2">
            <span className="text-emerald-400">Step {step} of {totalSteps}</span>
            <span>{Math.round((step / totalSteps) * 100)}% Completed</span>
          </div>
          <ProgressBar progress={(step / totalSteps) * 100} color="emerald" height="sm" />
        </div>

        {/* STEP 1: Basic Profile */}
        {step === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-black text-white">Let's set up your profile</h2>
              <p className="text-xs text-zinc-400 mt-1">We customize your training volume based on your biometrics.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-zinc-300 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-emerald-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">Age</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-white focus:border-emerald-500 outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={formData.heightCm}
                    onChange={(e) => setFormData({ ...formData, heightCm: Number(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-emerald-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={formData.weightKg}
                    onChange={(e) => setFormData({ ...formData, weightKg: Number(e.target.value) })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>
            </div>

            <Button variant="accent" fullWidth onClick={nextStep} icon={<ArrowRight className="w-4 h-4" />}>
              Continue to Experience
            </Button>
          </div>
        )}

        {/* STEP 2: Experience */}
        {step === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-black text-white">Have you trained before?</h2>
              <p className="text-xs text-zinc-400 mt-1">This helps us pick starting weights and rest duration.</p>
            </div>

            <div className="space-y-3">
              {[
                {
                  id: 'Completely new',
                  title: "I'm completely new",
                  desc: 'Never lifted weights before or starting fresh from zero.'
                },
                {
                  id: 'Trained a little',
                  title: "I've trained a little",
                  desc: 'Know basic exercises like bench press & squats but inconsistent.'
                },
                {
                  id: 'Experienced',
                  title: 'I have experience',
                  desc: 'Regular weightlifter comfortable with heavy progressive overloading.'
                }
              ].map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => setFormData({ ...formData, experienceLevel: opt.id as any })}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    formData.experienceLevel === opt.id
                      ? 'bg-emerald-500/10 border-emerald-500 text-white'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  <div>
                    <h3 className="font-bold text-sm text-white">{opt.title}</h3>
                    <p className="text-xs text-zinc-400">{opt.desc}</p>
                  </div>
                  {formData.experienceLevel === opt.id && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                </div>
              ))}
            </div>

            <Button variant="accent" fullWidth onClick={nextStep} icon={<ArrowRight className="w-4 h-4" />}>
              Next: Select Goals
            </Button>
          </div>
        )}

        {/* STEP 3: Goals */}
        {step === 3 && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-black text-white">What is your main goal?</h2>
              <p className="text-xs text-zinc-400 mt-1">Select what matters most to your physique and mindset.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'Build muscle', label: 'Build Muscle', icon: Dumbbell },
                { id: 'Get stronger', label: 'Get Stronger', icon: Target },
                { id: 'Lose fat', label: 'Lose Fat', icon: Sparkles },
                { id: 'Build consistency', label: 'Build Consistency', icon: Calendar }
              ].map((goal) => {
                const Icon = goal.icon;
                const isSelected = formData.primaryGoal === goal.id;
                return (
                  <div
                    key={goal.id}
                    onClick={() => setFormData({ ...formData, primaryGoal: goal.id as any })}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-500 text-white font-bold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <div className={`p-2 rounded-xl ${isSelected ? 'bg-emerald-400 text-black' : 'bg-zinc-800 text-zinc-400'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold">{goal.label}</span>
                  </div>
                );
              })}
            </div>

            <Button variant="accent" fullWidth onClick={nextStep} icon={<ArrowRight className="w-4 h-4" />}>
              Next: Weekly Availability
            </Button>
          </div>
        )}

        {/* STEP 4: Days Per Week */}
        {step === 4 && (
          <div className="space-y-5 animate-fadeIn">
            <div>
              <h2 className="text-2xl font-black text-white">How many days per week can you train?</h2>
              <p className="text-xs text-zinc-400 mt-1">Realistic consistency is key to permanent long-term results.</p>
            </div>

            <div className="flex justify-around gap-2 my-6">
              {[2, 3, 4, 5, 6].map((days) => (
                <button
                  key={days}
                  onClick={() => setFormData({ ...formData, daysPerWeek: days })}
                  className={`w-14 h-16 rounded-2xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                    formData.daysPerWeek === days
                      ? 'bg-emerald-400 text-black border-emerald-400 font-black scale-105 shadow-lg shadow-emerald-500/20'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700 font-bold'
                  }`}
                >
                  <span className="text-xl">{days}</span>
                  <span className="text-[9px] uppercase font-bold">Days</span>
                </button>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300">
              <span className="font-bold text-white block mb-1">Recommended for {formData.daysPerWeek} days/week:</span>
              {formData.daysPerWeek <= 3
                ? 'Full Body Routine — Maximum muscle stimulation per workout.'
                : formData.daysPerWeek === 4
                ? 'Upper / Lower Split — Optimal balance between recovery and hyper-growth.'
                : 'Push / Pull / Legs Split — Dedicated target volume per muscle group.'}
            </div>

            <Button variant="accent" fullWidth onClick={nextStep} icon={<ArrowRight className="w-4 h-4" />}>
              Generate Training Plan
            </Button>
          </div>
        )}

        {/* STEP 5: Plan Preview */}
        {step === 5 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-2">
              <div className="inline-flex p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-1">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-2xl font-black text-white">Your Custom VOTEX Routine</h2>
              <p className="text-xs text-zinc-400">Tailored for {formData.name} • {formData.daysPerWeek} Days/Wk Split</p>
            </div>

            {/* Generated Plan Card */}
            <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Recommended Plan</span>
                  <h3 className="text-base font-black text-white">
                    {formData.daysPerWeek <= 3
                      ? '3-Day Full Body Foundation'
                      : formData.daysPerWeek === 4
                      ? '4-Day Upper / Lower Hypertrophy Split'
                      : '5-Day Push Pull Legs Power Split'}
                  </h3>
                </div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400">
                  {formData.primaryGoal}
                </span>
              </div>

              <div className="space-y-2 text-xs text-zinc-300">
                <div className="flex items-center justify-between py-1 border-b border-zinc-800/50">
                  <span>Target Focus</span>
                  <span className="font-bold text-white">{formData.primaryGoal}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-zinc-800/50">
                  <span>Weekly Commitment</span>
                  <span className="font-bold text-white">{formData.daysPerWeek} Sessions / Week</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span>Progression Method</span>
                  <span className="font-bold text-emerald-400">Adaptive Progressive Overload</span>
                </div>
              </div>
            </div>

            <Button
              variant="accent"
              size="lg"
              fullWidth
              onClick={handleFinishOnboarding}
              icon={<ChevronRight className="w-5 h-5" />}
            >
              Launch My VOTEX Dashboard
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
