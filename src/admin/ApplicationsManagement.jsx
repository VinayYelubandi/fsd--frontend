import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CheckCircle, XCircle, Clock, Eye, FileText, Filter } from 'lucide-react';
import { applicationService } from '../services/applicationService';
import toast from 'react-hot-toast';

const mockApplications = [
  { id: 1, studentName: 'Emily Johnson', email: 'emily@example.com', scholarship: 'STEM Excellence Award', amount: 12000, status: 'UNDER_REVIEW', appliedDate: '2025-04-01', gpa: 3.8 },
  { id: 2, studentName: 'Marcus Chen', email: 'marcus@example.com', scholarship: 'National Merit', amount: 8000, status: 'SUBMITTED', appliedDate: '2025-04-03', gpa: 3.9 },
  { id: 3, studentName: 'Priya Patel', email: 'priya@example.com', scholarship: 'Healthcare Heroes', amount: 15000, status: 'APPROVED', appliedDate: '2025-03-28', gpa: 3.7 },
  { id: 4, studentName: 'Alex Turner', email: 'alex@example.com', scholarship: 'Arts Grant', amount: 5000, status: 'REJECTED', appliedDate: '2025-03-25', gpa: 3.2 },
  { id: 5, studentName: 'Sofia Rodriguez', email: 'sofia@example.com', scholarship: 'Business Leaders', amount: 10000, status: 'DOCUMENTS_REQUIRED', appliedDate: '2025-04-05', gpa: 3.6 },
  { id: 6, studentName: 'James Wilson', email: 'james@example.com', scholarship: 'Engineering Innovation', amount: 20000, status: 'UNDER_REVIEW', appliedDate: '2025-04-07', gpa: 3.85 },
];

const statusConfig = {
  SUBMITTED:           { label: 'Submitted',         cls: 'badge-info',    icon: Clock },
  UNDER_REVIEW:        { label: 'Under Review',      cls: 'badge-warning', icon: Clock },
  DOCUMENTS_REQUIRED:  { label: 'Docs Required',     cls: 'badge-warning', icon: FileText },
  APPROVED:            { label: 'Approved',           cls: 'badge-success', icon: CheckCircle },
  REJECTED:            { label: 'Rejected',           cls: 'badge-error',   icon: XCircle },
};

const ApplicationsManagement = () => {
  const [apps, setApps] = useState(mockApplications);
  const [query, setQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [selected, setSelected] = useState(null);
  const [updating, setUpdating] = useState(false);

  const filtered = apps
    .filter(a => filterStatus === 'ALL' || a.status === filterStatus)
    .filter(a =>
      a.studentName.toLowerCase().includes(query.toLowerCase()) ||
      a.scholarship.toLowerCase().includes(query.toLowerCase())
    );

  const updateStatus = async (id, newStatus) => {
    setUpdating(true);
    try {
      await applicationService.updateStatus(id, newStatus);
      setApps(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
      if (selected?.id === id) setSelected(prev => ({ ...prev, status: newStatus }));
      toast.success(`Status updated to ${newStatus.replace('_', ' ')}`);
    } catch {
      toast.error('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="section-heading">Applications Management</h1>
          <p className="section-subheading">Review and manage all student applications</p>
        </div>

        {/* Filters row */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative max-w-sm flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569]" />
            <input value={query} onChange={e => setQuery(e.target.value)}
              className="input-field input-icon-left text-sm" placeholder="Search applications..." />
          </div>
          <div className="flex flex-wrap gap-2">
            {['ALL', ...Object.keys(statusConfig)].map(s => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all
                  ${filterStatus === s ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/4 border-white/8 text-[#64748B] hover:text-white'}`}>
                {s === 'ALL' ? 'All' : statusConfig[s].label}
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-5 ${selected ? 'lg:grid-cols-5' : 'grid-cols-1'}`}>
          {/* Table */}
          <div className={selected ? 'lg:col-span-3' : 'col-span-1'}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Scholarship</th>
                      <th>GPA</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(app => {
                      const cfg = statusConfig[app.status] || statusConfig.SUBMITTED;
                      const Ic = cfg.icon;
                      return (
                        <tr key={app.id} onClick={() => setSelected(selected?.id === app.id ? null : app)}
                          className={`cursor-pointer ${selected?.id === app.id ? 'bg-indigo-500/8' : ''}`}>
                          <td>
                            <p className="font-medium text-white text-sm">{app.studentName}</p>
                            <p className="text-xs text-[#64748B]">{app.email}</p>
                          </td>
                          <td className="text-sm max-w-[160px]">
                            <p className="truncate">{app.scholarship}</p>
                            <p className="text-xs text-amber-400">${app.amount?.toLocaleString()}</p>
                          </td>
                          <td className="font-semibold text-cyan-400">{app.gpa}</td>
                          <td>
                            <span className={`badge ${cfg.cls} text-xs flex items-center gap-1 w-fit`}>
                              <Ic size={11} /> {cfg.label}
                            </span>
                          </td>
                          <td className="text-xs">{new Date(app.appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                          <td>
                            <button onClick={e => { e.stopPropagation(); setSelected(app); }}
                              className="p-1.5 rounded-lg text-[#64748B] hover:text-indigo-400 hover:bg-indigo-400/10 transition-colors">
                              <Eye size={15} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>

          {/* Detail Panel */}
          {selected && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-4">
              <div className="glass-card p-5">
                <h3 className="font-heading font-semibold text-white mb-1">Application Detail</h3>
                <p className="text-xs text-[#64748B] mb-4">ID: #APP-{String(selected.id).padStart(5,'0')}</p>
                {[
                  { label: 'Student', value: selected.studentName },
                  { label: 'Email', value: selected.email },
                  { label: 'Scholarship', value: selected.scholarship },
                  { label: 'Amount', value: `$${selected.amount?.toLocaleString()}` },
                  { label: 'GPA', value: selected.gpa },
                  { label: 'Applied', value: new Date(selected.appliedDate).toLocaleDateString('en-US', { dateStyle: 'long' }) },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-2 border-b border-white/4 text-sm">
                    <span className="text-[#64748B]">{label}</span>
                    <span className="text-white font-medium text-right max-w-[55%]">{value}</span>
                  </div>
                ))}

                <div className="mt-5">
                  <p className="text-xs font-medium text-[#64748B] mb-3">Update Status</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['UNDER_REVIEW', 'DOCUMENTS_REQUIRED', 'APPROVED', 'REJECTED'].map(s => (
                      <button key={s} disabled={updating || selected.status === s}
                        onClick={() => updateStatus(selected.id, s)}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all disabled:opacity-50
                          ${s === 'APPROVED' ? 'border-green-500/30 text-green-400 bg-green-500/10 hover:bg-green-500/20'
                            : s === 'REJECTED' ? 'border-red-500/30 text-red-400 bg-red-500/10 hover:bg-red-500/20'
                            : 'border-white/10 text-[#94A3B8] bg-white/4 hover:bg-white/8'}`}>
                        {s.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationsManagement;
