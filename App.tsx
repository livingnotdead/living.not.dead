
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import { 
  Chapter, StudyTask, MCQSession, MistakeEntry, UserStats, Subject, ChapterStatus, StudyType 
} from './types';
import { INITIAL_SYLLABUS } from './data/syllabus';

import Planner from './components/Planner';
import SyllabusTracker from './components/SyllabusTracker';
import MCQPractive from './components/MCQPractice';
import MockTests from './components/MockTests';
import MistakeNotebook from './components/MistakeNotebook';
import RevisionScheduler from './components/RevisionScheduler';
import Motivation from './components/Motivation';
import Pomodoro from './components/Pomodoro';
import NotesSection from './components/NotesSection';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Persistence using local storage
  const [chapters, setChapters] = useState<Chapter[]>(() => {
    const saved = localStorage.getItem('neet_chapters');
    return saved ? JSON.parse(saved) : INITIAL_SYLLABUS;
  });

  const [tasks, setTasks] = useState<StudyTask[]>(() => {
    const saved = localStorage.getItem('neet_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [mcqSessions, setMcqSessions] = useState<MCQSession[]>(() => {
    const saved = localStorage.getItem('neet_mcqs');
    return saved ? JSON.parse(saved) : [];
  });

  const [mistakes, setMistakes] = useState<MistakeEntry[]>(() => {
    const saved = localStorage.getItem('neet_mistakes');
    return saved ? JSON.parse(saved) : [];
  });

  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('neet_stats');
    return saved ? JSON.parse(saved) : {
      dailyStudyHours: { [new Date().toISOString().split('T')[0]]: 0 },
      streak: 0,
      whyIStarted: "To become a doctor and save lives."
    };
  });

  useEffect(() => {
    localStorage.setItem('neet_chapters', JSON.stringify(chapters));
    localStorage.setItem('neet_tasks', JSON.stringify(tasks));
    localStorage.setItem('neet_mcqs', JSON.stringify(mcqSessions));
    localStorage.setItem('neet_mistakes', JSON.stringify(mistakes));
    localStorage.setItem('neet_stats', JSON.stringify(stats));
  }, [chapters, tasks, mcqSessions, mistakes, stats]);

  // Content routing
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard chapters={chapters} tasks={tasks} mcqSessions={mcqSessions} stats={stats} />;
      case 'planner':
        return <Planner tasks={tasks} setTasks={setTasks} chapters={chapters} stats={stats} setStats={setStats} />;
      case 'syllabus':
        return <SyllabusTracker chapters={chapters} setChapters={setChapters} />;
      case 'practice':
        return <MCQPractive chapters={chapters} onSessionComplete={(session) => setMcqSessions(prev => [...prev, session])} />;
      case 'mock-tests':
        return <MockTests chapters={chapters} onSessionComplete={(session) => setMcqSessions(prev => [...prev, session])} />;
      case 'weak-topics':
        return <MistakeNotebook mistakes={mistakes} setMistakes={setMistakes} chapters={chapters} />;
      case 'revision':
        return <RevisionScheduler chapters={chapters} setChapters={setChapters} />;
      case 'notes':
        return <NotesSection />;
      case 'motivation':
        return <Motivation stats={stats} setStats={setStats} />;
      case 'pomodoro':
        return <Pomodoro />;
      default:
        return <div className="p-8 text-center text-slate-500">Feature under development</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-8 overflow-y-auto max-h-screen custom-scrollbar">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 capitalize">
              {activeTab.replace('-', ' ')}
            </h2>
            <p className="text-slate-500">Track your path to medical excellence</p>
          </div>
          <div className="flex gap-4">
             <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 text-sm font-medium text-slate-600">
               NEET 2025 Countdown: <span className="text-blue-600 font-bold">~120 Days</span>
             </div>
          </div>
        </header>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
