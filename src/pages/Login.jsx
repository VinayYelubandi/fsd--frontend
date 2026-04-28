import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, GraduationCap, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/* ── Reusable input with left icon ───────────────────────── */
const IconInput = ({ id, type = 'text', icon: Icon, placeholder, value, onChange, error, rightEl }) => (
  <div style={{ position: 'relative' }}>
    {/* Icon */}
    <span style={{
      position: 'absolute', left: '13px',
      top: '50%', transform: 'translateY(-50%)',
      display: 'flex', alignItems: 'center', pointerEvents: 'none',
      color: '#475569', zIndex: 1,
    }}>
      <Icon size={16} />
    </span>
    {/* Input */}
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      autoComplete="off"
      style={{
        width: '100%',
        background: 'rgba(15,23,42,0.8)',
        border: `1px solid ${error ? 'rgba(239,68,68,0.5)' : 'rgba(51,65,85,0.8)'}`,
        color: '#F8FAFC',
        padding: '11px 42px 11px 40px',
        borderRadius: '10px',
        fontSize: '14px',
        outline: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxSizing: 'border-box',
      }}
      onFocus={e => {
        e.target.style.borderColor = '#4F46E5';
        e.target.style.boxShadow = '0 0 0 3px rgba(79,70,229,0.2)';
      }}
      onBlur={e => {
        e.target.style.borderColor = error ? 'rgba(239,68,68,0.5)' : 'rgba(51,65,85,0.8)';
        e.target.style.boxShadow = 'none';
      }}
    />
    {/* Right element (eye toggle) */}
    {rightEl && (
      <span style={{
        position: 'absolute', right: '13px',
        top: '50%', transform: 'translateY(-50%)',
        display: 'flex', alignItems: 'center',
        color: '#475569', cursor: 'pointer',
      }}>
        {rightEl}
      </span>
    )}
  </div>
);

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await login(form);
      navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch {
      // error handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F172A', position: 'relative', overflow: 'hidden' }}>
      <div className="mesh-bg" />

      {/* Decorative orbs */}
      <div style={{ position: 'absolute', width: 288, height: 288, borderRadius: '50%', opacity: 0.2, top: -80, left: -80, background: 'radial-gradient(circle, #4F46E5, transparent)' }} />
      <div style={{ position: 'absolute', width: 288, height: 288, borderRadius: '50%', opacity: 0.1, bottom: -80, right: -80, background: 'radial-gradient(circle, #06B6D4, transparent)' }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 420, margin: '0 16px' }}>

        {/* Card */}
        <div className="glass-card" style={{ padding: '36px 32px' }}>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16, margin: '0 auto 16px',
              background: 'linear-gradient(135deg, #4F46E5, #06B6D4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 30px rgba(79,70,229,0.4)',
            }}>
              <GraduationCap size={26} color="white" />
            </div>
            <h1 style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: 24, color: '#F8FAFC', margin: 0 }}>Welcome Back</h1>
            <p style={{ color: '#64748B', fontSize: 13, marginTop: 6 }}>Sign in to your Hub of Scholarships account</p>
          </div>

          {/* Demo hint */}
          <div style={{
            marginBottom: 24, padding: '10px 14px', borderRadius: 12,
            background: 'rgba(79,70,229,0.1)', border: '1px solid rgba(79,70,229,0.2)',
            fontSize: 12, color: '#A5B4FC', textAlign: 'center', lineHeight: 1.7,
          }}>
            Demo: <code style={{ fontFamily: 'monospace' }}>admin@scholar.com / admin123</code>
            <span style={{ color: '#334155', margin: '0 6px' }}>|</span>
            <code style={{ fontFamily: 'monospace' }}>student@scholar.com / student123</code>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                Email Address
              </label>
              <IconInput
                id="login-email"
                type="email"
                icon={Mail}
                placeholder="you@example.com"
                value={form.email}
                error={errors.email}
                onChange={e => { setForm(p => ({ ...p, email: e.target.value })); setErrors(p => ({ ...p, email: '' })); }}
              />
              {errors.email && <p style={{ fontSize: 11, color: '#F87171', marginTop: 4 }}>{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8' }}>Password</label>
                <Link to="/forgot-password" style={{ fontSize: 12, color: '#6366F1', textDecoration: 'none' }}>
                  Forgot password?
                </Link>
              </div>
              <IconInput
                id="login-password"
                type={showPwd ? 'text' : 'password'}
                icon={Lock}
                placeholder="Enter your password"
                value={form.password}
                error={errors.password}
                onChange={e => { setForm(p => ({ ...p, password: e.target.value })); setErrors(p => ({ ...p, password: '' })); }}
                rightEl={
                  <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: '#64748B', display: 'flex' }}>
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                }
              />
              {errors.password && <p style={{ fontSize: 11, color: '#F87171', marginTop: 4 }}>{errors.password}</p>}
            </div>

            {/* Submit */}
            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              style={{
                marginTop: 8, width: '100%', height: 44,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                background: 'linear-gradient(135deg, #4F46E5, #6366F1)',
                color: 'white', fontWeight: 600, fontSize: 15,
                border: 'none', borderRadius: 10, cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 15px rgba(79,70,229,0.35)',
                transition: 'all 0.3s',
                opacity: loading ? 0.75 : 1,
              }}>
              {loading ? (
                <div style={{ width: 20, height: 20, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
              ) : (
                <> Sign In <ArrowRight size={16} /> </>
              )}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 13, color: '#64748B', marginTop: 24 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#818CF8', fontWeight: 600, textDecoration: 'none' }}>
              Sign up free
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
