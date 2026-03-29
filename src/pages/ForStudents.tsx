import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ShieldCheck, UserCheck } from 'lucide-react';

const ForStudents: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen text-center">
      <h1 className="text-5xl md:text-7xl font-bold mb-8">Empowering <span className="orange-text">Future Talent</span></h1>
      <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-16">
        Gain real-world experience, build a proof of skills portfolio, and get hired by top startups.
      </p>

      <div className="grid md:grid-cols-3 gap-12 mb-20">
        <div className="glass p-10 rounded-3xl border border-white/5 hover:bg-white/5 transition">
          <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-blue-400">
            <Briefcase size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Real Experience</h3>
          <p className="text-gray-500">Solve actual problems faced by startups and businesses in real-time.</p>
        </div>
        <div className="glass p-10 rounded-3xl border border-white/5 hover:bg-white/5 transition">
          <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-orange-400">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Proof of Skills</h3>
          <p className="text-gray-500">Let your work speak for itself. Build a portfolio that hiring managers actually trust.</p>
        </div>
        <div className="glass p-10 rounded-3xl border border-white/5 hover:bg-white/5 transition">
          <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-purple-400">
            <UserCheck size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Direct Hiring</h3>
          <p className="text-gray-400">Skip the resumes. Get hired based on your performance in challenges.</p>
        </div>
      </div>

      <Link to="/login" className="inline-block px-12 py-5 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-2xl shadow-2xl transition transform hover:-translate-y-2">
        Join as a Student
      </Link>
    </div>
  );
};

export default ForStudents;
