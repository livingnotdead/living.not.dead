
import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { Chapter, ChapterStatus, StudyTask, MCQSession, UserStats } from '../types';
import { Flame, Trophy, CheckCircle, Clock } from 'lucide-react';

interface DashboardProps {
  chapters: Chapter[];
  tasks: StudyTask[];
  mcqSessions: MCQSession[];
  stats: UserStats;
}

const Dashboard: React.FC<DashboardProps> = ({ chapters, tasks, mcqSessions, stats }) => {
  const completionData = useMemo(() => {
    const total = chapters.length;
    const completed = chapters.filter(c => c.status === ChapterStatus.Completed).length;
    const inProgress = chapters.filter(c => c.status === ChapterStatus.InProgress).length;
    const notStarted = chapters.filter(c => c.status === ChapterStatus.NotStarted).length;

    return [
      { name: 'Completed', value: completed, color: '#10b981' },
      { name: 'In Progress', value: inProgress, color: '#f59e0b' },
      { name: 'Not Started', value: notStarted, color: '#ef4444' },
    ];
  }, [chapters]);

  const studyHoursData = useMemo(() => {
    return Object.entries(stats.dailyStudyHours).slice(-7).map(([date, hours]) => ({
      date: date.split('-').slice(1).join('/'),
      hours
    }));
  }, [stats]);

  const accuracyTrend = useMemo(() => {
    return mcqSessions.slice(-10).map(s => {
      const total = s.correct + s.incorrect + s.skipped;
      const acc = total > 0 ? (s.correct / total) * 100 : 0;
      return {
        date: s.date.split('-').slice(1).join('/'),
        accuracy: Math.round(acc)
      };
    });
  }, [mcqSessions]);

  const totalStudyTime = useMemo(() => {
    // Explicitly cast Object.values to number[] to fix Operator '+' cannot be applied to types 'unknown' and 'unknown'
    return (Object.values(stats.dailyStudyHours) as number[]).reduce((a, b) => a + b, 0);
  }, [stats]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
            <Flame size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Study Streak</p>
            <h3 className="text-2xl font-bold">{stats.streak} Days</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Total Hours</p>
            <h3 className="text-2xl font-bold">{totalStudyTime} Hrs</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-xl">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Syllabus Done</p>
            <h3 className="text-2xl font-bold">
              {Math.round((chapters.filter(c => c.status === ChapterStatus.Completed).length / chapters.length) * 100)}%
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Avg Accuracy</p>
            <h3 className="text-2xl font-bold">
              {mcqSessions.length > 0 ? Math.round(mcqSessions.reduce((acc, s) => acc + (s.correct/(s.correct+s.incorrect+s.skipped||1)), 0) / mcqSessions.length * 100) : 0}%
            </h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Syllabus Completion</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={completionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {completionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {completionData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-slate-600">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Study Consistency (7 Days)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studyHoursData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hours" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
          <h3 className="text-lg font-bold mb-6">Accuracy Trend (%)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={accuracyTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="accuracy" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
