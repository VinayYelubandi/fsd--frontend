import { motion } from 'framer-motion';
import {
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line
} from 'recharts';

const monthlyData = [
  { month: 'Jan', applications: 234, approved: 58, rejected: 32, amount: 46000 },
  { month: 'Feb', applications: 312, approved: 76, rejected: 41, amount: 61000 },
  { month: 'Mar', applications: 445, approved: 112, rejected: 67, amount: 89600 },
  { month: 'Apr', applications: 398, approved: 95, rejected: 52, amount: 76000 },
  { month: 'May', applications: 520, approved: 138, rejected: 78, amount: 110400 },
  { month: 'Jun', applications: 610, approved: 165, rejected: 89, amount: 132000 },
];

const categoryData = [
  { name: 'STEM', value: 845, color: '#4F46E5' },
  { name: 'Healthcare', value: 512, color: '#06B6D4' },
  { name: 'Business', value: 387, color: '#F59E0B' },
  { name: 'Arts', value: 256, color: '#EC4899' },
  { name: 'Engineering', value: 421, color: '#10B981' },
  { name: 'Law', value: 198, color: '#8B5CF6' },
];

const approvalTrend = [
  { month: 'Jan', rate: 24.8 }, { month: 'Feb', rate: 24.4 },
  { month: 'Mar', rate: 25.2 }, { month: 'Apr', rate: 23.9 },
  { month: 'May', rate: 26.5 }, { month: 'Jun', rate: 27.0 },
];

const tooltipStyle = { background: '#1E293B', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '0.5rem', color: '#F8FAFC', fontSize: 12 };

const ReportsAnalytics = () => (
  <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
    <div className="mesh-bg" />
    <div className="relative z-10 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="section-heading">Reports & Analytics</h1>
        <p className="section-subheading">Platform performance insights and trends</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Applications', value: '2,519', change: +8, color: '#4F46E5' },
          { label: 'Approval Rate', value: '26.5%', change: +1.5, color: '#10B981' },
          { label: 'Avg Award', value: '$8,250', change: +320, color: '#F59E0B' },
          { label: 'Total Disbursed', value: '$2.8M', change: +23, color: '#06B6D4' },
        ].map(({ label, value, change, color }) => (
          <div key={label} className="stat-card">
            <p className="font-display font-bold text-2xl text-white">{value}</p>
            <p className="text-sm text-[#64748B] mt-0.5">{label}</p>
            <p className="text-xs text-green-400 mt-2">↑ +{change} vs last month</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Monthly Applications Bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card p-5">
          <h2 className="font-heading font-semibold text-white mb-5">Monthly Applications</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
              <Bar dataKey="applications" fill="#4F46E5" radius={[4,4,0,0]} name="Total" />
              <Bar dataKey="approved" fill="#10B981" radius={[4,4,0,0]} name="Approved" />
              <Bar dataKey="rejected" fill="#EF4444" radius={[4,4,0,0]} name="Rejected" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Distribution Pie */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-card p-5">
          <h2 className="font-heading font-semibold text-white mb-5">Applications by Category</h2>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 flex-1">
              {categoryData.map(({ name, value, color }) => (
                <div key={name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
                    <span className="text-[#94A3B8]">{name}</span>
                  </div>
                  <span className="text-white font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Aid Disbursement */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="glass-card p-5">
          <h2 className="font-heading font-semibold text-white mb-5">Aid Disbursement ($)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="amtGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`$${v.toLocaleString()}`, 'Amount']} />
              <Area type="monotone" dataKey="amount" stroke="#F59E0B" fill="url(#amtGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Approval Rate Trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-5">
          <h2 className="font-heading font-semibold text-white mb-5">Approval Rate Trend (%)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={approvalTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis domain={[20, 30]} tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, 'Approval Rate']} />
              <Line type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={2.5}
                dot={{ fill: '#10B981', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  </div>
);

export default ReportsAnalytics;
