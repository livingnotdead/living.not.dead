
import React, { useState, useEffect } from 'react';
import { Chapter, MCQSession, Question } from '../types';
import { generateMockQuestions } from '../services/gemini';
import { Loader2, CheckCircle2, XCircle, ChevronRight, Timer as TimerIcon } from 'lucide-react';

interface MCQPracticeProps {
  chapters: Chapter[];
  onSessionComplete: (session: MCQSession) => void;
}

const MCQPractice: React.FC<MCQPracticeProps> = ({ chapters, onSessionComplete }) => {
  const [selectedChapter, setSelectedChapter] = useState<string>('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);

  const startSession = async () => {
    if (!selectedChapter) return;
    setLoading(true);
    const chapter = chapters.find(c => c.id === selectedChapter)!;
    const q = await generateMockQuestions(chapter.name, chapter.subject);
    setQuestions(q);
    setLoading(false);
    setStartTime(Date.now());
    setCurrentIdx(0);
    setAnswers({});
    setIsFinished(false);
  };

  const handleAnswer = (optionIdx: number) => {
    setAnswers({ ...answers, [currentIdx]: optionIdx });
  };

  const finishSession = () => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const results = questions.reduce((acc, q, idx) => {
      if (answers[idx] === undefined) acc.skipped++;
      else if (answers[idx] === q.correctAnswerIndex) acc.correct++;
      else acc.incorrect++;
      return acc;
    }, { correct: 0, incorrect: 0, skipped: 0 });

    const session: MCQSession = {
      id: Math.random().toString(36).substr(2, 9),
      chapterId: selectedChapter,
      date: new Date().toISOString().split('T')[0],
      totalTimeSeconds: timeTaken,
      ...results
    };

    onSessionComplete(session);
    setIsFinished(true);
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-20 space-y-4">
      <Loader2 className="animate-spin text-blue-600" size={48} />
      <p className="text-slate-600 font-medium">AI is generating high-yield questions for you...</p>
    </div>
  );

  if (isFinished) {
    const correct = questions.filter((q, i) => answers[i] === q.correctAnswerIndex).length;
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border text-center space-y-6 max-w-2xl mx-auto">
        <h3 className="text-2xl font-bold">Session Summary</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-xl">
             <div className="text-green-600 font-bold text-2xl">{correct}</div>
             <div className="text-green-700 text-sm">Correct</div>
          </div>
          <div className="p-4 bg-red-50 rounded-xl">
             <div className="text-red-600 font-bold text-2xl">{questions.length - correct}</div>
             <div className="text-red-700 text-sm">Wrong</div>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl">
             <div className="text-slate-600 font-bold text-2xl">{Math.floor((Date.now() - startTime)/1000)}s</div>
             <div className="text-slate-700 text-sm">Time</div>
          </div>
        </div>
        <button 
          onClick={() => setSelectedChapter('')}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700"
        >
          Back to Selection
        </button>
      </div>
    );
  }

  if (questions.length > 0) {
    const q = questions[currentIdx];
    return (
      <div className="max-w-3xl mx-auto space-y-6 pb-20">
        <div className="flex justify-between items-center text-sm text-slate-500">
           <span>Question {currentIdx + 1} of {questions.length}</span>
           <span className="flex items-center gap-1"><TimerIcon size={14} /> Tracking time...</span>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border space-y-6">
          <h4 className="text-lg font-semibold text-slate-800">{q.question}</h4>
          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button 
                key={i}
                onClick={() => handleAnswer(i)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  answers[currentIdx] === i 
                    ? 'border-blue-600 bg-blue-50 text-blue-700' 
                    : 'border-slate-100 hover:border-slate-200 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
           <button 
             disabled={currentIdx === 0}
             onClick={() => setCurrentIdx(prev => prev - 1)}
             className="px-6 py-2 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-50"
           >
             Previous
           </button>
           {currentIdx === questions.length - 1 ? (
             <button 
               onClick={finishSession}
               className="px-8 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-100"
             >
               Finish Test
             </button>
           ) : (
             <button 
               onClick={() => setCurrentIdx(prev => prev + 1)}
               className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 flex items-center gap-2"
             >
               Next Question <ChevronRight size={18} />
             </button>
           )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border space-y-6">
      <h3 className="text-xl font-bold text-center">Start Practice Session</h3>
      <div>
        <label className="block text-sm text-slate-500 mb-2">Choose a chapter to practice</label>
        <select 
          className="w-full p-3 border rounded-xl"
          value={selectedChapter}
          onChange={e => setSelectedChapter(e.target.value)}
        >
          <option value="">Select Chapter</option>
          {chapters.map(c => <option key={c.id} value={c.id}>{c.subject} - {c.name}</option>)}
        </select>
      </div>
      <button 
        disabled={!selectedChapter}
        onClick={startSession}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-100"
      >
        Generate AI Test
      </button>
      <p className="text-xs text-slate-400 text-center">AI will pull most repeated NEET concepts for this chapter.</p>
    </div>
  );
};

export default MCQPractice;
