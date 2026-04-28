import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, FileText, CheckCircle, Send, X } from 'lucide-react';
import { applicationService } from '../services/applicationService';
import toast from 'react-hot-toast';

const steps = ['Personal Info', 'Academic Info', 'Documents', 'Review & Submit'];

const ApplyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: '', dateOfBirth: '', phone: '', address: '', city: '', state: '', zipCode: '',
    institution: '', major: '', gpa: '', graduationYear: '', currentYear: '',
    statement: '', financialNeed: '', achievements: '',
    documents: [],
  });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleFileAdd = (e) => {
    const files = Array.from(e.target.files);
    setForm(p => ({ ...p, documents: [...p.documents, ...files.map(f => f.name)] }));
    toast.success(`${files.length} document(s) added`);
  };

  const removeDoc = (i) => setForm(p => ({ ...p, documents: p.documents.filter((_, idx) => idx !== i) }));

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await applicationService.apply(id, form);
      toast.success('Application submitted successfully! 🎉');
      navigate('/my-applications');
    } catch {
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = 'input-field';
  const labelCls = 'text-xs font-medium text-[#94A3B8] block mb-1.5';

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelCls}>Full Name</label>
                <input value={form.fullName} onChange={e => set('fullName', e.target.value)} className={inputCls} placeholder="John Doe" /></div>
              <div><label className={labelCls}>Date of Birth</label>
                <input type="date" value={form.dateOfBirth} onChange={e => set('dateOfBirth', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Phone</label>
                <input value={form.phone} onChange={e => set('phone', e.target.value)} className={inputCls} placeholder="+1 234 567 8900" /></div>
              <div><label className={labelCls}>State</label>
                <input value={form.state} onChange={e => set('state', e.target.value)} className={inputCls} placeholder="California" /></div>
            </div>
            <div><label className={labelCls}>Address</label>
              <input value={form.address} onChange={e => set('address', e.target.value)} className={inputCls} placeholder="123 Main Street" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className={labelCls}>City</label>
                <input value={form.city} onChange={e => set('city', e.target.value)} className={inputCls} placeholder="Los Angeles" /></div>
              <div><label className={labelCls}>ZIP Code</label>
                <input value={form.zipCode} onChange={e => set('zipCode', e.target.value)} className={inputCls} placeholder="90001" /></div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            <div><label className={labelCls}>Institution / University</label>
              <input value={form.institution} onChange={e => set('institution', e.target.value)} className={inputCls} placeholder="University of California" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelCls}>Major / Field of Study</label>
                <input value={form.major} onChange={e => set('major', e.target.value)} className={inputCls} placeholder="Computer Science" /></div>
              <div><label className={labelCls}>Current GPA</label>
                <input type="number" step="0.01" min="0" max="4" value={form.gpa} onChange={e => set('gpa', e.target.value)} className={inputCls} placeholder="3.8" /></div>
              <div><label className={labelCls}>Current Year</label>
                <select value={form.currentYear} onChange={e => set('currentYear', e.target.value)} className={inputCls}>
                  <option value="">Select year</option>
                  {['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'].map(y => <option key={y}>{y}</option>)}
                </select></div>
              <div><label className={labelCls}>Expected Graduation</label>
                <input type="number" value={form.graduationYear} onChange={e => set('graduationYear', e.target.value)} className={inputCls} placeholder="2027" /></div>
            </div>
            <div><label className={labelCls}>Personal Statement</label>
              <textarea value={form.statement} onChange={e => set('statement', e.target.value)}
                className={`${inputCls} resize-none`} rows={4}
                placeholder="Describe your goals, achievements, and why you deserve this scholarship..." /></div>
            <div><label className={labelCls}>Financial Need Statement</label>
              <textarea value={form.financialNeed} onChange={e => set('financialNeed', e.target.value)}
                className={`${inputCls} resize-none`} rows={3}
                placeholder="Briefly describe your financial situation..." /></div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-white/10 rounded-2xl p-8 text-center hover:border-indigo-500/40 transition-colors">
              <Upload size={32} className="mx-auto text-[#475569] mb-3" />
              <p className="text-sm text-white font-medium mb-1">Upload Documents</p>
              <p className="text-xs text-[#64748B] mb-4">Transcripts, recommendation letters, ID, and more</p>
              <label className="btn-primary cursor-pointer text-sm px-5 py-2.5">
                <input type="file" multiple className="hidden" onChange={handleFileAdd} accept=".pdf,.doc,.docx,.jpg,.png" />
                Choose Files
              </label>
            </div>
            {form.documents.length > 0 && (
              <div className="space-y-2">
                {form.documents.map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/4 border border-white/6">
                    <FileText size={16} className="text-indigo-400 shrink-0" />
                    <span className="text-sm text-[#CBD5E1] flex-1 truncate">{doc}</span>
                    <button onClick={() => removeDoc(i)} className="text-[#475569] hover:text-red-400 transition-colors"><X size={15} /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="glass-card p-4 space-y-3">
              <h3 className="font-semibold text-white text-sm">Review Your Application</h3>
              {[
                { label: 'Name', value: form.fullName },
                { label: 'Institution', value: form.institution },
                { label: 'Major', value: form.major },
                { label: 'GPA', value: form.gpa },
                { label: 'Documents', value: `${form.documents.length} file(s) uploaded` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-[#64748B]">{label}</span>
                  <span className="text-white font-medium">{value || '—'}</span>
                </div>
              ))}
            </div>
            <div className="flex items-start gap-3 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <CheckCircle size={18} className="text-amber-400 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-300">
                By submitting, you confirm that all information provided is accurate and complete.
              </p>
            </div>
          </div>
        );

      default: return null;
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-2xl mx-auto">
        <Link to={`/scholarships/${id}`} className="inline-flex items-center gap-2 text-[#64748B] hover:text-white text-sm mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to Scholarship
        </Link>

        <div className="glass-card p-8">
          {/* Progress steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                    ${i < step ? 'bg-indigo-500 border-indigo-500 text-white' : i === step ? 'border-indigo-400 text-indigo-400' : 'border-white/15 text-[#475569]'}`}>
                    {i < step ? <CheckCircle size={14} /> : i + 1}
                  </div>
                  {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-indigo-500' : 'bg-white/10'}`} style={{ minWidth: '2rem' }} />}
                </div>
              ))}
            </div>
            <div className="flex justify-between">
              {steps.map((s, i) => (
                <span key={s} className={`text-xs font-medium ${i === step ? 'text-indigo-300' : 'text-[#475569]'}`}>{s}</span>
              ))}
            </div>
          </div>

          <h2 className="font-heading font-bold text-xl text-white mb-6">{steps[step]}</h2>

          {renderStep()}

          <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
            <button onClick={() => setStep(p => p - 1)} disabled={step === 0} className="btn-ghost disabled:opacity-40">
              Back
            </button>
            {step < steps.length - 1 ? (
              <button onClick={() => setStep(p => p + 1)} className="btn-primary">Continue</button>
            ) : (
              <button onClick={handleSubmit} disabled={submitting}
                className="btn-primary flex items-center gap-2">
                {submitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send size={15} />}
                Submit Application
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyForm;
