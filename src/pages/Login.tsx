import React, { useState } from 'react';
import { useAuth, type UserRole } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon } from 'lucide-react';

const Login: React.FC = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock login
    login(role, isRegister ? name : email.split('@')[0]);
    if (role === 'student') navigate('/dashboard');
    else navigate('/startup-dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://raw.githubusercontent.com/ayushnandi718-dev/Ayush-Nandi/main/login%20baackgrounnd.png')] bg-cover bg-center px-6 pt-20">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      
      <div className="relative w-full max-w-md glass rounded-3xl p-10 shadow-2xl animate-in zoom-in-95 duration-300">
        <h2 className="text-4xl font-bold text-center mb-8 text-white">
          {isRegister ? 'Registration' : 'Login'}
        </h2>

        <div className="flex justify-center space-x-4 mb-8">
          <button 
            onClick={() => setRole('student')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition ${role === 'student' ? 'bg-orange-600 text-white' : 'bg-white/10 text-gray-400'}`}
          >
            Student
          </button>
          <button 
            onClick={() => setRole('startup')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition ${role === 'startup' ? 'bg-orange-600 text-white' : 'bg-white/10 text-gray-400'}`}
          >
            Startup
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {isRegister && (
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Name"
                required
                className="w-full bg-white/10 border-b-2 border-white/20 px-10 py-3 text-white focus:border-orange-500 outline-none transition"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="email" 
              placeholder="Email"
              required
              className="w-full bg-white/10 border-b-2 border-white/20 px-10 py-3 text-white focus:border-orange-500 outline-none transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="password" 
              placeholder="Password"
              required
              className="w-full bg-white/10 border-b-2 border-white/20 px-10 py-3 text-white focus:border-orange-500 outline-none transition"
            />
          </div>

          <button type="submit" className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg transition transform hover:-translate-y-1">
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-300">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="ml-2 text-orange-400 font-bold hover:underline"
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
