
import React from 'react';
import { Chapter, ChapterStatus } from '../types';
import { RotateCcw, Calendar, CheckCircle } from 'lucide-react';

interface RevisionSchedulerProps {
  chapters: Chapter[];
  setChapters: React.Dispatch<React.SetStateAction<Chapter[]>>;
}

const RevisionScheduler: React.FC<RevisionSchedulerProps> = ({ chapters, setChapters }) => {
  const getNextRevisionDate = (lastDate: string, revisions: number) => {
    const date = new Date(lastDate);
    // Spaced Repetition Intervals: 1 day, 7 days, 30 days
    const intervals = [1, 7, 30, 90];
    const interval = intervals[Math.min(revisions, intervals.length - 1)];
    date.setDate(date.getDate() + interval);
    return date.toISOString().split('T')[0];
  };

  const markRevised = (id: string) => {
    setChapters(prev => prev.map(c => {
      if (c.id === id) {
        const now = new Date().toISOString().split('T')[0];
        const nextRev = getNextRevisionDate(now, c.revisions + 1);
        return { 
          ...c, 
          revisions: c.revisions + 1, 
          lastRevisionDate: now,
          nextRevisionDate: nextRev
        };
      }
      return c;
    }));
  };

  const completedChapters = chapters.filter(c => c.status === ChapterStatus.Completed);
  const dueRevision = completedChapters.filter(c => {
     if (!c.nextRevisionDate) return true;
     return new Date(c.nextRevisionDate) <= new Date();
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
          <RotateCcw size={20} className="text-blue-600" /> Spaced Repetition Queue
        </h3>
        <p className="text-slate-500 text-sm mb-6">Based on memory science, we've scheduled your revisions to ensure maximum retention.</p>
        
        <div className="space-y-4">
          {dueRevision.length === 0 ? (
            <div className="text-center p-8 bg-slate-50 rounded-xl border border-dashed text-slate-400">
              Nothing due for revision today. Complete more chapters to populate this list!
            </div>
          ) : (
            dueRevision.map(c => (
              <div key={c.id} className="flex items-center justify-between p-4 bg-white border border-blue-50 rounded-xl hover:shadow-md transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    {c.revisions}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{c.name}</h4>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar size={12} /> Last: {c.lastRevisionDate || 'First Completion'}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => markRevised(c.id)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold opacity-90 hover:opacity-100 flex items-center gap-2"
                >
                  <CheckCircle size={16} /> Mark Revised
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold mb-4">Upcoming Revisions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {completedChapters.filter(c => !dueRevision.includes(c)).slice(0, 6).map(c => (
            <div key={c.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
               <h5 className="font-bold text-slate-700 text-sm truncate">{c.name}</h5>
               <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">Due on {c.nextRevisionDate}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RevisionScheduler;
