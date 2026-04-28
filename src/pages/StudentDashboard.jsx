import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trophy, FileText, Bookmark, TrendingUp, Clock, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const stats = [
  { label: 'Applications Sent', value: 5, icon: FileText, color: '#4F46E5', change: '+2 this month' },
  { label: 'Scholarships Saved', value: 12, icon: Bookmark, color: '#06B6D4', change: '3 new matches' },
  { label: 'Total Applied For', value: '$63,500', icon: Trophy, color: '#F59E0B', change: 'in aid' },
  { label: 'Approval Rate', value: '20%', icon: TrendingUp, color: '#10B981', change: '1 approved' },
];

const recentApps = [
  { title: 'National Merit Scholarship', status: 'UNDER_REVIEW', amount: 8000 },
  { title: 'STEM Excellence Award', status: 'APPROVED', amount: 12000 },
  { title: 'Creative Arts Grant', status: 'SUBMITTED', amount: 5000 },
];

const upcoming = [
  { title: 'Healthcare Heroes Scholarship', deadline: '2025-05-31', daysLeft: 33 },
  { title: 'Future Business Leaders', deadline: '2025-06-01', daysLeft: 8 },
  { title: 'Engineering Innovation', deadline: '2025-09-15', daysLeft: 139 },
];

const statusColors = {
  APPROVED: 'badge-success',
  UNDER_REVIEW: 'badge-warning',
  SUBMITTED: 'badge-info',
  REJECTED: 'badge-error',
  DOCUMENTS_REQUIRED: 'badge-warning',
};

const StudentDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading font-bold text-3xl text-white">
            Welcome back, <span className="gradient-text">{user?.firstName}!</span> 👋
          </h1>
          <p className="text-[#64748B] mt-2">Here's an overview of your scholarship journey.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map(({ label, value, icon: Icon, color, change }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }} className="stat-card">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18` }}>
                  <Icon size={18} style={{ color }} />
                </div>
              </div>
              <p className="font-display font-bold text-2xl text-white">{value}</p>
              <p className="text-sm text-[#64748B] mt-0.5">{label}</p>
              <p className="text-xs text-[#475569] mt-1">{change}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Recent Applications */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="glass-card p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-heading font-semibold text-white">Recent Applications</h2>
                <Link to="/my-applications" className="text-indigo-400 text-sm hover:text-indigo-300 flex items-center gap-1">
                  View all <ArrowRight size={14} />
                </Link>
              </div>
              <div className="space-y-3">
                {recentApps.map((app, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/3 hover:bg-white/5 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-white">{app.title}</p>
                      <p className="text-xs text-[#64748B] mt-0.5">${app.amount?.toLocaleString()}</p>
                    </div>
                    <span className={`badge ${statusColors[app.status] || 'badge-info'} text-xs`}>
                      {app.status.replace('_', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* Upcoming Deadlines */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="glass-card p-5">
              <h2 className="font-heading font-semibold text-white mb-4">Upcoming Deadlines</h2>
              <div className="space-y-3">
                {upcoming.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold
                      ${item.daysLeft <= 10 ? 'bg-red-500/15 text-red-400' : item.daysLeft <= 30 ? 'bg-amber-500/15 text-amber-400' : 'bg-indigo-500/15 text-indigo-400'}`}>
                      {item.daysLeft}d
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white truncate">{item.title}</p>
                      <p className="text-xs text-[#64748B]">{new Date(item.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    </div>
                    {item.daysLeft <= 10 && <AlertCircle size={15} className="text-red-400 shrink-0" />}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
              className="glass-card p-5">
              <h2 className="font-heading font-semibold text-white mb-4">Quick Actions</h2>
              <div className="space-y-2">
                {[
                  { label: 'Browse Scholarships', to: '/scholarships', icon: Trophy },
                  { label: 'My Applications', to: '/my-applications', icon: FileText },
                  { label: 'Saved Scholarships', to: '/saved', icon: Bookmark },
                  { label: 'Edit Profile', to: '/profile', icon: CheckCircle },
                ].map(({ label, to, icon: Icon }) => (
                  <Link key={to} to={to} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/3 hover:bg-white/6 transition-colors">
                    <Icon size={15} className="text-indigo-400" />
                    <span className="text-sm text-[#CBD5E1]">{label}</span>
                    <ArrowRight size={13} className="ml-auto text-[#475569]" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
