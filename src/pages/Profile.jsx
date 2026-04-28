import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, GraduationCap, Save, Camera, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    institution: user?.institution || '',
    major: user?.major || '',
    gpa: user?.gpa || '',
    bio: user?.bio || '',
  });
  const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const setPwd = (k, v) => setPwdForm(p => ({ ...p, [k]: v }));

  const saveProfile = async () => {
    setSaving(true);
    try {
      const { data } = await authService.updateProfile(form);
      updateUser(data);
      toast.success('Profile updated successfully!');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async () => {
    if (pwdForm.newPassword !== pwdForm.confirmPassword) { toast.error('Passwords do not match'); return; }
    if (pwdForm.newPassword.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setSaving(true);
    try {
      await authService.changePassword(pwdForm);
      toast.success('Password changed successfully!');
      setPwdForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch {
      toast.error('Failed to change password');
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'input-field';
  const inputIconCls = 'input-field input-icon-left';
  const labelCls = 'text-xs font-medium text-[#94A3B8] block mb-1.5';

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="section-heading">My Profile</h1>
        <p className="section-subheading">Manage your account information and preferences</p>

        {/* Avatar + name */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-6 flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl font-bold">
              {form.firstName[0]}{form.lastName[0]}
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-indigo-500 flex items-center justify-center text-white hover:bg-indigo-600 transition-colors">
              <Camera size={13} />
            </button>
          </div>
          <div>
            <p className="font-heading font-bold text-xl text-white">{form.firstName} {form.lastName}</p>
            <p className="text-[#64748B] text-sm">{user?.email}</p>
            <span className="badge badge-primary mt-1.5 text-xs">{user?.role}</span>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'profile', label: 'Personal Info', icon: User },
            { id: 'academic', label: 'Academic Info', icon: GraduationCap },
            { id: 'security', label: 'Security', icon: Lock },
          ].map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all border
                ${activeTab === id ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/4 border-white/8 text-[#64748B] hover:text-white'}`}>
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={activeTab}
          className="glass-card p-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className={labelCls}>First Name</label>
                  <div className="relative"><User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" />
                    <input value={form.firstName} onChange={e => set('firstName', e.target.value)} className={inputIconCls} /></div></div>
                <div><label className={labelCls}>Last Name</label>
                  <input value={form.lastName} onChange={e => set('lastName', e.target.value)} className={inputCls} /></div>
              </div>
              <div><label className={labelCls}>Email Address</label>
                <div className="relative"><Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" />
                  <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className={inputIconCls} /></div></div>
              <div><label className={labelCls}>Phone</label>
                <div className="relative"><Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" />
                  <input value={form.phone} onChange={e => set('phone', e.target.value)} className={inputIconCls} placeholder="+1 234 567 8900" /></div></div>
              <div><label className={labelCls}>Address</label>
                <div className="relative"><MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" />
                  <input value={form.address} onChange={e => set('address', e.target.value)} className={inputIconCls} /></div></div>
              <div><label className={labelCls}>Bio</label>
                <textarea value={form.bio} onChange={e => set('bio', e.target.value)}
                  className={`${inputCls} resize-none`} rows={3} placeholder="Tell us about yourself..." /></div>
            </div>
          )}

          {activeTab === 'academic' && (
            <div className="space-y-4">
              <div><label className={labelCls}>Institution</label>
                <input value={form.institution} onChange={e => set('institution', e.target.value)} className={inputCls} placeholder="University name" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className={labelCls}>Major</label>
                  <input value={form.major} onChange={e => set('major', e.target.value)} className={inputCls} placeholder="e.g. Computer Science" /></div>
                <div><label className={labelCls}>GPA</label>
                  <input type="number" step="0.01" min="0" max="4" value={form.gpa}
                    onChange={e => set('gpa', e.target.value)} className={inputCls} placeholder="3.8" /></div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4">
              <div><label className={labelCls}>Current Password</label>
                <div className="relative"><Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]" />
                  <input type={showPwd ? 'text' : 'password'} value={pwdForm.currentPassword}
                    onChange={e => setPwd('currentPassword', e.target.value)} className={inputIconCls} /></div></div>
              <div><label className={labelCls}>New Password</label>
                <input type={showPwd ? 'text' : 'password'} value={pwdForm.newPassword}
                  onChange={e => setPwd('newPassword', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Confirm New Password</label>
                <input type={showPwd ? 'text' : 'password'} value={pwdForm.confirmPassword}
                  onChange={e => setPwd('confirmPassword', e.target.value)} className={inputCls} /></div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={showPwd} onChange={e => setShowPwd(e.target.checked)} className="accent-indigo-500" />
                <span className="text-xs text-[#64748B]">Show passwords</span>
              </label>
              <button onClick={changePassword} disabled={saving} className="btn-primary flex items-center gap-2 text-sm">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Lock size={15} />}
                Change Password
              </button>
            </div>
          )}

          {activeTab !== 'security' && (
            <div className="mt-6 pt-6 border-t border-white/5">
              <button onClick={saveProfile} disabled={saving} className="btn-primary flex items-center gap-2 text-sm">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={15} />}
                Save Changes
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
