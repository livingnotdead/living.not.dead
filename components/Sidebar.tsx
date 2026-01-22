
import React from 'react';
import { 
  LayoutDashboard, 
  CalendarRange, 
  Library, 
  Zap, 
  ClipboardCheck, 
  BookOpen, 
  RotateCw, 
  BrainCircuit, 
  Quote, 
  Timer 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'planner', label: 'Study Planner', icon: CalendarRange },
    { id: 'syllabus', label: 'Syllabus Tracker', icon: Library },
    { id: 'practice', label: 'MCQ Practice', icon: Zap },
    { id: 'mock-tests', label: 'Mock Tests', icon: ClipboardCheck },
    { id: 'weak-topics', label: 'Mistake Notebook', icon: BrainCircuit },
    { id: 'revision', label: 'Revision Scheduler', icon: RotateCw },
    { id: 'notes', label: 'Formula & Notes', icon: BookOpen },
    { id: 'motivation', label: 'Motivation', icon: Quote },
    { id: 'pomodoro', label: 'Pomodoro', icon: Timer },
  ];

  return (
    <div className="w-64 bg-white border-r h-screen sticky top-0 flex flex-col shadow-sm">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <Zap className="fill-blue-600" /> NEET Pro
        </h1>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 font-semibold' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t text-xs text-slate-400 text-center">
        Powered by AI • V1.0
      </div>
    </div>
  );
};

export default Sidebar;
