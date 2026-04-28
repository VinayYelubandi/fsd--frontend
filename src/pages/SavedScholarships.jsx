import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, Trash2, ArrowRight, BookmarkX } from 'lucide-react';
import toast from 'react-hot-toast';

const mockSaved = [
  { id: 1, title: 'National Merit Scholarship', provider: 'NMSC', category: 'STEM', amount: 8000, deadline: '2025-06-30' },
  { id: 3, title: 'Creative Arts Grant', provider: 'National Arts Council', category: 'Arts', amount: 5000, deadline: '2025-07-20' },
  { id: 6, title: 'Engineering Innovation Award', provider: 'Society of Engineers', category: 'Engineering', amount: 20000, deadline: '2025-09-15' },
];

const SavedScholarships = () => {
  const [saved, setSaved] = useState(mockSaved);

  const remove = (id) => {
    setSaved(p => p.filter(s => s.id !== id));
    toast.success('Removed from saved');
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-heading">Saved Scholarships</h1>
            <p className="section-subheading">{saved.length} scholarship{saved.length !== 1 ? 's' : ''} saved</p>
          </div>
          <Link to="/scholarships" className="btn-secondary text-sm flex items-center gap-2">
            Browse More <ArrowRight size={15} />
          </Link>
        </div>

        {saved.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <BookmarkX size={48} className="mx-auto text-[#475569] mb-4" />
            <p className="text-white font-semibold mb-2">No saved scholarships</p>
            <p className="text-[#64748B] text-sm mb-6">Start saving scholarships you're interested in</p>
            <Link to="/scholarships" className="btn-primary inline-flex text-sm">Browse Scholarships</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {saved.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }} className="glass-card p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="badge badge-primary text-xs mb-2">{s.category}</span>
                    <h3 className="font-heading font-semibold text-white text-sm leading-snug">{s.title}</h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{s.provider}</p>
                  </div>
                  <button onClick={() => remove(s.id)} className="p-1.5 rounded-lg text-[#64748B] hover:text-red-400 hover:bg-red-400/10 transition-colors shrink-0">
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-amber-400 font-semibold text-sm">${s.amount?.toLocaleString()}</span>
                  <span className="text-xs text-[#64748B]">Due {new Date(s.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
                <div className="flex gap-2 mt-auto">
                  <Link to={`/scholarships/${s.id}`} className="btn-ghost flex-1 text-center text-xs py-2">View Details</Link>
                  <Link to={`/apply/${s.id}`} className="btn-primary flex-1 text-center text-xs py-2">Apply Now</Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedScholarships;
