import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = () => {
    if (!user) {
      return (
        <>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/for-students" className="nav-link">For Students</Link>
          <Link to="/for-startups" className="nav-link">For Startups</Link>
        </>
      );
    }
    const baseLinks = (
      <>
        <Link to="/about" className="nav-link">About Us</Link>
        <Link to="/contact" className="nav-link">Contact Us</Link>
      </>
    );
    if (user.role === 'student') {
      return (
        <>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          {baseLinks}
        </>
      );
    }
    if (user.role === 'startup') {
      return (
        <>
          <Link to="/startup-dashboard" className="nav-link">Dashboard</Link>
          {baseLinks}
        </>
      );
    }
    return null;
  };

  return (
    <nav className="fixed w-full z-50 top-0 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center glass rounded-full px-8 py-3">
        <Link to="/" className="flex items-center space-x-3 cursor-pointer group">
          <img 
            src="https://raw.githubusercontent.com/ayushnandi718-dev/Ayush-Nandi/main/Skillstreet%20(1)_11zon.jpg" 
            alt="Logo" 
            className="w-8 h-8 object-cover rounded-lg border border-white/20 group-hover:scale-110 transition-transform" 
            onError={(e) => { (e.target as HTMLImageElement).src='https://ui-avatars.com/api/?name=SS&background=1e3a8a&color=fff' }}
          />
          <span className="text-xl font-black tracking-tighter text-white">SKILL STREET</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks()}
        </div>

        <div className="hidden md:flex items-center space-x-6">
          {!user ? (
            <>
              <Link to="/login" className="text-sm font-bold text-gray-300 hover:text-white transition">
                Sign In
              </Link>
              <button onClick={() => navigate('/login')} className="btn-orange">
                Apply now
              </button>
            </>
          ) : (
            <div className="flex items-center space-x-6">
              <Link to="/profile" className="flex items-center space-x-2 group">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-skillstreet-orange/20 transition">
                  <User size={16} className="text-gray-300 group-hover:text-skillstreet-orange transition" />
                </div>
                <span className="text-sm font-bold text-gray-200">{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="text-gray-500 hover:text-red-400 transition">
                <LogOut size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 glass rounded-[2rem] p-8 flex flex-col space-y-6 animate-in slide-in-from-top-5 duration-300">
          {navLinks()}
          <hr className="border-white/5" />
          {!user ? (
            <button onClick={() => { setIsMenuOpen(false); navigate('/login'); }} className="btn-orange w-full py-4 text-lg">
              Apply now
            </button>
          ) : (
            <div className="flex flex-col space-y-6">
              <Link to="/profile" className="nav-link" onClick={() => setIsMenuOpen(false)}>My Profile</Link>
              <button onClick={handleLogout} className="text-left text-red-400 font-bold">Logout Account</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
