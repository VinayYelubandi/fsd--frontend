import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, BookOpen, ArrowRight, Bookmark, BookmarkCheck, Clock } from 'lucide-react';
import { useState } from 'react';
import { scholarshipService } from '../services/scholarshipService';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const categoryColors = {
  STEM:        { text: '#22D3EE', bg: 'rgba(34,211,238,0.10)', border: 'rgba(34,211,238,0.25)' },
  Arts:        { text: '#F472B6', bg: 'rgba(244,114,182,0.10)', border: 'rgba(244,114,182,0.25)' },
  Business:    { text: '#FBBF24', bg: 'rgba(251,191,36,0.10)', border: 'rgba(251,191,36,0.25)' },
  Healthcare:  { text: '#34D399', bg: 'rgba(52,211,153,0.10)', border: 'rgba(52,211,153,0.25)' },
  Law:         { text: '#A78BFA', bg: 'rgba(167,139,250,0.10)', border: 'rgba(167,139,250,0.25)' },
  Engineering: { text: '#60A5FA', bg: 'rgba(96,165,250,0.10)', border: 'rgba(96,165,250,0.25)' },
  Education:   { text: '#FB923C', bg: 'rgba(251,146,60,0.10)',  border: 'rgba(251,146,60,0.25)' },
  Sports:      { text: '#F87171', bg: 'rgba(248,113,113,0.10)', border: 'rgba(248,113,113,0.25)' },
  default:     { text: '#818CF8', bg: 'rgba(129,140,248,0.10)', border: 'rgba(129,140,248,0.25)' },
};

const getDaysLeft = (deadline) => {
  if (!deadline) return null;
  return Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
};

const InfoPill = ({ icon: Icon, iconColor, text, bg }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: '5px',
    background: bg || 'rgba(255,255,255,0.05)',
    borderRadius: '8px', padding: '4px 10px',
  }}>
    <Icon size={12} style={{ color: iconColor, flexShrink: 0, display: 'block' }} />
    <span style={{ fontSize: '12px', color: '#94A3B8', whiteSpace: 'nowrap' }}>{text}</span>
  </div>
);

const ScholarshipCard = ({ scholarship, index = 0 }) => {
  const { isAuthenticated } = useAuth();
  const [saved, setSaved] = useState(scholarship.saved || false);
  const [saving, setSaving] = useState(false);

  const daysLeft = getDaysLeft(scholarship.deadline);
  const cat = categoryColors[scholarship.category] || categoryColors.default;

  const deadlineText = daysLeft === null ? null
    : daysLeft > 0 ? `${daysLeft} days left`
    : 'Deadline passed';

  const deadlineColor = daysLeft !== null && daysLeft <= 7 ? '#F87171'
    : daysLeft !== null && daysLeft <= 30 ? '#FBBF24'
    : '#94A3B8';

  const deadlineBg = daysLeft !== null && daysLeft <= 7 ? 'rgba(248,113,113,0.12)'
    : daysLeft !== null && daysLeft <= 30 ? 'rgba(251,191,36,0.10)'
    : 'rgba(255,255,255,0.05)';

  const toggleSave = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error('Please login to save scholarships'); return; }
    setSaving(true);
    try {
      if (saved) {
        await scholarshipService.unsave(scholarship.id);
        setSaved(false);
        toast.success('Removed from saved');
      } else {
        await scholarshipService.save(scholarship.id);
        setSaved(true);
        toast.success('Scholarship saved!');
      }
    } catch {
      toast.error('Failed to update');
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      style={{
        background: 'rgba(30,41,59,0.65)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '14px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
      }}>

      {/* Hover glow */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at top right, rgba(79,70,229,0.08), transparent 60%)',
      }} />

      {/* ── Header ─────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Category badge */}
          <span style={{
            display: 'inline-block',
            fontSize: '11px', fontWeight: 600, letterSpacing: '0.04em',
            color: cat.text, background: cat.bg,
            border: `1px solid ${cat.border}`,
            borderRadius: '999px', padding: '2px 10px',
            marginBottom: '8px',
          }}>
            {scholarship.category || 'General'}
          </span>
          {/* Title */}
          <h3 style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: '15px', fontWeight: 600,
            color: '#F1F5F9', lineHeight: 1.35,
            display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
            margin: 0,
          }}>
            {scholarship.title}
          </h3>
          {/* Provider */}
          <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {scholarship.provider}
          </p>
        </div>
        {/* Bookmark */}
        <button onClick={toggleSave} disabled={saving} style={{
          flexShrink: 0, padding: '7px', borderRadius: '10px', border: 'none',
          background: saved ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.04)',
          color: saved ? '#818CF8' : '#64748B',
          cursor: 'pointer', display: 'flex', alignItems: 'center',
          transition: 'all 0.2s',
        }}>
          {saved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
        </button>
      </div>

      {/* ── Description ────────────────────────────── */}
      <p style={{
        fontSize: '13px', color: '#94A3B8', lineHeight: 1.6, margin: 0,
        display: '-webkit-box', WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>
        {scholarship.description || 'No description available.'}
      </p>

      {/* ── Info Pills ─────────────────────────────── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {/* Amount */}
        <InfoPill
          icon={DollarSign} iconColor="#FBBF24"
          text={scholarship.amount ? `$${Number(scholarship.amount).toLocaleString()}` : 'Varies'}
        />
        {/* Deadline countdown */}
        {deadlineText && (
          <InfoPill
            icon={Clock} iconColor={deadlineColor}
            text={deadlineText} bg={deadlineBg}
          />
        )}
        {/* GPA */}
        {scholarship.gpaRequirement && (
          <InfoPill
            icon={BookOpen} iconColor="#22D3EE"
            text={`GPA ${scholarship.gpaRequirement}+`}
          />
        )}
      </div>

      {/* ── Footer ─────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginTop: 'auto', paddingTop: '12px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        {scholarship.deadline && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={13} style={{ color: '#475569', flexShrink: 0 }} />
            <span style={{ fontSize: '12px', color: '#64748B' }}>
              Due {new Date(scholarship.deadline).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric', year: 'numeric'
              })}
            </span>
          </div>
        )}
        <Link
          to={`/scholarships/${scholarship.id}`}
          style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            fontSize: '13px', fontWeight: 600, color: '#818CF8',
            textDecoration: 'none', marginLeft: 'auto',
            transition: 'color 0.2s',
          }}
          onMouseOver={e => e.currentTarget.style.color = '#A5B4FC'}
          onMouseOut={e => e.currentTarget.style.color = '#818CF8'}
        >
          View Details <ArrowRight size={14} />
        </Link>
      </div>
    </motion.div>
  );
};

export default ScholarshipCard;
