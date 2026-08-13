import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';
import { PaywallModal } from '../modals/PaywallModal';
import { ExerciseDetailModal } from '../modals/ExerciseDetailModal';
import { WorkoutCompletionModal } from '../modals/WorkoutCompletionModal';

export const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col lg:flex-row font-sans selection:bg-emerald-500 selection:text-black">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
        <Navbar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>

        <BottomNav />
      </div>

      {/* Global Modals */}
      <PaywallModal />
      <ExerciseDetailModal />
      <WorkoutCompletionModal />
    </div>
  );
};
