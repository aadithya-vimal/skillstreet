import React, { useEffect, useState } from 'react';
import { ArrowRight, Zap, GraduationCap, Rocket, Infinity as InfinityIcon, Users, Cpu, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const quotes = [
  { text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela" },
  { text: "The future belongs to those who learn more skills and combine them in creative ways.", author: "Robert Greene" },
  { text: "Your skills are the only capital that will never fail you.", author: "Skill Street Philosophy" },
  { text: "Bridge the gap between potential and performance.", author: "Mission Statement" },
  { text: "Learning is a treasure that will follow its owner everywhere.", author: "Chinese Proverb" },
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col bg-black">
      {/* Hero Section - 65% Navy Blue Gradient */}
      <section className="relative pt-32 pb-20 px-6 min-h-[85vh] flex items-center bg-gradient-to-b from-navy-blue via-navy-dark to-black overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full z-0 animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-block py-1.5 px-6 rounded-full border border-white/20 bg-white/5 text-white/80 text-xs font-bold uppercase tracking-widest mb-8">
            The Frontier of Learning
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight text-white">
            Navigate Your Way to <br/>
            <span className="text-skillstreet-orange">Career Mastery.</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
            Bridge the gap between theory and industry excellence. We transform potential into performance through hands-on mastery.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6">
            <button className="w-full md:w-auto px-10 py-5 bg-white text-navy-deep font-black rounded-2xl flex items-center justify-center hover:bg-gray-200 transition-all transform hover:-translate-y-1 shadow-2xl" onClick={() => navigate('/login')}>
              Explore Skills <ArrowRight size={22} className="ml-2" />
            </button>
            <button className="w-full md:w-auto px-10 py-5 glass text-white font-black rounded-2xl hover:bg-white/10 transition-all transform hover:-translate-y-1">
              Our Mission
            </button>
          </div>
        </div>
      </section>

      {/* How it Works Section - 35% White Background */}
      <section id="how-it-works" className="py-32 px-6 bg-white text-navy-deep overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase">How it <span className="text-skillstreet-orange">Works</span></h2>
            <div className="w-24 h-2 bg-skillstreet-orange mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Step 1 */}
            <div className="relative group">
              <div className="absolute -top-6 -left-6 text-9xl font-black text-gray-100 group-hover:text-orange-100 transition-colors z-0">01</div>
              <div className="relative z-10 p-8 rounded-3xl border-2 border-gray-100 bg-white hover:border-skillstreet-orange transition-all">
                <div className="w-16 h-16 bg-navy-blue/10 rounded-2xl flex items-center justify-center mb-6 text-navy-blue">
                  <Zap size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Pick a Skill</h3>
                <p className="text-gray-600 leading-relaxed font-medium">Choose from a curated set of industry-relevant skills that you want to master.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div className="absolute -top-6 -left-6 text-9xl font-black text-gray-100 group-hover:text-orange-100 transition-colors z-0">02</div>
              <div className="relative z-10 p-8 rounded-3xl border-2 border-gray-100 bg-white hover:border-skillstreet-orange transition-all">
                <div className="w-16 h-16 bg-navy-blue/10 rounded-2xl flex items-center justify-center mb-6 text-navy-blue">
                  <Cpu size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Solve Problems</h3>
                <p className="text-gray-600 leading-relaxed font-medium">Apply your skills to solve real-world problems posted by actual startups and companies.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div className="absolute -top-6 -left-6 text-9xl font-black text-gray-100 group-hover:text-orange-100 transition-colors z-0">03</div>
              <div className="relative z-10 p-8 rounded-3xl border-2 border-gray-100 bg-white hover:border-skillstreet-orange transition-all">
                <div className="w-16 h-16 bg-navy-blue/10 rounded-2xl flex items-center justify-center mb-6 text-navy-blue">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Get Hired</h3>
                <p className="text-gray-600 leading-relaxed font-medium">Demonstrate your value through your work and get hired directly by the companies you help.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why SkillStreet Section - Navy Blue Section */}
      <section id="why" className="py-32 px-6 bg-navy-deep text-white border-y border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-16">Why Choose <span className="text-skillstreet-orange">SkillStreet?</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass p-12 rounded-[2.5rem] hover:bg-white/10 transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8 text-skillstreet-orange">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Practical Learning</h3>
              <p className="text-gray-400 font-medium">No fluff, no boring theory. Only hands-on projects that build real muscle memory.</p>
            </div>
            <div className="glass p-12 rounded-[2.5rem] hover:bg-white/10 transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8 text-skillstreet-orange">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Proof of Work</h3>
              <p className="text-gray-400 font-medium">Build a portfolio of actual solutions that companies can see and verify.</p>
            </div>
            <div className="glass p-12 rounded-[2.5rem] hover:bg-white/10 transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8 text-skillstreet-orange">
                <Rocket size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Career Acceleration</h3>
              <p className="text-gray-400 font-medium">Fast-track your career by connecting with founders and leaders directly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section - Darker Navy */}
      <section className="py-40 bg-black text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-navy-blue/5 pointer-events-none"></div>
        <div className="max-w-5xl mx-auto relative z-10 transition-all duration-1000">
          <p className="text-3xl md:text-5xl font-light italic text-white mb-12 leading-relaxed">
            "{quotes[quoteIndex].text}"
          </p>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-[1px] bg-skillstreet-orange"></div>
            <span className="text-sm tracking-[0.4em] text-gray-500 uppercase font-bold">
              {quotes[quoteIndex].author}
            </span>
            <div className="w-12 h-[1px] bg-skillstreet-orange"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
