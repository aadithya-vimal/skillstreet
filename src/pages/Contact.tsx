import React from 'react';
import { Send, MapPin, Mail, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl font-bold mb-8">Get in <span className="text-blue-400">Touch</span></h1>
          <p className="text-gray-400 mb-12 text-lg">Have questions about the platform? We're here to help you navigate your journey.</p>
          
          <div className="space-y-8">
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-orange-400">
                <Mail size={24} />
              </div>
              <div>
                <span className="block text-sm text-gray-500 font-bold uppercase tracking-wider">Email Us</span>
                <span className="text-white">support@skillstreet.in</span>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-blue-400">
                <Phone size={24} />
              </div>
              <div>
                <span className="block text-sm text-gray-500 font-bold uppercase tracking-wider">Call Us</span>
                <span className="text-white">+91 98765 43210</span>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-purple-400">
                <MapPin size={24} />
              </div>
              <div>
                <span className="block text-sm text-gray-500 font-bold uppercase tracking-wider">Our HQ</span>
                <span className="text-white">New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="glass p-10 rounded-[2.5rem]">
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition" />
              <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition" />
            </div>
            <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition" />
            <textarea placeholder="Your Message" rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 outline-none focus:border-orange-500 transition resize-none"></textarea>
            <button className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl flex items-center justify-center space-x-3 transition">
              <Send size={20} />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
