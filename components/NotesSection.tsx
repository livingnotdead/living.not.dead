
import React from 'react';
import { Subject } from '../types';
import { BookOpen, Zap, Beaker, FileText } from 'lucide-react';

const NOTES_DATA = {
  [Subject.Physics]: [
    { title: 'Units & Dimensions', points: ['Dimensional formulas of MLT', 'Significant figures rules', 'Error analysis formulas'] },
    { title: 'Laws of Motion', points: ['F = ma', 'Impulse = Change in Momentum', 'Static vs Kinetic friction'] },
    { title: 'Thermodynamics', points: ['1st Law: Q = U + W', 'Carnot cycle efficiency', 'CP - CV = R'] }
  ],
  [Subject.Chemistry]: [
    { title: 'Stoichiometry', points: ['Mole = Given mass / Molar mass', 'Limiting reagent identification', 'Molarity vs Molality'] },
    { title: 'Periodic Table', points: ['Atomic radii trends', 'Ionization enthalpy', 'Electronegativity (Pauling scale)'] },
    { title: 'Organic Basic', points: ['Inductive effect', 'Resonance structures', 'Hyperconjugation stability'] }
  ],
  [Subject.Biology]: [
    { title: 'Cell Biology', points: ['Prokaryotic vs Eukaryotic', 'Mitochondria: ATP production', 'Endoplasmic Reticulum types'] },
    { title: 'Plant Kingdom', points: ['Algae classifications', 'Bryophytes features', 'Pteridophytes life cycle'] }
  ]
};

const NotesSection: React.FC = () => {
  return (
    <div className="space-y-8 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(NOTES_DATA).map(([subject, topics]) => (
          <div key={subject} className="space-y-4">
            <div className={`p-4 rounded-2xl flex items-center gap-3 font-bold border ${
              subject === Subject.Physics ? 'bg-blue-50 border-blue-100 text-blue-700' :
              subject === Subject.Chemistry ? 'bg-orange-50 border-orange-100 text-orange-700' :
              'bg-green-50 border-green-100 text-green-700'
            }`}>
              {subject === Subject.Physics ? <Zap size={20} /> : subject === Subject.Chemistry ? <Beaker size={20} /> : <BookOpen size={20} />}
              {subject} Formulas & Key Points
            </div>
            
            {topics.map(topic => (
              <div key={topic.title} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                <h4 className="font-bold text-slate-800 flex items-center gap-2">
                  <FileText size={16} className="text-slate-400" /> {topic.title}
                </h4>
                <ul className="space-y-2">
                  {topic.points.map((p, i) => (
                    <li key={i} className="text-sm text-slate-500 flex items-start gap-2">
                      <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-300 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            
            <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-sm font-medium hover:bg-white hover:border-blue-300 hover:text-blue-500 transition-all">
              + Add Custom Note for {subject}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesSection;
