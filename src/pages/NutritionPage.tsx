import React, { useState } from 'react';
import { Apple, Lock, Sparkles, Plus, Droplets, Flame, Check, RefreshCw } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { useApp } from '../context/AppContext';
import { MOCK_NUTRITION } from '../data/mockData';

export const NutritionPage: React.FC = () => {
  const { user, openPaywall } = useApp();
  const [nutritionData, setNutritionData] = useState(MOCK_NUTRITION);
  const [waterGlasses, setWaterGlasses] = useState(nutritionData.waterGlasses);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAddWater = () => {
    setWaterGlasses((prev) => Math.min(prev + 1, 12));
  };

  const handleGeneratePlan = () => {
    if (!user.isPremium) {
      openPaywall('AI Meal Generator Pro', 'Generate customized meal splits mapped to your exact caloric deficit or surplus targets.');
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      alert('New AI Nutrition Plan generated and synchronized to your daily goals!');
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Apple className="w-6 h-6 text-emerald-400" />
            Macronutrient & Nutrition Engine
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Fuel your muscle recovery with calculated protein, carbs, and fat allocations.
          </p>
        </div>

        <Button
          variant="accent"
          size="sm"
          isLoading={isGenerating}
          onClick={handleGeneratePlan}
          icon={<Sparkles className="w-4 h-4" />}
        >
          Generate My Nutrition Plan
        </Button>
      </div>

      {/* Free User Lock Banner if not premium */}
      {!user.isPremium && (
        <div className="p-6 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-zinc-900 border border-emerald-500/30 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">VOTEX Premium Feature</span>
              <h3 className="text-base font-black text-white">Unlock Full AI Nutrition & Recipe Plans</h3>
              <p className="text-xs text-zinc-400">Get automatic meal recommendations tailored to your muscle growth targets.</p>
            </div>
          </div>

          <Button
            variant="accent"
            size="md"
            onClick={() => openPaywall('Unlock VOTEX Nutrition Pro')}
            icon={<Sparkles className="w-4 h-4" />}
          >
            Upgrade to Pro
          </Button>
        </div>
      )}

      {/* Daily Macro Targets Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Calories */}
        <Card className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase">Calories</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {nutritionData.consumedCalories} <span className="text-xs font-normal text-zinc-400">/ {nutritionData.targetCalories} kcal</span>
          </div>
          <ProgressBar progress={(nutritionData.consumedCalories / nutritionData.targetCalories) * 100} color="amber" height="sm" />
        </Card>

        {/* Protein */}
        <Card className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase">Protein</span>
            <Badge variant="emerald">175g Target</Badge>
          </div>
          <div className="text-2xl font-black text-emerald-400">
            {nutritionData.consumedProteinGrams}g <span className="text-xs font-normal text-zinc-400">/ {nutritionData.targetProteinGrams}g</span>
          </div>
          <ProgressBar progress={(nutritionData.consumedProteinGrams / nutritionData.targetProteinGrams) * 100} color="emerald" height="sm" />
        </Card>

        {/* Carbs */}
        <Card className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase">Carbohydrates</span>
            <Badge variant="cyan">280g Target</Badge>
          </div>
          <div className="text-2xl font-black text-cyan-400">
            {nutritionData.consumedCarbsGrams}g <span className="text-xs font-normal text-zinc-400">/ {nutritionData.targetCarbsGrams}g</span>
          </div>
          <ProgressBar progress={(nutritionData.consumedCarbsGrams / nutritionData.targetCarbsGrams) * 100} color="cyan" height="sm" />
        </Card>

        {/* Fat */}
        <Card className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase">Fats</span>
            <Badge variant="purple">75g Target</Badge>
          </div>
          <div className="text-2xl font-black text-purple-400">
            {nutritionData.consumedFatGrams}g <span className="text-xs font-normal text-zinc-400">/ {nutritionData.targetFatGrams}g</span>
          </div>
          <ProgressBar progress={(nutritionData.consumedFatGrams / nutritionData.targetFatGrams) * 100} color="purple" height="sm" />
        </Card>
      </div>

      {/* Water Intake Tracker */}
      <Card className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-gradient-to-r from-cyan-500/10 via-[#151515] to-[#151515] border-cyan-500/20">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400">
            <Droplets className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">Daily Water Intake</h3>
            <p className="text-xs text-zinc-400">
              {waterGlasses} of {nutritionData.targetWaterGlasses} glasses ({waterGlasses * 250} ml / {(nutritionData.targetWaterGlasses * 250) / 1000}L)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {Array.from({ length: nutritionData.targetWaterGlasses }).map((_, idx) => (
              <div
                key={idx}
                className={`w-3.5 h-7 rounded-md border transition-all ${
                  idx < waterGlasses ? 'bg-cyan-400 border-cyan-400' : 'bg-zinc-800 border-zinc-700'
                }`}
              />
            ))}
          </div>

          <Button variant="secondary" size="sm" onClick={handleAddWater} icon={<Plus className="w-3.5 h-3.5" />}>
            +1 Glass
          </Button>
        </div>
      </Card>

      {/* Meal Breakdown List */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-white">Daily Meal Schedule</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {nutritionData.meals.map((meal) => (
            <Card key={meal.id} className="space-y-3">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <div>
                  <Badge variant="gray">{meal.timeOfDay}</Badge>
                  <h4 className="text-sm font-bold text-white mt-1">{meal.name}</h4>
                </div>
                <span className="text-xs font-black text-amber-400">{meal.calories} kcal</span>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">{meal.foodItems}</p>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-800/80 text-[11px] text-center font-mono">
                <div className="bg-zinc-900 p-2 rounded-lg border border-zinc-800">
                  <span className="text-zinc-500 block text-[9px] uppercase font-bold">Protein</span>
                  <span className="font-bold text-emerald-400">{meal.proteinGrams}g</span>
                </div>
                <div className="bg-zinc-900 p-2 rounded-lg border border-zinc-800">
                  <span className="text-zinc-500 block text-[9px] uppercase font-bold">Carbs</span>
                  <span className="font-bold text-cyan-400">{meal.carbsGrams}g</span>
                </div>
                <div className="bg-zinc-900 p-2 rounded-lg border border-zinc-800">
                  <span className="text-zinc-500 block text-[9px] uppercase font-bold">Fat</span>
                  <span className="font-bold text-purple-400">{meal.fatGrams}g</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
