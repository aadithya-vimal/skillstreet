import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutGrid, Clock, CheckCircle, Flame } from 'lucide-react';

const challenges = [
  { id: 1, title: 'UI/UX Design Challenge', company: 'TechFlow', prize: '$500', deadline: '2 days left', category: 'Design' },
  { id: 2, title: 'React Performance Audit', company: 'SpeedScale', prize: '$800', deadline: '5 days left', category: 'Development' },
  { id: 3, title: 'Logo Branding for AI Startup', company: 'Nova Minds', prize: '$300', deadline: '24 hours left', category: 'Branding' },
  { id: 4, title: 'Python Automation Script', company: 'AutomateX', prize: '$450', deadline: '1 week left', category: 'Scripting' },
];

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-2">Welcome back, <span className="orange-text">{user?.name}</span>!</h1>
        <p className="text-gray-400">Here are the latest challenges and startup problems waiting for your solution.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="glass p-6 rounded-2xl border-l-4 border-orange-500">
          <div className="flex items-center space-x-3 mb-2 text-orange-400">
            <Flame size={20} />
            <span className="font-bold">Ongoing</span>
          </div>
          <span className="text-3xl font-bold">12</span>
        </div>
        <div className="glass p-6 rounded-2xl border-l-4 border-blue-500">
          <div className="flex items-center space-x-3 mb-2 text-blue-400">
            <CheckCircle size={20} />
            <span className="font-bold">Completed</span>
          </div>
          <span className="text-3xl font-bold">45</span>
        </div>
        <div className="glass p-6 rounded-2xl border-l-4 border-purple-500">
          <div className="flex items-center space-x-3 mb-2 text-purple-400">
            <LayoutGrid size={20} />
            <span className="font-bold">Earnings</span>
          </div>
          <span className="text-3xl font-bold">$1,250</span>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-8">Active Challenges</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {challenges.map((c) => (
          <div key={c.id} className="glass p-8 rounded-[2rem] hover:scale-[1.02] transition-transform cursor-pointer group">
            <div className="flex justify-between items-start mb-6">
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-gray-300 group-hover:bg-orange-600 group-hover:text-white transition">
                {c.category}
              </span>
              <span className="text-orange-400 font-bold">{c.prize}</span>
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-orange-400 transition">{c.title}</h3>
            <p className="text-gray-400 text-sm mb-6">by {c.company}</p>
            <div className="flex items-center text-gray-500 text-xs space-x-2">
              <Clock size={14} />
              <span>Deadline: {c.deadline}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
