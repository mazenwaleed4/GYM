import React, { useState } from 'react';
import { Check, ShieldCheck, Zap, Sparkles, CreditCard } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { useApp } from '../context/AppContext';

export const PricingPage: React.FC = () => {
  const { user, updateUser } = useApp();
  const [cycle, setCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      updateUser({ isPremium: true });
    }, 1000);
  };

  const features = [
    'Full structured workout splits (Push/Pull/Legs, Upper/Lower)',
    '100+ Exercise library with HD form video tutorials',
    'Interactive set & rest timer workout logger',
    'Streak system with monthly calendar tracking',
    'Global & Friends leaderboards & XP badges',
    'Personalized AI nutrition & macronutrient plans',
    'Advanced strength & total volume progress analytics',
    'Unlimited workout history & cloud synchronization'
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-fadeIn">
      {/* Header */}
      <div className="text-center space-y-3">
        <Badge variant="emerald" icon={<Sparkles className="w-3.5 h-3.5" />}>
          VOTEX PREMIUM MEMBERSHIP
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Level Up Your Training Results
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
          Choose a plan that fits your goals. Unlock AI nutrition plans, advanced strength analytics, and streak protection.
        </p>

        {/* Toggle Billing */}
        <div className="inline-flex items-center p-1.5 bg-[#151515] border border-zinc-800 rounded-2xl gap-2 mt-4">
          <button
            onClick={() => setCycle('monthly')}
            className={`px-5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              cycle === 'monthly' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Monthly ($10/mo)
          </button>
          <button
            onClick={() => setCycle('yearly')}
            className={`px-5 py-2 text-xs font-bold rounded-xl transition-all relative cursor-pointer ${
              cycle === 'yearly' ? 'bg-emerald-400 text-black shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Yearly ($100/yr)
            <span className="absolute -top-2.5 -right-2 text-[9px] bg-amber-400 text-black font-extrabold px-1.5 py-0.2 rounded-full">
              SAVE $20
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* Starter Free Card */}
        <Card className="p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Free Forever</span>
              <h3 className="text-2xl font-black text-white mt-1">VOTEX Starter</h3>
              <div className="text-3xl font-black text-white mt-2">
                $0 <span className="text-xs font-normal text-zinc-400">/ forever</span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-zinc-800 text-xs text-zinc-300">
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Full exercise video guides library</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Basic workout logger & rest timer</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Streak system calendar</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Global leaderboard access</span>
              </div>
            </div>
          </div>

          <Button variant="outline" fullWidth disabled>
            {user.isPremium ? 'Free Tier Included' : 'Current Plan'}
          </Button>
        </Card>

        {/* Pro Plan Card */}
        <Card className="p-8 flex flex-col justify-between space-y-6 bg-gradient-to-b from-zinc-900 to-[#151515] border-2 border-emerald-500/50 relative shadow-2xl shadow-emerald-500/10">
          <span className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-emerald-400 text-black text-xs font-black uppercase tracking-wider">
            RECOMMENDED
          </span>

          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">All-Access Pass</span>
              <h3 className="text-2xl font-black text-white mt-1">VOTEX Pro</h3>
              <div className="text-3xl font-black text-white mt-2">
                {cycle === 'yearly' ? '$100' : '$10'}{' '}
                <span className="text-xs font-normal text-zinc-400">
                  {cycle === 'yearly' ? '/ year ($8.33/mo)' : '/ month'}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-zinc-800 text-xs text-zinc-200">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {isSuccess || user.isPremium ? (
            <div className="p-3 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-bold flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span>You have VOTEX Pro Access Active!</span>
            </div>
          ) : (
            <Button
              variant="accent"
              size="lg"
              fullWidth
              isLoading={isLoading}
              onClick={handleCheckout}
              icon={<Zap className="w-4 h-4" />}
            >
              {cycle === 'yearly' ? 'Upgrade for $100 / Year' : 'Upgrade for $10 / Month'}
            </Button>
          )}
        </Card>
      </div>
    </div>
  );
};
