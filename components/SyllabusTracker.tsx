
import React from 'react';
import { Chapter, ChapterStatus, Subject } from '../types';

interface SyllabusTrackerProps {
  chapters: Chapter[];
  setChapters: React.Dispatch<React.SetStateAction<Chapter[]>>;
}

const SyllabusTracker: React.FC<SyllabusTrackerProps> = ({ chapters, setChapters }) => {
  const toggleStatus = (id: string) => {
    setChapters(prev => prev.map(c => {
      if (c.id === id) {
        const statuses = [ChapterStatus.NotStarted, ChapterStatus.InProgress, ChapterStatus.Completed];
        const nextIndex = (statuses.indexOf(c.status) + 1) % statuses.length;
        return { ...c, status: statuses[nextIndex] };
      }
      return c;
    }));
  };

  const getStatusColor = (status: ChapterStatus) => {
    switch (status) {
      case ChapterStatus.Completed: return 'bg-green-500';
      case ChapterStatus.InProgress: return 'bg-orange-500';
      default: return 'bg-red-500';
    }
  };

  const renderSubjectSection = (subj: Subject, cls: 11 | 12) => {
    const filtered = chapters.filter(c => c.subject === subj && c.class === cls);
    const completed = filtered.filter(c => c.status === ChapterStatus.Completed).length;
    
    return (
      <div key={`${subj}-${cls}`} className="bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-bold text-slate-800">{subj} - Class {cls}</h4>
          <span className="text-sm font-medium text-slate-500">{completed}/{filtered.length} Done</span>
        </div>
        <div className="space-y-2">
          {filtered.map(chapter => (
            <div 
              key={chapter.id}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group cursor-pointer"
              onClick={() => toggleStatus(chapter.id)}
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(chapter.status)}`} />
                <span className="text-sm text-slate-700 font-medium">{chapter.name}</span>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{chapter.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {renderSubjectSection(Subject.Biology, 11)}
        {renderSubjectSection(Subject.Physics, 11)}
        {renderSubjectSection(Subject.Chemistry, 11)}
        {renderSubjectSection(Subject.Biology, 12)}
        {renderSubjectSection(Subject.Physics, 12)}
        {renderSubjectSection(Subject.Chemistry, 12)}
      </div>
    </div>
  );
};

export default SyllabusTracker;
