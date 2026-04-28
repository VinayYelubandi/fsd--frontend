import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle, XCircle, AlertCircle, Eye, Trash2 } from 'lucide-react';
import StatusTracker from '../components/StatusTracker';
import Loader from '../components/Loader';

const mockApplications = [
  { id: 1, scholarshipTitle: 'National Merit Scholarship', provider: 'NMSC', status: 'UNDER_REVIEW', appliedDate: '2025-03-01', amount: 8000 },
  { id: 2, scholarshipTitle: 'STEM Excellence Award', provider: 'Tech Foundation', status: 'APPROVED', appliedDate: '2025-02-20', amount: 12000 },
  { id: 3, scholarshipTitle: 'Creative Arts Grant', provider: 'Arts Council', status: 'SUBMITTED', appliedDate: '2025-03-10', amount: 5000 },
  { id: 4, scholarshipTitle: 'Healthcare Heroes', provider: 'Health Foundation', status: 'REJECTED', appliedDate: '2025-01-15', amount: 15000 },
  { id: 5, scholarshipTitle: 'Future Business Leaders', provider: 'CoC', status: 'DOCUMENTS_REQUIRED', appliedDate: '2025-03-05', amount: 10000 },
];

const statusConfig = {
  SUBMITTED: { icon: Clock, color: 'text-indigo-400', bg: 'bg-indigo-400/10', label: 'Submitted' },
  UNDER_REVIEW: { icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-400/10', label: 'Under Review' },
  DOCUMENTS_REQUIRED: { icon: FileText, color: 'text-orange-400', bg: 'bg-orange-400/10', label: 'Docs Required' },
  APPROVED: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10', label: 'Approved' },
  REJECTED: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10', label: 'Rejected' },
};

const MyApplications = () => {
  const [applications, setApplications] = useState(mockApplications);
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filtered = filterStatus === 'ALL' ? applications : applications.filter(a => a.status === filterStatus);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="section-heading">My Applications</h1>
          <p className="section-subheading">Track and manage your scholarship applications</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['ALL', ...Object.keys(statusConfig)].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all
                ${filterStatus === s ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/4 border-white/8 text-[#64748B] hover:text-white'}`}>
              {s === 'ALL' ? 'All' : statusConfig[s].label}
              <span className="ml-1.5 text-[#475569]">
                ({s === 'ALL' ? applications.length : applications.filter(a => a.status === s).length})
              </span>
            </button>
          ))}
        </div>

        <div className={`grid gap-4 ${selected ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
          {/* Applications List */}
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="glass-card p-12 text-center">
                <FileText size={36} className="mx-auto text-[#475569] mb-3" />
                <p className="text-[#64748B]">No applications found</p>
                <Link to="/scholarships" className="btn-primary inline-flex mt-4 text-sm">Browse Scholarships</Link>
              </div>
            ) : (
              filtered.map((app, i) => {
                const cfg = statusConfig[app.status] || statusConfig.SUBMITTED;
                const Icon = cfg.icon;
                const isSelected = selected?.id === app.id;
                return (
                  <motion.div key={app.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setSelected(isSelected ? null : app)}
                    className={`glass-card p-4 cursor-pointer transition-all hover:border-indigo-500/30
                      ${isSelected ? 'border-indigo-500/50 bg-indigo-500/5' : ''}`}>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white text-sm truncate">{app.scholarshipTitle}</p>
                        <p className="text-xs text-[#64748B] mt-0.5">{app.provider}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${cfg.color} ${cfg.bg}`}>
                          <Icon size={12} /> {cfg.label}
                        </div>
                        <p className="text-sm font-semibold text-white">${app.amount?.toLocaleString()}</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#475569] mt-2">Applied: {new Date(app.appliedDate).toLocaleDateString()}</p>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* Detail Panel */}
          {selected && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="space-y-4">
              <div className="glass-card p-5">
                <h2 className="font-heading font-semibold text-white mb-1">{selected.scholarshipTitle}</h2>
                <p className="text-sm text-[#64748B] mb-4">{selected.provider}</p>
                <StatusTracker status={selected.status} />
              </div>
              <div className="glass-card p-4 space-y-3">
                {[
                  { label: 'Award Amount', value: `$${selected.amount?.toLocaleString()}` },
                  { label: 'Applied On', value: new Date(selected.appliedDate).toLocaleDateString('en-US', { dateStyle: 'long' }) },
                  { label: 'Application ID', value: `#APP-${String(selected.id).padStart(5, '0')}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-[#64748B]">{label}</span>
                    <span className="text-white font-medium">{value}</span>
                  </div>
                ))}
              </div>
              {selected.status !== 'APPROVED' && (
                <button className="btn-danger w-full flex items-center justify-center gap-2 text-sm">
                  <Trash2 size={15} /> Withdraw Application
                </button>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyApplications;
