import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Award, FileText } from 'lucide-react';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <div className="glass p-10 rounded-[3rem] mb-12 flex flex-col md:flex-row items-center gap-10">
        <div className="w-40 h-40 bg-orange-600/20 rounded-full flex items-center justify-center border-4 border-orange-600/50">
          <User size={80} className="text-orange-500" />
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold mb-2">{user?.name}</h1>
          <p className="text-gray-400 font-medium mb-6 uppercase tracking-widest text-sm">{user?.role} Account</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <span className="px-4 py-2 glass rounded-xl text-xs font-bold text-blue-400">#DesignMaster</span>
            <span className="px-4 py-2 glass rounded-xl text-xs font-bold text-orange-400">#ProActive</span>
            <span className="px-4 py-2 glass rounded-xl text-xs font-bold text-purple-400">#ReactDev</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <Mail size={20} className="text-orange-500" />
            <span>Account Details</span>
          </h3>
          <div className="space-y-4">
            <div>
              <span className="block text-xs text-gray-500 font-bold uppercase">Email Address</span>
              <span className="text-white">{user?.name.toLowerCase()}@skillstreet.in</span>
            </div>
            <div>
              <span className="block text-xs text-gray-500 font-bold uppercase">Member Since</span>
              <span className="text-white">March 2026</span>
            </div>
          </div>
        </div>
        <div className="glass p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <Award size={20} className="text-blue-500" />
            <span>Achievement Points</span>
          </h3>
          <div className="flex items-center gap-6">
            <span className="text-5xl font-black text-white">450</span>
            <p className="text-gray-400 text-sm">Top 10% of users in your category. Keep solving!</p>
          </div>
        </div>
      </div>

      <div className="glass p-8 rounded-3xl">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
          <FileText size={20} className="text-purple-500" />
          <span>{user?.role === 'student' ? 'My Submissions' : 'My Posted Challenges'}</span>
        </h3>
        <div className="space-y-6">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition">
              <div>
                <h4 className="font-bold">Challenge Name {i}</h4>
                <p className="text-xs text-gray-500">Submitted on: March 15, 2026</p>
              </div>
              <span className="text-green-400 font-bold text-sm">Approved</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
