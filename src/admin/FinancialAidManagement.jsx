import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, DollarSign, Users, Calendar, Save, X } from 'lucide-react';
import { applicationService } from '../services/applicationService';
import toast from 'react-hot-toast';

const mockAids = [
  { id: 1, title: 'Emergency Financial Aid', category: 'Emergency', amount: 2000, maxApplicants: 100, deadline: '2025-12-31', description: 'For students facing unexpected financial hardship.', status: 'ACTIVE' },
  { id: 2, title: 'Work-Study Program', category: 'Work-Study', amount: 5000, maxApplicants: 200, deadline: '2025-08-01', description: 'Combines part-time employment with financial assistance.', status: 'ACTIVE' },
  { id: 3, title: 'Federal Pell Grant', category: 'Grant', amount: 7500, maxApplicants: 500, deadline: '2025-06-30', description: 'Need-based federal aid for undergraduate students.', status: 'ACTIVE' },
  { id: 4, title: 'Merit-Based Loan Program', category: 'Loan', amount: 10000, maxApplicants: 150, deadline: '2025-07-15', description: 'Low-interest loans for high-achieving students.', status: 'INACTIVE' },
];

const emptyForm = { title: '', category: 'Grant', amount: '', maxApplicants: '', deadline: '', description: '', status: 'ACTIVE' };
const categories = ['Grant', 'Loan', 'Work-Study', 'Emergency', 'Fellowship', 'Stipend'];

const FinancialAidManagement = () => {
  const [aids, setAids] = useState(mockAids);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (aid) => { setEditing(aid); setForm({ ...aid }); setShowModal(true); };

  const handleSave = async () => {
    if (!form.title || !form.amount) { toast.error('Fill required fields'); return; }
    setSaving(true);
    try {
      if (editing) {
        await applicationService.updateFinancialAid(editing.id, form);
        setAids(p => p.map(a => a.id === editing.id ? { ...a, ...form } : a));
        toast.success('Financial aid updated!');
      } else {
        await applicationService.createFinancialAid(form);
        setAids(p => [...p, { ...form, id: Date.now() }]);
        toast.success('Financial aid created!');
      }
      setShowModal(false);
    } catch {
      toast.error('Operation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this financial aid?')) return;
    try {
      await applicationService.deleteFinancialAid(id);
      setAids(p => p.filter(a => a.id !== id));
      toast.success('Deleted successfully');
    } catch { toast.error('Failed to delete'); }
  };

  const inputCls = 'input-field text-sm';
  const labelCls = 'text-xs font-medium text-[#94A3B8] block mb-1.5';

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-heading">Financial Aid Management</h1>
            <p className="section-subheading">Manage all financial aid programs and grants</p>
          </div>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={16} /> Add Financial Aid
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {aids.map((aid, i) => (
            <motion.div key={aid.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} className="glass-card p-5 flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <span className={`badge text-xs mb-2 ${aid.status === 'ACTIVE' ? 'badge-success' : 'badge-error'}`}>{aid.status}</span>
                  <h3 className="font-heading font-semibold text-white text-sm">{aid.title}</h3>
                  <span className="badge badge-primary text-xs mt-1">{aid.category}</span>
                </div>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{aid.description}</p>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="bg-white/4 rounded-lg p-2 text-center">
                  <DollarSign size={12} className="mx-auto text-amber-400 mb-1" />
                  <p className="text-white font-semibold">${Number(aid.amount).toLocaleString()}</p>
                  <p className="text-[#64748B]">Amount</p>
                </div>
                <div className="bg-white/4 rounded-lg p-2 text-center">
                  <Users size={12} className="mx-auto text-cyan-400 mb-1" />
                  <p className="text-white font-semibold">{aid.maxApplicants}</p>
                  <p className="text-[#64748B]">Max</p>
                </div>
                <div className="bg-white/4 rounded-lg p-2 text-center">
                  <Calendar size={12} className="mx-auto text-indigo-400 mb-1" />
                  <p className="text-white font-semibold">{new Date(aid.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  <p className="text-[#64748B]">Due</p>
                </div>
              </div>
              <div className="flex gap-2 mt-auto">
                <button onClick={() => openEdit(aid)} className="btn-ghost flex-1 flex items-center justify-center gap-1.5 text-xs py-2">
                  <Edit size={13} /> Edit
                </button>
                <button onClick={() => handleDelete(aid.id)} className="btn-danger flex-1 flex items-center justify-center gap-1.5 text-xs py-2">
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 w-full max-w-lg">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-heading font-semibold text-white">{editing ? 'Edit' : 'Add'} Financial Aid</h2>
              <button onClick={() => setShowModal(false)} className="text-[#64748B] hover:text-white p-1"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div><label className={labelCls}>Title *</label>
                <input value={form.title} onChange={e => set('title', e.target.value)} className={inputCls} placeholder="Program name" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Category</label>
                  <select value={form.category} onChange={e => set('category', e.target.value)} className={inputCls}>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select></div>
                <div><label className={labelCls}>Status</label>
                  <select value={form.status} onChange={e => set('status', e.target.value)} className={inputCls}>
                    <option>ACTIVE</option><option>INACTIVE</option>
                  </select></div>
                <div><label className={labelCls}>Amount ($) *</label>
                  <input type="number" value={form.amount} onChange={e => set('amount', e.target.value)} className={inputCls} /></div>
                <div><label className={labelCls}>Max Applicants</label>
                  <input type="number" value={form.maxApplicants} onChange={e => set('maxApplicants', e.target.value)} className={inputCls} /></div>
              </div>
              <div><label className={labelCls}>Deadline</label>
                <input type="date" value={form.deadline} onChange={e => set('deadline', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Description</label>
                <textarea value={form.description} onChange={e => set('description', e.target.value)}
                  className={`${inputCls} resize-none`} rows={3} /></div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 text-sm">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={14} />}
                {editing ? 'Save Changes' : 'Create Aid'}
              </button>
              <button onClick={() => setShowModal(false)} className="btn-ghost text-sm">Cancel</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default FinancialAidManagement;
