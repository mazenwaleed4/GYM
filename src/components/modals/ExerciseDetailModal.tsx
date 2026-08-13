import React from 'react';
import { Plus, Dumbbell, AlertTriangle, Lightbulb, Target } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { useApp } from '../../context/AppContext';

export const ExerciseDetailModal: React.FC = () => {
  const { selectedExerciseDetail, setSelectedExerciseDetail, activeWorkout, addExerciseToActiveWorkout } = useApp();

  if (!selectedExerciseDetail) return null;

  const ex = selectedExerciseDetail;

  const handleAddToWorkout = () => {
    if (activeWorkout) {
      addExerciseToActiveWorkout(ex);
      setSelectedExerciseDetail(null);
    } else {
      setSelectedExerciseDetail(null);
    }
  };

  return (
    <Modal isOpen={!!selectedExerciseDetail} onClose={() => setSelectedExerciseDetail(null)} maxWidth="xl">
      <div className="space-y-5 max-h-[80vh] overflow-y-auto pr-1">
        {/* Cover Image */}
        <div className="relative h-48 sm:h-56 rounded-2xl overflow-hidden border border-zinc-800">
          <img src={ex.imageUrl} alt={ex.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex justify-between items-end">
            <div>
              <div className="flex gap-2 mb-1">
                <Badge variant="emerald">{ex.muscleGroup}</Badge>
                <Badge variant="gray">{ex.equipment}</Badge>
                <Badge variant="purple">{ex.difficulty}</Badge>
              </div>
              <h2 className="text-xl font-black text-white">{ex.name}</h2>
            </div>
          </div>
        </div>

        {/* Target Muscles & Equipment */}
        <div className="grid grid-cols-2 gap-3 text-xs bg-zinc-900/80 p-3 rounded-xl border border-zinc-800">
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase font-bold">Primary Target</span>
            <span className="font-semibold text-white">{ex.muscleGroup}</span>
          </div>
          <div>
            <span className="text-zinc-500 block text-[10px] uppercase font-bold">Recommended Sets x Reps</span>
            <span className="font-semibold text-emerald-400">{ex.defaultSets} Sets × {ex.defaultReps}</span>
          </div>
        </div>

        {/* Step-by-step instructions */}
        <div>
          <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Target className="w-4 h-4 text-emerald-400" />
            Execution Guide
          </h3>
          <ol className="space-y-2 text-xs text-zinc-300 list-decimal list-inside bg-zinc-900/50 p-3 rounded-xl border border-zinc-800">
            {ex.instructions.map((step, idx) => (
              <li key={idx} className="leading-relaxed pl-1">
                <span className="text-zinc-200">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Pro Tips */}
        {ex.tips && ex.tips.length > 0 && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl text-xs text-emerald-300">
            <div className="font-bold flex items-center gap-1.5 mb-1 text-emerald-400">
              <Lightbulb className="w-4 h-4" />
              Pro Form Tip
            </div>
            <ul className="list-disc list-inside space-y-1 text-zinc-300">
              {ex.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Common Mistakes */}
        {ex.commonMistakes && ex.commonMistakes.length > 0 && (
          <div className="bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl text-xs text-rose-300">
            <div className="font-bold flex items-center gap-1.5 mb-1 text-rose-400">
              <AlertTriangle className="w-4 h-4" />
              Mistakes to Avoid
            </div>
            <ul className="list-disc list-inside space-y-1 text-zinc-300">
              {ex.commonMistakes.map((m, idx) => (
                <li key={idx}>{m}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2">
          {activeWorkout ? (
            <Button
              variant="accent"
              fullWidth
              onClick={handleAddToWorkout}
              icon={<Plus className="w-4 h-4" />}
            >
              Add to Current Workout
            </Button>
          ) : (
            <Button
              variant="secondary"
              fullWidth
              onClick={() => setSelectedExerciseDetail(null)}
            >
              Close
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
