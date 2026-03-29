import React from 'react';
import { Briefcase } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-16 px-6 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white border border-white/20">SS</div>
              <span className="text-xl font-bold">SKILL STREET</span>
            </div>
            <p className="text-gray-500 max-w-sm">Inspiring, informing, and innovating the way the world develops talent through real-world challenges.</p>
            <div className="flex space-x-4 mt-6">
              <a href="https://www.linkedin.com/company/skill.street/" target="_blank" className="text-gray-400 hover:text-white transition">
                <Briefcase size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="/about" className="hover:text-white transition">About Us</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="/for-students" className="hover:text-white transition">For Students</a></li>
              <li><a href="/for-startups" className="hover:text-white transition">For Startups</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 text-center text-xs text-gray-600">
          &copy; 2026 SkillStreet. Empowering the next generation of industry leaders.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
