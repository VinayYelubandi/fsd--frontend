import { motion } from 'framer-motion';
import { Users, BookOpen, FileText, TrendingUp, CheckCircle, Clock, XCircle, DollarSign, ArrowUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const stats = [
  { label: 'Total Users', value: '1,284', icon: Users, color: '#4F46E5', change: '+12%', up: true },
  { label: 'Active Scholarships', value: 48, icon: BookOpen, color: '#06B6D4', change: '+5', up: true },
  { label: 'Total Applications', value: '3,562', icon: FileText, color: '#F59E0B', change: '+8%', up: true },
  { label: 'Aid Disbursed', value: '$2.8M', icon: DollarSign, color: '#10B981', change: '+23%', up: true },
];

const areaData = [
  { month: 'Jan', applications: 234, approved: 58 },
  { month: 'Feb', applications: 312, approved: 76 },
  { month: 'Mar', applications: 445, approved: 112 },
  { month: 'Apr', applications: 398, approved: 95 },
  { month: 'May', applications: 520, approved: 138 },
  { month: 'Jun', applications: 610, approved: 165 },
];

const pieData = [
  { name: 'Approved', value: 644, color: '#10B981' },
  { name: 'Under Review', value: 1245, color: '#F59E0B' },
  { name: 'Submitted', value: 987, color: '#4F46E5' },
  { name: 'Rejected', value: 686, color: '#EF4444' },
];

const recentApps = [
  { name: 'Emily Johnson', scholarship: 'STEM Excellence Award', status: 'UNDER_REVIEW', date: 'Apr 28' },
  { name: 'Marcus Chen', scholarship: 'National Merit', status: 'APPROVED', date: 'Apr 27' },
  { name: 'Priya Patel', scholarship: 'Healthcare Heroes', status: 'SUBMITTED', date: 'Apr 27' },
  { name: 'Alex Turner', scholarship: 'Arts Grant', status: 'REJECTED', date: 'Apr 26' },
  { name: 'Sofia Rodriguez', scholarship: 'Business Leaders', status: 'DOCUMENTS_REQUIRED', date: 'Apr 25' },
];

const statusBadge = { APPROVED: 'badge-success', UNDER_REVIEW: 'badge-warning', SUBMITTED: 'badge-info', REJECTED: 'badge-error', DOCUMENTS_REQUIRED: 'badge-warning' };

const AdminDashboard = () => (
  <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
    <div className="mesh-bg" />
    <div className="relative z-10 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="section-heading">Admin Dashboard</h1>
        <p className="section-subheading">Platform overview and key metrics</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, change, up }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }} className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18` }}>
                <Icon size={18} style={{ color }} />
              </div>
              <span className={`flex items-center gap-1 text-xs font-medium ${up ? 'text-green-400' : 'text-red-400'}`}>
                <ArrowUp size={11} /> {change}
              </span>
            </div>
            <p className="font-display font-bold text-2xl text-white">{value}</p>
            <p className="text-sm text-[#64748B] mt-0.5">{label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Area Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading font-semibold text-white">Applications Overview</h2>
            <Link to="/admin/analytics" className="text-indigo-400 text-sm hover:text-indigo-300 flex items-center gap-1">
              Full Report <ArrowRight size={14} />
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="appGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="apprvGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.5rem', color: '#F8FAFC', fontSize: 12 }} />
              <Area type="monotone" dataKey="applications" stroke="#4F46E5" fill="url(#appGrad)" strokeWidth={2} name="Applications" />
              <Area type="monotone" dataKey="approved" stroke="#10B981" fill="url(#apprvGrad)" strokeWidth={2} name="Approved" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
          className="glass-card p-5">
          <h2 className="font-heading font-semibold text-white mb-5">Application Status</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1E293B', border: 'none', borderRadius: '0.5rem', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {pieData.map(({ name, value, color }) => (
              <div key={name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                  <span className="text-[#94A3B8]">{name}</span>
                </div>
                <span className="text-white font-medium">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Applications Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="glass-card p-5">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-heading font-semibold text-white">Recent Applications</h2>
          <Link to="/admin/applications" className="text-indigo-400 text-sm hover:text-indigo-300 flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Scholarship</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentApps.map((app, i) => (
                <tr key={i}>
                  <td className="font-medium text-white">{app.name}</td>
                  <td>{app.scholarship}</td>
                  <td><span className={`badge ${statusBadge[app.status]} text-xs`}>{app.status.replace('_', ' ')}</span></td>
                  <td>{app.date}</td>
                  <td>
                    <Link to="/admin/applications" className="text-indigo-400 hover:text-indigo-300 text-xs">Review</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  </div>
);

export default AdminDashboard;
