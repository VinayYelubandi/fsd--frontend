import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, BookOpen } from 'lucide-react';
import { scholarshipService } from '../services/scholarshipService';
import toast from 'react-hot-toast';

const categories = ['STEM', 'Arts', 'Business', 'Healthcare', 'Law', 'Engineering', 'Education', 'Sports', 'General'];

const AddScholarship = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', provider: '', category: 'STEM', amount: '', deadline: '',
    description: '', eligibility: '', gpaRequirement: '', seats: '',
    website: '', renewable: false, status: 'ACTIVE',
  });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const inputCls = 'input-field';
  const labelCls = 'text-xs font-medium text-[#94A3B8] block mb-1.5';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.provider || !form.deadline) {
      toast.error('Please fill in required fields');
      return;
    }
    setSaving(true);
    try {
      await scholarshipService.create(form);
      toast.success('Scholarship created successfully!');
      navigate('/admin/scholarships');
    } catch {
      toast.error('Failed to create scholarship');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-3xl mx-auto">
        <Link to="/admin/scholarships" className="inline-flex items-center gap-2 text-[#64748B] hover:text-white text-sm mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to Scholarships
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <BookOpen size={18} className="text-white" />
          </div>
          <div>
            <h1 className="section-heading mb-0">Add New Scholarship</h1>
            <p className="text-[#64748B] text-sm">Create a new scholarship listing</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 space-y-5">
            {/* Basic Info */}
            <div>
              <h2 className="font-heading font-semibold text-white text-sm mb-4 pb-2 border-b border-white/5">Basic Information</h2>
              <div className="space-y-4">
                <div><label className={labelCls}>Scholarship Title *</label>
                  <input value={form.title} onChange={e => set('title', e.target.value)} className={inputCls} placeholder="e.g. National Merit Scholarship" required /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className={labelCls}>Provider / Organization *</label>
                    <input value={form.provider} onChange={e => set('provider', e.target.value)} className={inputCls} placeholder="Organization name" required /></div>
                  <div><label className={labelCls}>Category</label>
                    <select value={form.category} onChange={e => set('category', e.target.value)} className={inputCls}>
                      {categories.map(c => <option key={c}>{c}</option>)}
                    </select></div>
                </div>
                <div><label className={labelCls}>Description</label>
                  <textarea value={form.description} onChange={e => set('description', e.target.value)}
                    className={`${inputCls} resize-none`} rows={4} placeholder="Describe the scholarship, its purpose, and who it's for..." /></div>
              </div>
            </div>

            {/* Financial */}
            <div>
              <h2 className="font-heading font-semibold text-white text-sm mb-4 pb-2 border-b border-white/5">Financial Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div><label className={labelCls}>Award Amount ($)</label>
                  <input type="number" value={form.amount} onChange={e => set('amount', e.target.value)} className={inputCls} placeholder="e.g. 5000" /></div>
                <div><label className={labelCls}>Application Deadline *</label>
                  <input type="date" value={form.deadline} onChange={e => set('deadline', e.target.value)} className={inputCls} required /></div>
                <div><label className={labelCls}>Available Seats</label>
                  <input type="number" value={form.seats} onChange={e => set('seats', e.target.value)} className={inputCls} placeholder="e.g. 50" /></div>
                <div><label className={labelCls}>Website URL</label>
                  <input type="url" value={form.website} onChange={e => set('website', e.target.value)} className={inputCls} placeholder="https://..." /></div>
              </div>
            </div>

            {/* Eligibility */}
            <div>
              <h2 className="font-heading font-semibold text-white text-sm mb-4 pb-2 border-b border-white/5">Eligibility & Requirements</h2>
              <div className="grid grid-cols-2 gap-4">
                <div><label className={labelCls}>Minimum GPA</label>
                  <input type="number" step="0.01" min="0" max="4" value={form.gpaRequirement}
                    onChange={e => set('gpaRequirement', e.target.value)} className={inputCls} placeholder="e.g. 3.5" /></div>
                <div><label className={labelCls}>Status</label>
                  <select value={form.status} onChange={e => set('status', e.target.value)} className={inputCls}>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="DRAFT">Draft</option>
                  </select></div>
              </div>
              <div className="mt-4"><label className={labelCls}>Eligibility Criteria</label>
                <textarea value={form.eligibility} onChange={e => set('eligibility', e.target.value)}
                  className={`${inputCls} resize-none`} rows={3} placeholder="List eligibility requirements (one per line)..." /></div>
              <label className="flex items-center gap-2 mt-3 cursor-pointer">
                <input type="checkbox" checked={form.renewable} onChange={e => set('renewable', e.target.checked)} className="accent-indigo-500" />
                <span className="text-sm text-[#94A3B8]">Renewable scholarship</span>
              </label>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 text-sm">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={15} />}
                Create Scholarship
              </button>
              <Link to="/admin/scholarships" className="btn-ghost text-sm">Cancel</Link>
            </div>
          </motion.div>
        </form>
      </div>
    </div>
  );
};

export default AddScholarship;
