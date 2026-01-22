
import React, { useState } from 'react';
import { StudyTask, Subject, StudyType, Chapter, UserStats } from '../types';
import { Plus, Check, Clock, Trash2 } from 'lucide-react';

interface PlannerProps {
  tasks: StudyTask[];
  setTasks: React.Dispatch<React.SetStateAction<StudyTask[]>>;
  chapters: Chapter[];
  stats: UserStats;
  setStats: React.Dispatch<React.SetStateAction<UserStats>>;
}

const Planner: React.FC<PlannerProps> = ({ tasks, setTasks, chapters, stats, setStats }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState<Partial<StudyTask>>({
    subject: Subject.Biology,
    type: StudyType.Theory,
    plannedMinutes: 60,
    actualMinutes: 0
  });

  const today = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.date === today);

  const handleAddTask = () => {
    if (!newTask.chapterId) return;
    const task: StudyTask = {
      id: Math.random().toString(36).substr(2, 9),
      date: today,
      subject: newTask.subject as Subject,
      chapterId: newTask.chapterId,
      plannedMinutes: newTask.plannedMinutes || 60,
      actualMinutes: 0,
      type: newTask.type as StudyType,
      completed: false
    };
    setTasks([...tasks, task]);
    setShowAdd(false);
  };

  const toggleComplete = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = !t.completed;
        // Update stats if completed
        if (nextStatus) {
            const h = (t.actualMinutes || t.plannedMinutes) / 60;
            setStats(s => ({
                ...s,
                dailyStudyHours: {
                    ...s.dailyStudyHours,
                    [today]: (s.dailyStudyHours[today] || 0) + h
                }
            }));
        }
        return { ...t, completed: nextStatus };
      }
      return t;
    }));
  };

  const updateActualTime = (id: string, mins: number) => {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, actualMinutes: mins } : t));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">Today's Schedule</h3>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={20} /> Add Task
        </button>
      </div>

      {showAdd && (
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Subject</label>
              <select 
                className="w-full p-2 border rounded-lg"
                value={newTask.subject}
                onChange={e => setNewTask({...newTask, subject: e.target.value as Subject})}
              >
                {Object.values(Subject).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Chapter</label>
              <select 
                className="w-full p-2 border rounded-lg"
                onChange={e => setNewTask({...newTask, chapterId: e.target.value})}
              >
                <option value="">Select Chapter</option>
                {chapters.filter(c => c.subject === newTask.subject).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Planned (Mins)</label>
              <input 
                type="number"
                className="w-full p-2 border rounded-lg"
                value={newTask.plannedMinutes}
                onChange={e => setNewTask({...newTask, plannedMinutes: Number(e.target.value)})}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setShowAdd(false)} className="text-slate-500 hover:underline">Cancel</button>
            <button onClick={handleAddTask} className="bg-blue-600 text-white px-6 py-2 rounded-lg">Save Task</button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {todayTasks.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-2xl border border-dashed text-slate-400">
            No tasks scheduled for today. Start planning!
          </div>
        ) : (
          todayTasks.map(task => {
            const chapter = chapters.find(c => c.id === task.chapterId);
            return (
              <div key={task.id} className={`bg-white p-5 rounded-2xl shadow-sm border ${task.completed ? 'border-green-200 bg-green-50' : 'border-slate-100'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleComplete(task.id)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                        task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-slate-200 text-transparent hover:border-blue-400'
                      }`}
                    >
                      <Check size={20} className={task.completed ? 'block' : 'hidden'} />
                    </button>
                    <div>
                      <h4 className={`font-bold ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {chapter?.name}
                      </h4>
                      <div className="flex items-center gap-3 text-sm mt-1">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                          task.subject === Subject.Biology ? 'bg-green-100 text-green-700' : 
                          task.subject === Subject.Physics ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {task.subject}
                        </span>
                        <span className="text-slate-500 flex items-center gap-1">
                          <Clock size={14} /> {task.plannedMinutes}m
                        </span>
                        <span className="text-slate-500 capitalize">{task.type}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {!task.completed && (
                        <div className="flex items-center gap-2">
                           <span className="text-xs text-slate-500">Actual mins:</span>
                           <input 
                             type="number"
                             className="w-16 p-1 border rounded text-sm"
                             value={task.actualMinutes || ''}
                             onChange={(e) => updateActualTime(task.id, Number(e.target.value))}
                             placeholder="Mins"
                           />
                        </div>
                    )}
                    <button 
                      onClick={() => setTasks(prev => prev.filter(t => t.id !== task.id))}
                      className="text-slate-300 hover:text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Planner;
