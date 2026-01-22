
import React, { useState } from 'react';
import { MistakeEntry, Chapter } from '../types';
import { Brain, Sparkles, Plus, CheckCircle, Trash2 } from 'lucide-react';
import { getAISuggestions } from '../services/gemini';

interface MistakeNotebookProps {
  mistakes: MistakeEntry[];
  setMistakes: React.Dispatch<React.SetStateAction<MistakeEntry[]>>;
  chapters: Chapter[];
}

const MistakeNotebook: React.FC<MistakeNotebookProps> = ({ mistakes, setMistakes, chapters }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newMistake, setNewMistake] = useState<Partial<MistakeEntry>>({});
  const [aiTip, setAiTip] = useState<string>('');
  const [loadingAI, setLoadingAI] = useState(false);

  const addMistake = () => {
    if (!newMistake.concept || !newMistake.chapterId) return;
    const entry: MistakeEntry = {
      id: Math.random().toString(36).substr(2, 9),
      chapterId: newMistake.chapterId,
      concept: newMistake.concept,
      mistakeType: (newMistake.mistakeType as any) || 'Conceptual',
      notes: newMistake.notes || '',
      resolved: false
    };
    setMistakes([...mistakes, entry]);
    setShowAdd(false);
  };

  const getAIHelp = async () => {
    setLoadingAI(true);
    const weakTopics = mistakes.slice(-5).map(m => m.concept);
    const suggestion = await getAISuggestions(weakTopics);
    setAiTip(suggestion);
    setLoadingAI(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
           <Brain className="text-purple-600" />
           <h3 className="text-xl font-bold">Mistake Notebook</h3>
        </div>
        <div className="flex gap-2">
            <button 
              onClick={getAIHelp}
              className="bg-purple-100 text-purple-700 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-purple-200"
            >
              <Sparkles size={18} /> {loadingAI ? 'Analysing...' : 'AI Analysis'}
            </button>
            <button 
              onClick={() => setShowAdd(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700"
            >
              <Plus size={20} /> Add Mistake
            </button>
        </div>
      </div>

      {aiTip && (
        <div className="bg-gradient-to-r from-purple-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="font-bold flex items-center gap-2 mb-2"><Sparkles size={18} /> AI Personal Coaching</h4>
            <p className="text-purple-50 text-sm whitespace-pre-line leading-relaxed">{aiTip}</p>
          </div>
          <button onClick={() => setAiTip('')} className="absolute top-4 right-4 text-white/50 hover:text-white">✕</button>
        </div>
      )}

      {showAdd && (
        <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label className="block text-sm font-medium mb-1">Chapter</label>
               <select 
                 className="w-full p-2 border rounded-lg"
                 onChange={e => setNewMistake({...newMistake, chapterId: e.target.value})}
               >
                 <option value="">Select Chapter</option>
                 {chapters.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
               </select>
             </div>
             <div>
               <label className="block text-sm font-medium mb-1">Mistake Type</label>
               <select 
                 className="w-full p-2 border rounded-lg"
                 onChange={e => setNewMistake({...newMistake, mistakeType: e.target.value as any})}
               >
                 <option value="Conceptual">Conceptual</option>
                 <option value="Calculation">Calculation</option>
                 <option value="Silly">Silly Mistake</option>
               </select>
             </div>
             <div className="md:col-span-2">
               <label className="block text-sm font-medium mb-1">Confusing Concept / Question</label>
               <input 
                 className="w-full p-2 border rounded-lg"
                 placeholder="e.g. Bernoulli's principle calculation errors"
                 onChange={e => setNewMistake({...newMistake, concept: e.target.value})}
               />
             </div>
          </div>
          <div className="flex justify-end gap-3">
             <button onClick={() => setShowAdd(false)} className="text-slate-500">Cancel</button>
             <button onClick={addMistake} className="bg-blue-600 text-white px-6 py-2 rounded-lg">Log Mistake</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {mistakes.length === 0 ? (
          <div className="text-center p-12 text-slate-400 bg-white rounded-2xl border border-dashed">
            Your mistake notebook is empty. That's good! Keep practicing to identify weak areas.
          </div>
        ) : (
          mistakes.map(m => {
            const ch = chapters.find(c => c.id === m.chapterId);
            return (
              <div key={m.id} className={`p-5 rounded-2xl bg-white border shadow-sm flex items-center justify-between transition-all ${m.resolved ? 'opacity-60' : ''}`}>
                 <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${
                      m.mistakeType === 'Conceptual' ? 'bg-red-100 text-red-600' : 
                      m.mistakeType === 'Calculation' ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Brain size={20} />
                    </div>
                    <div>
                       <h4 className="font-bold text-slate-800">{m.concept}</h4>
                       <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{ch?.name} • {m.mistakeType}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setMistakes(prev => prev.map(item => item.id === m.id ? {...item, resolved: !item.resolved} : item))}
                      className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        m.resolved ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-green-100 hover:text-green-600'
                      }`}
                    >
                      {m.resolved ? <CheckCircle size={14} /> : null} {m.resolved ? 'Resolved' : 'Mark Fixed'}
                    </button>
                    <button 
                      onClick={() => setMistakes(prev => prev.filter(item => item.id !== m.id))}
                      className="text-slate-300 hover:text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                 </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default MistakeNotebook;
