import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Flame,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Dumbbell,
  Trophy,
  LineChart,
  Apple,
  Users,
  Sparkles
} from 'lucide-react';
import { Button } from '../components/common/Button';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'Is VOTEX suitable for complete gym beginners?',
      a: 'Absolutely! VOTEX is built specifically to make weightlifting accessible. Every exercise features HD form video guides, step-by-step instructions, and automatic weight recommendations based on your experience level.'
    },
    {
      q: 'Do I need a paid subscription to train?',
      a: 'No! The core workout logger, basic exercise library, and streak tracking are completely free forever. VOTEX Premium unlocks AI meal plans, unlimited exercise history, and advanced analytics.'
    },
    {
      q: 'How does the streak system work?',
      a: 'Complete at least 1 workout every week to build your consistency streak. The app includes a monthly visual calendar and streak freeze protections for rest days.'
    },
    {
      q: 'Can I track both metric (kg) and imperial (lbs) units?',
      a: 'Yes, you can toggle between kg/lbs anytime in your Settings page with instant automatic conversion across all your logs.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans overflow-x-hidden selection:bg-emerald-500 selection:text-black">
      {/* Landing Navigation Header */}
      <header className="border-b border-zinc-800/80 sticky top-0 bg-[#0A0A0A]/90 backdrop-blur-md z-40 px-6 lg:px-12 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-black text-2xl shadow-lg shadow-emerald-500/20">
            V
          </div>
          <span className="font-black text-2xl tracking-wider text-white">VOTEX</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-400">
          <a href="#why-votex" className="hover:text-white transition-colors">Why VOTEX</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={() => navigate('/login')}>
            Sign In
          </Button>
          <Button variant="accent" onClick={() => navigate('/signup')} icon={<ArrowRight className="w-4 h-4" />}>
            Start Training
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 lg:pt-20 pb-16 px-6 lg:px-12 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Next-Gen Fitness & Progression Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.08] text-white">
            Your Training. <br />
            Your Progress. <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Your Transformation.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
            VOTEX eliminates workout confusion. Follow structured progressive overload routines, track sets & weights effortlessly, build daily consistency streaks, and level up your body with precision.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <Button
              variant="accent"
              size="lg"
              onClick={() => navigate('/signup')}
              icon={<Zap className="w-5 h-5 fill-black" />}
            >
              Start Training Free
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/dashboard')}
              icon={<Dumbbell className="w-5 h-5" />}
            >
              Explore Live App
            </Button>
          </div>

          <div className="pt-6 flex items-center gap-6 text-xs text-zinc-400 font-medium border-t border-zinc-800/80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Beginner Friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Streak Protection</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>No Credit Card Required</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 blur-3xl rounded-full" />
          <div className="relative bg-[#151515] border border-zinc-800 rounded-3xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold text-white">Day 3 — Chest & Triceps</span>
              </div>
              <span className="text-xs font-bold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10">
                55 min
              </span>
            </div>

            {/* Exercise preview rows */}
            {[
              { name: 'Barbell Bench Press', sets: '4 Sets × 10 Reps', weight: '65 kg', status: 'Completed' },
              { name: 'Incline Dumbbell Press', sets: '3 Sets × 12 Reps', weight: '22 kg', status: 'Completed' },
              { name: 'Tricep Rope Pushdown', sets: '3 Sets × 15 Reps', weight: '25 kg', status: 'Active' }
            ].map((ex, idx) => (
              <div key={idx} className="flex justify-between items-center bg-zinc-900/90 p-3 rounded-xl border border-zinc-800/80">
                <div>
                  <span className="text-xs font-bold text-white block">{ex.name}</span>
                  <span className="text-[11px] text-zinc-400">{ex.sets}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-emerald-400 block">{ex.weight}</span>
                  <span className="text-[10px] text-zinc-500">{ex.status}</span>
                </div>
              </div>
            ))}

            {/* Streak Snippet */}
            <div className="p-3 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Flame className="w-5 h-5 text-amber-400 fill-amber-400" />
                <div>
                  <span className="text-xs font-bold text-white block">12-Day Consistency Streak</span>
                  <span className="text-[10px] text-zinc-400">86% weekly completion rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section: Why VOTEX */}
      <section id="why-votex" className="py-20 px-6 lg:px-12 bg-zinc-950/80 border-y border-zinc-800/80">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400">Why Choose VOTEX</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Engineered for Consistent Muscle & Strength Growth
            </h3>
            <p className="text-sm text-zinc-400">
              Designed for serious lifters and beginners who want clarity without bloated SaaS fluff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Dumbbell,
                title: 'Structured Workouts',
                desc: 'Pre-designed routines for Push/Pull/Legs, Upper/Lower, and Beginner Full Body split.'
              },
              {
                icon: LineChart,
                title: 'Progressive Overload',
                desc: 'Automatic PR tracking, total volume progression charts, and body weight analytics.'
              },
              {
                icon: Flame,
                title: 'Gamified Streaks',
                desc: 'Build unstoppable momentum with visual monthly workout streak calendars and badges.'
              },
              {
                icon: Apple,
                title: 'Smart Nutrition',
                desc: 'Target calorie & macronutrient calculators tailored to your weight gain or fat loss goals.'
              }
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="bg-[#151515] border border-zinc-800 p-6 rounded-2xl space-y-3 hover:border-zinc-700 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white">{card.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400">Simple Process</h2>
          <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            How VOTEX Transforms Your Training
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Personalized Onboarding',
              desc: 'Select your experience level, weekly availability (2-6 days), and primary muscle goal.'
            },
            {
              step: '02',
              title: 'Log Workouts In Realtime',
              desc: 'Follow clear sets, reps, and rest timers. Mark completed sets with 1-click simplicity.'
            },
            {
              step: '03',
              title: 'Watch Your Numbers Skyrocket',
              desc: 'Celebrate PR breakthroughs, level up on global leaderboards, and see visible results.'
            }
          ].map((item, idx) => (
            <div key={idx} className="relative bg-[#151515] border border-zinc-800 p-8 rounded-3xl space-y-4">
              <span className="text-4xl font-black text-emerald-500/20">{item.step}</span>
              <h4 className="text-lg font-bold text-white">{item.title}</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 lg:px-12 bg-zinc-950/80 border-t border-zinc-800/80">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-emerald-400">Flexible Pricing</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-white">Invest in Your Health</h3>
            <p className="text-sm text-zinc-400">Start free today, upgrade when you want advanced nutrition and AI tools.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free Tier */}
            <div className="bg-[#151515] border border-zinc-800 p-8 rounded-3xl text-left space-y-6">
              <div>
                <h4 className="text-lg font-bold text-white">VOTEX Starter</h4>
                <div className="text-3xl font-black text-white mt-2">$0 <span className="text-xs font-normal text-zinc-400">/ forever</span></div>
              </div>
              <ul className="space-y-3 text-xs text-zinc-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Full exercise video library</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Workout logging & rest timers</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Basic streak calendar</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Global leaderboards access</li>
              </ul>
              <Button variant="outline" fullWidth onClick={() => navigate('/signup')}>
                Get Started Free
              </Button>
            </div>

            {/* Premium Tier */}
            <div className="bg-gradient-to-b from-zinc-900 to-[#151515] border-2 border-emerald-500/40 p-8 rounded-3xl text-left space-y-6 relative shadow-xl shadow-emerald-500/10">
              <span className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-emerald-400 text-black text-xs font-black uppercase tracking-wider">
                Most Popular
              </span>
              <div>
                <h4 className="text-lg font-bold text-white">VOTEX Pro</h4>
                <div className="text-3xl font-black text-white mt-2">$10 <span className="text-xs font-normal text-zinc-400">/ month or $100 / year</span></div>
              </div>
              <ul className="space-y-3 text-xs text-zinc-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Everything in Starter</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Personalized AI Meal & Macro plans</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Advanced strength analytics & charts</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Streak freeze protection</li>
              </ul>
              <Button variant="accent" fullWidth onClick={() => navigate('/signup')}>
                Start Pro Trial
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-20 px-6 lg:px-12 max-w-4xl mx-auto w-full">
        <h3 className="text-3xl font-black text-white text-center mb-10">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-[#151515] border border-zinc-800 rounded-2xl overflow-hidden">
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full px-6 py-4 text-left font-bold text-sm text-white flex justify-between items-center hover:bg-zinc-800/50 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 text-xs text-zinc-400 leading-relaxed border-t border-zinc-800/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-12 px-6 lg:px-12 bg-[#0A0A0A] text-xs text-zinc-500 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-emerald-400 flex items-center justify-center font-black text-black text-sm">
              V
            </div>
            <span className="font-bold text-white text-sm">VOTEX Fitness Tech</span>
          </div>
          <p>© 2026 VOTEX Inc. All rights reserved. Premium Modern Workout Companion.</p>
        </div>
      </footer>
    </div>
  );
};
