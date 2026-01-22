
import React, { useState, useEffect } from 'react';
import { Chapter, MCQSession, Question } from '../types';
import { generateMockQuestions } from '../services/gemini';
import { Loader2, Timer, AlertCircle, CheckCircle, XCircle, ChevronRight, BarChart3 } from 'lucide-react';

interface MockTestsProps {
  chapters: Chapter[];
  onSessionComplete: (session: MCQSession) => void;
}

const MockTests: React.FC<MockTestsProps> = ({ chapters, onSessionComplete }) => {
  const [testState, setTestState] = useState<'selection' | 'loading' | 'active' | 'analysis'>('selection');
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(0); // seconds
  const [analysis, setAnalysis] = useState<MCQSession | null>(null);

  useEffect(() => {
    let timer: any;
    if (testState === 'active' && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && testState === 'active') {
      finishTest();
    }
    return () => clearInterval(timer);
  }, [testState, timeLeft]);

  const startTest = async () => {
    if (selectedChapters.length === 0) return;
    setTestState('loading');
    
    // Combine questions from selected chapters
    const allQs: Question[] = [];
    for (const chapterId of selectedChapters) {
      const ch = chapters.find(c => c.id === chapterId)!;
      const qs = await generateMockQuestions(ch.name, ch.subject);
      allQs.push(...qs);
    }
    
    setQuestions(allQs.sort(() => Math.random() - 0.5));
    setTimeLeft(allQs.length * 60); // 1 minute per question
    setTestState('active');
    setCurrentIdx(0);
    setAnswers({});
  };

  const finishTest = () => {
    const results = questions.reduce((acc, q, idx) => {
      if (answers[idx] === undefined) acc.skipped++;
      else if (answers[idx] === q.correctAnswerIndex) acc.correct++;
      else acc.incorrect++;
      return acc;
    }, { correct: 0, incorrect: 0, skipped: 0 });

    const session: MCQSession = {
      id: Math.random().toString(36).substr(2, 9),
      chapterId: selectedChapters.join(','),
      date: new Date().toISOString().split('T')[0],
      totalTimeSeconds: (questions.length * 60) - timeLeft,
      ...results
    };

    onSessionComplete(session);
    setAnalysis(session);
    setTestState('analysis');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (testState === 'loading') return (
    <div className="flex flex-col items-center justify-center p-20 space-y-4">
      <Loader2 className="animate-spin text-blue-600" size={48} />
      <p className="text-slate-600 font-medium">Preparing your custom Mock Test...</p>
    </div>
  );

  if (testState === 'analysis' && analysis) {
    const total = questions.length;
    const score = analysis.correct * 4 - analysis.incorrect * 1; // Standard NEET marking
    const maxScore = total * 4;

    return (
      <div className="space-y-8 pb-20">
        <div className="bg-white p-8 rounded-3xl shadow-sm border space-y-6 text-center">
          <h3 className="text-2xl font-bold">Mock Test Analysis</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-2xl">
              <div className="text-3xl font-black text-blue-600">{score}</div>
              <div className="text-xs text-blue-400 font-bold uppercase tracking-wider">Your Score</div>
            </div>
            <div className="p-4 bg-green-50 rounded-2xl">
              <div className="text-3xl font-black text-green-600">{analysis.correct}</div>
              <div className="text-xs text-green-400 font-bold uppercase tracking-wider">Correct</div>
            </div>
            <div className="p-4 bg-red-50 rounded-2xl">
              <div className="text-3xl font-black text-red-600">{analysis.incorrect}</div>
              <div className="text-xs text-red-400 font-bold uppercase tracking-wider">Wrong</div>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl">
              <div className="text-3xl font-black text-slate-600">{Math.round((analysis.correct / total) * 100)}%</div>
              <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Accuracy</div>
            </div>
          </div>
          <button 
            onClick={() => setTestState('selection')}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700"
          >
            New Test
          </button>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-bold flex items-center gap-2 px-2">
            <BarChart3 size={20} className="text-blue-600" /> Question-wise Review
          </h4>
          {questions.map((q, idx) => {
            const isCorrect = answers[idx] === q.correctAnswerIndex;
            const isSkipped = answers[idx] === undefined;
            return (
              <div key={idx} className={`bg-white p-6 rounded-2xl border ${isCorrect ? 'border-green-100' : isSkipped ? 'border-slate-100' : 'border-red-100'}`}>
                <div className="flex items-start gap-4">
                  <div className={`mt-1 p-1 rounded-full ${isCorrect ? 'text-green-500 bg-green-50' : isSkipped ? 'text-slate-300 bg-slate-50' : 'text-red-500 bg-red-50'}`}>
                    {isCorrect ? <CheckCircle size={20} /> : <XCircle size={20} />}
                  </div>
                  <div className="flex-1 space-y-4">
                    <h5 className="font-bold text-slate-800">{idx + 1}. {q.question}</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {q.options.map((opt, i) => (
                        <div key={i} className={`p-3 rounded-xl border text-sm ${
                          i === q.correctAnswerIndex ? 'bg-green-50 border-green-200 text-green-700 font-semibold' :
                          i === answers[idx] ? 'bg-red-50 border-red-200 text-red-700' : 'bg-slate-50 border-slate-100 text-slate-500'
                        }`}>
                          {String.fromCharCode(65 + i)}. {opt}
                        </div>
                      ))}
                    </div>
                    <div className="bg-blue-50/50 p-4 rounded-xl text-sm text-slate-600">
                      <span className="font-bold text-blue-700">Explanation:</span> {q.explanation}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (testState === 'active') {
    const q = questions[currentIdx];
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center bg-white p-4 rounded-2xl border shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <span className="font-bold text-slate-400">Question {currentIdx + 1}/{questions.length}</span>
            <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 transition-all" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }} />
            </div>
          </div>
          <div className={`flex items-center gap-2 font-black text-xl px-4 py-1 rounded-full ${timeLeft < 60 ? 'text-red-600 bg-red-50 animate-pulse' : 'text-blue-600 bg-blue-50'}`}>
            <Timer size={24} /> {formatTime(timeLeft)}
          </div>
          <button onClick={finishTest} className="text-red-500 font-bold hover:underline">Submit Test</button>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border space-y-8">
          <h4 className="text-xl font-bold text-slate-800 leading-relaxed">{q.question}</h4>
          <div className="grid grid-cols-1 gap-3">
            {q.options.map((opt, i) => (
              <button 
                key={i}
                onClick={() => setAnswers({ ...answers, [currentIdx]: i })}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all group ${
                  answers[currentIdx] === i 
                    ? 'border-blue-600 bg-blue-50 shadow-md' 
                    : 'border-slate-50 hover:border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black transition-colors ${
                    answers[currentIdx] === i ? 'bg-blue-600 text-white' : 'bg-white text-slate-400 group-hover:text-slate-600'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                  <span className={`font-medium ${answers[currentIdx] === i ? 'text-blue-900' : 'text-slate-600'}`}>{opt}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
           <button 
             disabled={currentIdx === 0}
             onClick={() => setCurrentIdx(prev => prev - 1)}
             className="px-8 py-3 rounded-xl font-bold text-slate-400 hover:text-slate-600 disabled:opacity-30"
           >
             Previous
           </button>
           <div className="flex gap-4">
              <button 
                onClick={() => setAnswers(prev => {
                  const n = { ...prev };
                  delete n[currentIdx];
                  return n;
                })}
                className="px-6 py-3 rounded-xl font-bold text-slate-400 hover:text-slate-600"
              >
                Clear Response
              </button>
              {currentIdx === questions.length - 1 ? (
                <button 
                  onClick={finishTest}
                  className="px-10 py-3 bg-green-600 text-white rounded-xl font-black hover:bg-green-700 shadow-lg shadow-green-100"
                >
                  Submit Final Test
                </button>
              ) : (
                <button 
                  onClick={() => setCurrentIdx(prev => prev + 1)}
                  className="px-10 py-3 bg-blue-600 text-white rounded-xl font-black hover:bg-blue-700 shadow-lg shadow-blue-100 flex items-center gap-2"
                >
                  Next <ChevronRight size={20} />
                </button>
              )}
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-black text-slate-800">Custom Mock Test</h3>
          <p className="text-slate-500">Select chapters to create a timed simulation</p>
        </div>
        
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
          {chapters.map(ch => (
            <label 
              key={ch.id} 
              className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                selectedChapters.includes(ch.id) ? 'border-blue-500 bg-blue-50/50' : 'border-slate-100 hover:border-slate-200'
              }`}
            >
              <div className="flex items-center gap-4">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  checked={selectedChapters.includes(ch.id)}
                  onChange={(e) => {
                    if (e.target.checked) setSelectedChapters([...selectedChapters, ch.id]);
                    else setSelectedChapters(selectedChapters.filter(id => id !== ch.id));
                  }}
                />
                <div>
                  <div className="font-bold text-slate-700">{ch.name}</div>
                  <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">{ch.subject} • Class {ch.class}</div>
                </div>
              </div>
              {ch.status === 'Completed' && <CheckCircle size={18} className="text-green-500" />}
            </label>
          ))}
        </div>

        <div className="bg-amber-50 p-4 rounded-2xl flex gap-3 text-amber-700 text-sm">
          <AlertCircle className="shrink-0" size={20} />
          <p>Mock tests use AI to pull high-yield questions. Each question has a 60-second limit in the final simulation.</p>
        </div>

        <button 
          disabled={selectedChapters.length === 0}
          onClick={startTest}
          className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 disabled:opacity-50 transition-all shadow-xl shadow-blue-100"
        >
          Generate Test ({selectedChapters.length} Chapters)
        </button>
      </div>
    </div>
  );
};

export default MockTests;
