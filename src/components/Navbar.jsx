import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Bell, Search, Menu, X, LogOut, User, Settings, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';

const Navbar = ({ onMenuToggle, sidebarOpen }) => {
  const { user, logout, isAdmin } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setProfileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 glass-card"
      style={{ borderRadius: 0, borderLeft: 'none', borderRight: 'none', borderTop: 'none' }}>
      <div className="flex items-center justify-between h-full px-4">
        {/* Left: Logo + Toggle */}
        <div className="flex items-center gap-3">
          {user && (
            <button onClick={onMenuToggle} className="btn-ghost p-2 text-[#94A3B8]">
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="font-heading font-bold text-lg text-white hidden sm:block">
              Hub of <span className="gradient-text">Scholarships</span>
            </span>
          </Link>
        </div>

        {/* Center: Nav Links (public) */}
        {!user && (
          <nav className="hidden md:flex items-center gap-6">
            {[
              { label: 'Home', to: '/' },
              { label: 'Scholarships', to: '/scholarships' },
            ].map(({ label, to }) => (
              <Link key={to} to={to}
                className={`text-sm font-medium transition-colors ${location.pathname === to ? 'text-[#6366F1]' : 'text-[#94A3B8] hover:text-white'}`}>
                {label}
              </Link>
            ))}
          </nav>
        )}

        {/* Right */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <NotificationBell />
              {/* Profile dropdown */}
              <div className="relative">
                <button onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-white/5 transition-colors">
                  <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold">
                    {user.firstName?.[0]}{user.lastName?.[0]}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium text-white leading-none">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-[#64748B] leading-none mt-0.5">{user.role}</p>
                  </div>
                  <ChevronDown size={14} className="text-[#64748B]" />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-48 glass-card p-2"
                      style={{ zIndex: 100 }}>
                      <Link to="/profile" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[#CBD5E1] hover:bg-white/5 hover:text-white transition-colors">
                        <User size={15} /> Profile
                      </Link>
                      {isAdmin && (
                        <Link to="/admin" onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-[#CBD5E1] hover:bg-white/5 hover:text-white transition-colors">
                          <Settings size={15} /> Admin Panel
                        </Link>
                      )}
                      <hr className="my-1.5 border-white/5" />
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                        <LogOut size={15} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn-ghost text-sm py-1.5 px-4">Login</Link>
              <Link to="/register" className="btn-primary text-sm py-1.5 px-4">Get Started</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
