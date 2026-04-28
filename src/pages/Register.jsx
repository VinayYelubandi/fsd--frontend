import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, User, GraduationCap, Phone, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    password: '', confirmPassword: '', role: 'STUDENT',
  });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!form.email) e.email = 'Required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password || form.password.length < 6) e.password = 'Min 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { confirmPassword, ...payload } = form;
      const user = await register(payload);
      navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch {
      // handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-8"
      style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="absolute w-80 h-80 rounded-full opacity-15 -top-10 right-10"
        style={{ background: 'radial-gradient(circle, #4F46E5, transparent)' }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-xl mx-4">
        <div className="glass-card p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-3"
              style={{ boxShadow: '0 0 30px rgba(79,70,229,0.4)' }}>
              <GraduationCap size={26} className="text-white" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-white">Create Account</h1>
            <p className="text-[#64748B] text-sm mt-1">Join Hub of Scholarships and discover opportunities</p>
          </div>

          {/* Role toggle */}
          <div className="flex gap-2 mb-6 p-1 rounded-xl bg-white/4">
            {['STUDENT', 'ADMIN'].map(r => (
              <button key={r} type="button" onClick={() => set('role', r)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${form.role === r ? 'bg-indigo-500 text-white shadow-lg' : 'text-[#94A3B8] hover:text-white'}`}>
                {r === 'STUDENT' ? '🎓 Student' : '⚙️ Admin'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: 'firstName', label: 'First Name', placeholder: 'John' },
                { k: 'lastName', label: 'Last Name', placeholder: 'Doe' },
              ].map(({ k, label, placeholder }) => (
                <div key={k}>
                  <label className="text-xs font-medium text-[#94A3B8] block mb-1.5">{label}</label>
                  <div className="relative">
                    <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" />
                    <input type="text" value={form[k]} onChange={e => set(k, e.target.value)}
                      className={`input-field input-icon-left text-sm ${errors[k] ? 'border-red-500/50' : ''}`}
                      placeholder={placeholder} />
                  </div>
                  {errors[k] && <p className="text-xs text-red-400 mt-1">{errors[k]}</p>}
                </div>
              ))}
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-medium text-[#94A3B8] block mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569]" />
                <input id="reg-email" type="email" value={form.email} onChange={e => set('email', e.target.value)}
                  className={`input-field input-icon-left ${errors.email ? 'border-red-500/50' : ''}`}
                  placeholder="you@example.com" />
              </div>
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="text-xs font-medium text-[#94A3B8] block mb-1.5">Phone (Optional)</label>
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569]" />
                <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)}
                  className="input-field input-icon-left" placeholder="+1 234 567 8900" />
              </div>
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: 'password', label: 'Password', placeholder: 'Min 6 chars' },
                { k: 'confirmPassword', label: 'Confirm Password', placeholder: 'Repeat password' },
              ].map(({ k, label, placeholder }) => (
                <div key={k}>
                  <label className="text-xs font-medium text-[#94A3B8] block mb-1.5">{label}</label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" />
                    <input type={showPwd ? 'text' : 'password'} value={form[k]}
                      onChange={e => set(k, e.target.value)}
                      className={`input-field input-icon-left text-sm ${errors[k] ? 'border-red-500/50' : ''}`}
                      placeholder={placeholder} />
                  </div>
                  {errors[k] && <p className="text-xs text-red-400 mt-1">{errors[k]}</p>}
                </div>
              ))}
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={showPwd} onChange={e => setShowPwd(e.target.checked)}
                className="w-4 h-4 accent-indigo-500 rounded" />
              <span className="text-xs text-[#64748B]">Show passwords</span>
            </label>

            <button id="register-submit" type="submit" disabled={loading}
              className="btn-primary w-full h-11 flex items-center justify-center gap-2 mt-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <> Create Account <ArrowRight size={16} /> </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-[#64748B] mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
