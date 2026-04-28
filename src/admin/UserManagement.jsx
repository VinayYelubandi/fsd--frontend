import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, UserCheck, UserX, Shield, GraduationCap, Mail, Calendar } from 'lucide-react';
import { applicationService } from '../services/applicationService';
import toast from 'react-hot-toast';

const mockUsers = [
  { id: 1, firstName: 'Emily', lastName: 'Johnson', email: 'emily@example.com', role: 'STUDENT', status: 'ACTIVE', createdAt: '2025-01-15', applications: 3 },
  { id: 2, firstName: 'Marcus', lastName: 'Chen', email: 'marcus@example.com', role: 'STUDENT', status: 'ACTIVE', createdAt: '2025-01-20', applications: 5 },
  { id: 3, firstName: 'Admin', lastName: 'User', email: 'admin@scholar.com', role: 'ADMIN', status: 'ACTIVE', createdAt: '2024-12-01', applications: 0 },
  { id: 4, firstName: 'Priya', lastName: 'Patel', email: 'priya@example.com', role: 'STUDENT', status: 'ACTIVE', createdAt: '2025-02-01', applications: 2 },
  { id: 5, firstName: 'Alex', lastName: 'Turner', email: 'alex@example.com', role: 'STUDENT', status: 'SUSPENDED', createdAt: '2025-02-10', applications: 1 },
  { id: 6, firstName: 'Sofia', lastName: 'Rodriguez', email: 'sofia@example.com', role: 'STUDENT', status: 'ACTIVE', createdAt: '2025-03-01', applications: 4 },
];

const UserManagement = () => {
  const [users, setUsers] = useState(mockUsers);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const filtered = users
    .filter(u => roleFilter === 'ALL' || u.role === roleFilter)
    .filter(u =>
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
    );

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    try {
      await applicationService.updateUserStatus(id, newStatus);
      setUsers(p => p.map(u => u.id === id ? { ...u, status: newStatus } : u));
      toast.success(`User ${newStatus.toLowerCase()}`);
    } catch {
      toast.error('Failed to update user status');
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="section-heading">User Management</h1>
          <p className="section-subheading">{users.length} registered users</p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Users', value: users.length, color: '#4F46E5' },
            { label: 'Students', value: users.filter(u => u.role === 'STUDENT').length, color: '#06B6D4' },
            { label: 'Admins', value: users.filter(u => u.role === 'ADMIN').length, color: '#F59E0B' },
          ].map(({ label, value, color }) => (
            <div key={label} className="stat-card text-center">
              <p className="font-display font-bold text-2xl text-white">{value}</p>
              <p className="text-sm text-[#64748B] mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative max-w-sm flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569]" />
            <input value={query} onChange={e => setQuery(e.target.value)}
              className="input-field input-icon-left text-sm" placeholder="Search users..." />
          </div>
          <div className="flex gap-2">
            {['ALL', 'STUDENT', 'ADMIN'].map(r => (
              <button key={r} onClick={() => setRoleFilter(r)}
                className={`px-4 py-1.5 rounded-xl text-xs font-medium border transition-all
                  ${roleFilter === r ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/4 border-white/8 text-[#64748B] hover:text-white'}`}>
                {r === 'ALL' ? 'All Roles' : r}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Applications</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {user.firstName[0]}{user.lastName[0]}
                        </div>
                        <div>
                          <p className="font-medium text-white text-sm">{user.firstName} {user.lastName}</p>
                          <p className="text-xs text-[#64748B] flex items-center gap-1"><Mail size={11} />{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`flex items-center gap-1.5 text-xs font-medium w-fit px-2 py-1 rounded-lg
                        ${user.role === 'ADMIN' ? 'text-amber-400 bg-amber-400/10' : 'text-indigo-400 bg-indigo-400/10'}`}>
                        {user.role === 'ADMIN' ? <Shield size={12} /> : <GraduationCap size={12} />}
                        {user.role}
                      </span>
                    </td>
                    <td className="font-semibold text-white">{user.applications}</td>
                    <td className="text-xs">
                      <div className="flex items-center gap-1 text-[#94A3B8]">
                        <Calendar size={11} />
                        {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </td>
                    <td>
                      <span className={`badge text-xs ${user.status === 'ACTIVE' ? 'badge-success' : 'badge-error'}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      {user.role !== 'ADMIN' && (
                        <button onClick={() => toggleStatus(user.id, user.status)}
                          className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-all
                            ${user.status === 'ACTIVE'
                              ? 'text-red-400 bg-red-400/10 border-red-400/20 hover:bg-red-400/20'
                              : 'text-green-400 bg-green-400/10 border-green-400/20 hover:bg-green-400/20'}`}>
                          {user.status === 'ACTIVE' ? <><UserX size={13} /> Suspend</> : <><UserCheck size={13} /> Activate</>}
                        </button>
                      )}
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
};

export default UserManagement;
