import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { scholarshipService } from '../services/scholarshipService';
import toast from 'react-hot-toast';

const categories = ['STEM', 'Arts', 'Business', 'Healthcare', 'Law', 'Engineering', 'Education', 'Sports', 'General'];

// Mock fetch — in real app, load from API
const mockData = {
  title: 'National Merit Scholarship', provider: 'NMSC', category: 'STEM',
  amount: 8000, deadline: '2025-06-30', description: 'Academic excellence award.',
  gpaRequirement: 3.5, seats: 200, website: '', renewable: true, status: 'ACTIVE', eligibility: '',
};

const EditScholarship = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(mockData);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const inputCls = 'input-field';
  const labelCls = 'text-xs font-medium text-[#94A3B8] block mb-1.5';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await scholarshipService.update(id, form);
      toast.success('Scholarship updated!');
      navigate('/admin/scholarships');
    } catch {
      toast.error('Failed to update');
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
        <h1 className="section-heading">Edit Scholarship</h1>
        <p className="section-subheading">Update scholarship details</p>

        <form onSubmit={handleSubmit}>
          <div className="glass-card p-6 space-y-4">
            <div><label className={labelCls}>Title</label>
              <input value={form.title} onChange={e => set('title', e.target.value)} className={inputCls} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelCls}>Provider</label>
                <input value={form.provider} onChange={e => set('provider', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Category</label>
                <select value={form.category} onChange={e => set('category', e.target.value)} className={inputCls}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select></div>
              <div><label className={labelCls}>Amount ($)</label>
                <input type="number" value={form.amount} onChange={e => set('amount', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Deadline</label>
                <input type="date" value={form.deadline} onChange={e => set('deadline', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Seats</label>
                <input type="number" value={form.seats} onChange={e => set('seats', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Min GPA</label>
                <input type="number" step="0.01" value={form.gpaRequirement} onChange={e => set('gpaRequirement', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Status</label>
                <select value={form.status} onChange={e => set('status', e.target.value)} className={inputCls}>
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="DRAFT">Draft</option>
                </select></div>
            </div>
            <div><label className={labelCls}>Description</label>
              <textarea value={form.description} onChange={e => set('description', e.target.value)}
                className={`${inputCls} resize-none`} rows={4} /></div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.renewable} onChange={e => set('renewable', e.target.checked)} className="accent-indigo-500" />
              <span className="text-sm text-[#94A3B8]">Renewable</span>
            </label>
            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 text-sm">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={15} />}
                Save Changes
              </button>
              <Link to="/admin/scholarships" className="btn-ghost text-sm">Cancel</Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditScholarship;
