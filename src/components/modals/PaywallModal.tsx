import React, { useState } from 'react';
import { Check, Zap, Sparkles, ShieldCheck } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';

export const PaywallModal: React.FC = () => {
  const { paywallState, closePaywall, updateUser } = useApp();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubscribe = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      updateUser({ isPremium: true });
      setTimeout(() => {
        setIsSuccess(false);
        closePaywall();
      }, 1500);
    }, 1200);
  };

  const features = [
    'AI-customized progressive overload plans',
    'Full personalized nutrition & macros engine',
    'Unlimited exercise video library & form guides',
    'Advanced strength & weight analytics charts',
    'Streak freeze protection & streak badges',
    'Priority leaderboard ranking & community badges'
  ];

  return (
    <Modal isOpen={paywallState.isOpen} onClose={closePaywall} maxWidth="lg">
      <div className="text-center py-2">
        <div className="inline-flex p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
          <Sparkles className="w-8 h-8 animate-pulse" />
        </div>

        <h2 className="text-2xl font-black text-white tracking-tight mb-2">
          {paywallState.featureTitle || 'Unlock Your Full Potential'}
        </h2>
        <p className="text-xs text-zinc-400 max-w-sm mx-auto mb-6 leading-relaxed">
          {paywallState.featureDescription ||
            'Supercharge your fitness journey with VOTEX Premium. Science-backed progression tools designed for real results.'}
        </p>

        {/* Toggle Billing */}
        <div className="flex items-center justify-center gap-3 p-1.5 bg-zinc-900 border border-zinc-800 rounded-xl max-w-xs mx-auto mb-6">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
              billingCycle === 'monthly' ? 'bg-zinc-800 text-white shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Monthly ($10/mo)
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all relative ${
              billingCycle === 'yearly' ? 'bg-emerald-400 text-black shadow' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Yearly ($100/yr)
            <span className="absolute -top-2.5 -right-2 text-[9px] bg-amber-400 text-black font-extrabold px-1.5 py-0.2 rounded-full shadow">
              SAVE $20
            </span>
          </button>
        </div>

        {/* Features list */}
        <div className="bg-zinc-900/80 border border-zinc-800/80 rounded-2xl p-4 mb-6 text-left space-y-2.5">
          {features.map((feat, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs text-zinc-200">
              <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5" />
              </div>
              <span>{feat}</span>
            </div>
          ))}
        </div>

        {/* Checkout CTA */}
        {isSuccess ? (
          <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold text-sm flex items-center justify-center gap-2 animate-bounce">
            <ShieldCheck className="w-5 h-5" />
            <span>Welcome to VOTEX Premium! 🎉</span>
          </div>
        ) : (
          <Button
            variant="accent"
            size="lg"
            fullWidth
            isLoading={isProcessing}
            onClick={handleSubscribe}
            icon={<Zap className="w-4 h-4" />}
          >
            {billingCycle === 'yearly' ? 'Upgrade for $100 / Year' : 'Upgrade for $10 / Month'}
          </Button>
        )}

        <p className="text-[10px] text-zinc-500 mt-3">
          Cancel anytime with 1-click from your settings. No hidden fees.
        </p>
      </div>
    </Modal>
  );
};
