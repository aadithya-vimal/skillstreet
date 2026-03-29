import React from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, Search, TrendingUp } from 'lucide-react';

const ForStartups: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen text-center">
      <h1 className="text-5xl md:text-7xl font-bold mb-8">Scale with <span className="text-blue-400">Top Talent</span></h1>
      <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-16">
        Solve complex problems by outsourcing to ambitious students and hire the best performers.
      </p>

      <div className="grid md:grid-cols-3 gap-12 mb-20">
        <div className="glass p-10 rounded-3xl border border-white/5 hover:bg-white/5 transition">
          <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-blue-400">
            <Lightbulb size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Solve Problems</h3>
          <p className="text-gray-500">Get fresh perspectives and innovative solutions for your startup's biggest hurdles.</p>
        </div>
        <div className="glass p-10 rounded-3xl border border-white/5 hover:bg-white/5 transition">
          <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-orange-400">
            <Search size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Fine Talent</h3>
          <p className="text-gray-500">Discover pre-vetted talent who have already proven their value through work.</p>
        </div>
        <div className="glass p-10 rounded-3xl border border-white/5 hover:bg-white/5 transition">
          <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8 text-green-400">
            <TrendingUp size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-4">Grow Efficiently</h3>
          <p className="text-gray-400">Cost-effective scaling by leveraging the power of our global student community.</p>
        </div>
      </div>

      <Link to="/login" className="inline-block px-12 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-2xl transition transform hover:-translate-y-2">
        Join as a Startup
      </Link>
    </div>
  );
};

export default ForStartups;
