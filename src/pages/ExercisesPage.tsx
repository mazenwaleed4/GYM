import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Filter, Dumbbell, BookOpen, Eye, Plus } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { MOCK_EXERCISES } from '../data/mockData';
import { MuscleGroup, Equipment, Difficulty, Exercise } from '../types';
import { useApp } from '../context/AppContext';

export const ExercisesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | 'All'>('All');
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | 'All'>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'All'>('All');

  const { setSelectedExerciseDetail } = useApp();

  const muscleGroups: (MuscleGroup | 'All')[] = ['All', 'Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core'];
  const equipments: (Equipment | 'All')[] = ['All', 'Barbell', 'Dumbbell', 'Cable', 'Bodyweight'];
  const difficulties: (Difficulty | 'All')[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredExercises = useMemo(() => {
    return MOCK_EXERCISES.filter((ex) => {
      const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase()) || ex.muscleGroup.toLowerCase().includes(search.toLowerCase());
      const matchesMuscle = selectedMuscle === 'All' || ex.muscleGroup === selectedMuscle;
      const matchesEquipment = selectedEquipment === 'All' || ex.equipment === selectedEquipment;
      const matchesDifficulty = selectedDifficulty === 'All' || ex.difficulty === selectedDifficulty;
      return matchesSearch && matchesMuscle && matchesEquipment && matchesDifficulty;
    });
  }, [search, selectedMuscle, selectedEquipment, selectedDifficulty]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-emerald-400" />
            Exercise Database
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Browse {MOCK_EXERCISES.length}+ HD exercise guides with form tips and execution instructions.
          </p>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-[#151515] border border-zinc-800 p-4 rounded-2xl space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search exercise name or muscle group..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>

        {/* Filter Chips */}
        <div className="space-y-3 pt-1">
          {/* Muscle Groups */}
          <div>
            <span className="text-[10px] uppercase font-bold text-zinc-500 block mb-1.5">Muscle Group</span>
            <div className="flex flex-wrap gap-1.5">
              {muscleGroups.map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMuscle(m)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedMuscle === m
                      ? 'bg-emerald-400 text-black font-bold'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Equipment & Difficulty Dropdowns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-500 block mb-1">Equipment</span>
              <select
                value={selectedEquipment}
                onChange={(e) => setSelectedEquipment(e.target.value as any)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-white outline-none focus:border-emerald-500"
              >
                {equipments.map((eq) => (
                  <option key={eq} value={eq}>{eq}</option>
                ))}
              </select>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-500 block mb-1">Difficulty</span>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value as any)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-2.5 py-1.5 text-xs text-white outline-none focus:border-emerald-500"
              >
                {difficulties.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Exercises Grid */}
      {filteredExercises.length === 0 ? (
        <div className="bg-[#151515] border border-zinc-800 rounded-2xl p-12 text-center space-y-3">
          <Dumbbell className="w-10 h-10 text-zinc-600 mx-auto" />
          <h3 className="text-base font-bold text-white">No exercises found</h3>
          <p className="text-xs text-zinc-400 max-w-sm mx-auto">
            Try adjusting your search criteria or clearing filters.
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setSearch('');
              setSelectedMuscle('All');
              setSelectedEquipment('All');
              setSelectedDifficulty('All');
            }}
          >
            Reset All Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredExercises.map((ex) => (
            <Card
              key={ex.id}
              hoverEffect
              onClick={() => setSelectedExerciseDetail(ex)}
              className="flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                {/* Image */}
                <div className="relative h-40 rounded-xl overflow-hidden border border-zinc-800">
                  <img
                    src={ex.imageUrl}
                    alt={ex.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 flex gap-1">
                    <Badge variant="emerald">{ex.muscleGroup}</Badge>
                  </div>
                  <div className="absolute top-2 right-2">
                    <Badge variant="gray">{ex.equipment}</Badge>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {ex.name}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
                    {ex.instructions[0]}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80 text-xs text-zinc-400">
                <span>Recommended: {ex.defaultSets} × {ex.defaultReps}</span>
                <span className="text-emerald-400 font-bold group-hover:underline flex items-center gap-1">
                  View Guide <Eye className="w-3.5 h-3.5" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
