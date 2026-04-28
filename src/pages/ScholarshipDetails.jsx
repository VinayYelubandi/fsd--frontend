import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, BookOpen, Users, MapPin, ArrowLeft, Clock, CheckCircle, FileText, Bookmark } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

// Mock scholarship details
const mockDetails = {
  1: {
    id: 1, title: 'National Merit Scholarship Program', provider: 'National Merit Scholarship Corp',
    category: 'STEM', amount: 8000, deadline: '2025-06-30',
    description: 'The National Merit Scholarship Program is an academic competition for recognition and scholarships. High school students enter the program by taking the Preliminary SAT/National Merit Scholarship Qualifying Test (PSAT/NMSQT).',
    eligibility: ['U.S. Citizens or permanent residents', 'GPA of 3.5 or above', 'SAT score 1400+', 'Enrolled full-time at accredited institution', 'Demonstrated financial need'],
    documents: ['Official Transcripts', 'SAT/ACT Scores', 'Recommendation Letters (2)', 'Personal Statement', 'Financial Aid Forms'],
    gpaRequirement: 3.5, seats: 200, applicants: 1450, location: 'Nationwide',
    website: '#', renewable: true, renewalCriteria: 'Maintain 3.5 GPA',
  },
};

const ScholarshipDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [saved, setSaved] = useState(false);
  const scholarship = mockDetails[id] || mockDetails[1];
  const daysLeft = Math.ceil((new Date(scholarship.deadline) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Back */}
        <Link to="/scholarships" className="inline-flex items-center gap-2 text-[#64748B] hover:text-white text-sm mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to Scholarships
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-5">
            {/* Header card */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="badge badge-primary mb-2">{scholarship.category}</span>
                  <h1 className="font-heading font-bold text-2xl text-white leading-tight">{scholarship.title}</h1>
                  <p className="text-[#64748B] mt-1">{scholarship.provider}</p>
                </div>
                <button onClick={() => { setSaved(!saved); toast.success(saved ? 'Removed' : 'Saved!'); }}
                  className={`p-2.5 rounded-xl border transition-all shrink-0 ${saved ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/4 border-white/10 text-[#64748B] hover:text-white'}`}>
                  <Bookmark size={20} />
                </button>
              </div>

              {/* Key metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: DollarSign, label: 'Award Amount', value: `$${scholarship.amount?.toLocaleString()}`, color: '#F59E0B' },
                  { icon: Calendar, label: 'Deadline', value: new Date(scholarship.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), color: daysLeft <= 15 ? '#EF4444' : '#4F46E5' },
                  { icon: Users, label: 'Applicants', value: scholarship.applicants?.toLocaleString(), color: '#06B6D4' },
                  { icon: BookOpen, label: 'Available Seats', value: scholarship.seats, color: '#10B981' },
                ].map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="p-3 rounded-xl bg-white/4 border border-white/6">
                    <Icon size={16} style={{ color }} className="mb-1.5" />
                    <p className="text-xs text-[#64748B] mb-0.5">{label}</p>
                    <p className="font-semibold text-white text-sm">{value}</p>
                  </div>
                ))}
              </div>

              {daysLeft <= 30 && daysLeft > 0 && (
                <div className={`mt-4 flex items-center gap-2 px-3 py-2 rounded-xl text-sm
                  ${daysLeft <= 7 ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'}`}>
                  <Clock size={15} />
                  <span>{daysLeft <= 7 ? '⚠️ ' : ''}Only <strong>{daysLeft} days</strong> left to apply!</span>
                </div>
              )}
            </motion.div>

            {/* Description */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="glass-card p-6">
              <h2 className="font-heading font-semibold text-white mb-3">About This Scholarship</h2>
              <p className="text-[#94A3B8] leading-relaxed text-sm">{scholarship.description}</p>
              {scholarship.renewable && (
                <div className="mt-4 flex items-center gap-2 text-sm text-green-400 bg-green-400/10 rounded-xl px-3 py-2.5">
                  <CheckCircle size={15} />
                  <span>Renewable — {scholarship.renewalCriteria}</span>
                </div>
              )}
            </motion.div>

            {/* Eligibility */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="glass-card p-6">
              <h2 className="font-heading font-semibold text-white mb-4">Eligibility Requirements</h2>
              <ul className="space-y-2.5">
                {scholarship.eligibility?.map((req, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#94A3B8]">
                    <CheckCircle size={15} className="text-indigo-400 shrink-0" /> {req}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Required Documents */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="glass-card p-6">
              <h2 className="font-heading font-semibold text-white mb-4">Required Documents</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {scholarship.documents?.map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-[#94A3B8] bg-white/3 rounded-xl px-3 py-2.5">
                    <FileText size={14} className="text-cyan-400 shrink-0" /> {doc}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
              className="glass-card p-6 sticky top-24">
              <div className="progress-bar-track mb-2">
                <div className="progress-bar-fill" style={{ width: `${Math.min(100, (scholarship.applicants / (scholarship.seats * 10)) * 100)}%` }} />
              </div>
              <p className="text-xs text-[#64748B] mb-5">
                {scholarship.applicants?.toLocaleString()} applicants for {scholarship.seats} seats
              </p>

              {isAuthenticated ? (
                <Link to={`/apply/${scholarship.id}`} className="btn-primary w-full text-center block py-3 text-sm">
                  Apply Now
                </Link>
              ) : (
                <div className="space-y-2">
                  <Link to="/login" className="btn-primary w-full text-center block py-3 text-sm">Login to Apply</Link>
                  <Link to="/register" className="btn-ghost w-full text-center block py-3 text-sm">Create Account</Link>
                </div>
              )}

              <div className="mt-5 pt-5 border-t border-white/5 space-y-3">
                {[
                  { icon: MapPin, label: 'Location', value: scholarship.location },
                  { icon: BookOpen, label: 'Min GPA', value: scholarship.gpaRequirement ? `${scholarship.gpaRequirement}+` : 'No requirement' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon size={15} className="text-[#475569] shrink-0" />
                    <div>
                      <p className="text-xs text-[#475569]">{label}</p>
                      <p className="text-sm text-white font-medium">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipDetails;
