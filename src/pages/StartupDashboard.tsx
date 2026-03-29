import React from 'react';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, Users, BarChart3, FileText } from 'lucide-react';

const StartupDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <header className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Startup Dashboard: <span className="text-blue-400">{user?.name}</span></h1>
          <p className="text-gray-400">Post new challenges and hire top talent based on their performance.</p>
        </div>
        <button className="flex items-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold transition transform hover:-translate-y-1">
          <PlusCircle size={20} />
          <span>Post a Challenge</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="glass p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-blue-900/20 to-transparent">
          <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 text-blue-400">
            <Users size={24} />
          </div>
          <h3 className="text-xl font-bold mb-1">Total Submissions</h3>
          <p className="text-3xl font-bold text-white mb-2">128</p>
          <span className="text-xs text-green-400 font-bold">+12% from last week</span>
        </div>
        <div className="glass p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-orange-900/20 to-transparent">
          <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mb-6 text-orange-400">
            <FileText size={24} />
          </div>
          <h3 className="text-xl font-bold mb-1">Active Challenges</h3>
          <p className="text-3xl font-bold text-white mb-2">3</p>
          <span className="text-xs text-gray-500 font-bold">Manage your active posts</span>
        </div>
        <div className="glass p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-purple-900/20 to-transparent">
          <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mb-6 text-purple-400">
            <BarChart3 size={24} />
          </div>
          <h3 className="text-xl font-bold mb-1">Hiring Score</h3>
          <p className="text-3xl font-bold text-white mb-2">8.5</p>
          <span className="text-xs text-purple-400 font-bold">Top 5% of startups</span>
        </div>
      </div>

      <div className="glass rounded-[2rem] overflow-hidden">
        <div className="p-8 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Recent Submissions</h2>
          <button className="text-sm text-blue-400 font-bold hover:underline">View All</button>
        </div>
        <div className="p-8">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-sm">
                <th className="pb-6">Student Name</th>
                <th className="pb-6">Challenge</th>
                <th className="pb-6">Status</th>
                <th className="pb-6">Action</th>
              </tr>
            </thead>
            <tbody className="space-y-4">
              {[1, 2, 3].map((i) => (
                <tr key={i} className="group border-b border-white/5 last:border-0">
                  <td className="py-6 font-bold">Alex Johnson</td>
                  <td className="py-6 text-gray-400">UI/UX Design Challenge</td>
                  <td className="py-6">
                    <span className="px-3 py-1 bg-yellow-500/10 text-yellow-400 text-xs font-bold rounded-full">Pending</span>
                  </td>
                  <td className="py-6">
                    <button className="text-blue-400 font-bold hover:underline">View Review</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StartupDashboard;
