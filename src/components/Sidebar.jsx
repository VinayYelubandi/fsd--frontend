import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Search, BookOpen, FileText, Bookmark,
  User, Bell, LogOut, GraduationCap, Shield, Users,
  PlusCircle, BarChart3, DollarSign, Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const studentLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/scholarships', icon: Search, label: 'Browse Scholarships' },
  { to: '/my-applications', icon: FileText, label: 'My Applications' },
  { to: '/saved', icon: Bookmark, label: 'Saved Scholarships' },
  { to: '/profile', icon: User, label: 'Profile' },
];

const adminLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/scholarships', icon: BookOpen, label: 'Manage Scholarships' },
  { to: '/admin/scholarships/add', icon: PlusCircle, label: 'Add Scholarship' },
  { to: '/admin/applications', icon: FileText, label: 'Applications' },
  { to: '/admin/financial-aid', icon: DollarSign, label: 'Financial Aid' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/admin/users', icon: Users, label: 'Users' },
];

const Sidebar = ({ open }) => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const links = isAdmin ? adminLinks : studentLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: -260, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -260, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 z-40 flex flex-col"
          style={{
            background: 'rgba(17, 24, 39, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRight: '1px solid rgba(255,255,255,0.06)',
          }}>

          {/* Role badge */}
          <div className="px-4 py-4">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold
              ${isAdmin ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'}`}>
              {isAdmin ? <Shield size={14} /> : <GraduationCap size={14} />}
              {isAdmin ? 'Admin Panel' : 'Student Portal'}
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-3 overflow-y-auto">
            <div className="space-y-1">
              {links.map(({ to, icon: Icon, label }) => (
                <NavLink key={to} to={to} end={to === '/admin' || to === '/dashboard'}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                  <Icon size={17} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </div>
          </nav>

          {/* Bottom section */}
          <div className="px-3 py-4 border-t border-white/5">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/3 mb-2">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-white truncate">{user?.firstName} {user?.lastName}</p>
                <p className="text-xs text-[#64748B] truncate">{user?.email}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="nav-item w-full text-red-400 hover:bg-red-500/10">
              <LogOut size={17} />
              <span>Logout</span>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
