
import React, { useState } from 'react';
import { UserStats } from '../types';
import { Quote, Heart, Target } from 'lucide-react';

interface MotivationProps {
  stats: UserStats;
  setStats: React.Dispatch<React.SetStateAction<UserStats>>;
}

const QUOTES = [
  "The only place where success comes before work is in the dictionary.",
  "NEET is not just an exam, it's a test of your character and persistence.",
  "Your future patients are waiting for you. Don't let them down.",
  "One day, you will be someone's hero. Keep studying.",
  "The harder you work for something, the greater you'll feel when you achieve it."
];

const Motivation: React.FC<MotivationProps> = ({ stats, setStats }) => {
  const [editing, setEditing] = useState(false);
  const [reason, setReason] = useState(stats.whyIStarted);

  const saveReason = () => {
    setStats({ ...stats, whyIStarted: reason });
    setEditing(false);
  };

  const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="bg-white p-10 rounded-3xl shadow-sm border text-center space-y-6">
        <div className="flex justify-center">
           <Quote size={48} className="text-blue-200 fill-blue-50" />
        </div>
        <h3 className="text-2xl italic font-serif text-slate-700 leading-relaxed">
          "{randomQuote}"
        </h3>
        <p className="text-sm text-slate-400 uppercase tracking-widest font-bold">Daily Focus</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-3xl border border-red-100 shadow-sm space-y-4">
           <div className="flex items-center gap-3 text-red-600 font-bold">
              <Heart size={24} className="fill-red-600" />
              <h3>Why I Started</h3>
           </div>
           {editing ? (
             <div className="space-y-4">
               <textarea 
                 className="w-full p-4 border rounded-2xl h-32 focus:ring-2 focus:ring-red-200"
                 value={reason}
                 onChange={e => setReason(e.target.value)}
               />
               <div className="flex justify-end gap-2">
                 <button onClick={() => setEditing(false)} className="text-slate-500">Cancel</button>
                 <button onClick={saveReason} className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold">Save Vision</button>
               </div>
             </div>
           ) : (
             <div className="space-y-4">
               <p className="text-slate-700 leading-relaxed text-lg">"{stats.whyIStarted}"</p>
               <button onClick={() => setEditing(true)} className="text-red-600 text-sm font-bold hover:underline">Update My Vision</button>
             </div>
           )}
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-3xl border border-blue-100 shadow-sm space-y-4">
           <div className="flex items-center gap-3 text-blue-600 font-bold">
              <Target size={24} className="fill-blue-600" />
              <h3>The Reality Check</h3>
           </div>
           <div className="space-y-4 text-slate-700">
             <div className="flex justify-between items-center">
               <span>Study Streak</span>
               <span className="font-bold text-xl">{stats.streak} Days 🔥</span>
             </div>
             <div className="flex justify-between items-center">
               <span>Total Investment</span>
               {/* Explicitly cast Object.values to number[] to fix Operator '+' cannot be applied to types 'unknown' and 'unknown' */}
               <span className="font-bold text-xl">{Math.round((Object.values(stats.dailyStudyHours) as number[]).reduce((a, b) => a + b, 0))} Hours</span>
             </div>
             <div className="pt-4 border-t border-blue-100">
               <p className="text-sm text-blue-500 font-medium italic">"Success is the sum of small efforts, repeated day in and day out."</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Motivation;
