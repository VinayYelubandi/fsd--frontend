import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, Grid, List, ChevronLeft, ChevronRight } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import ScholarshipCard from '../components/ScholarshipCard';
import Loader from '../components/Loader';
import { scholarshipService } from '../services/scholarshipService';

// Mock data for UI demonstration
const mockScholarships = [
  { id: 1, title: 'National Merit Scholarship Program', provider: 'National Merit Scholarship Corp', category: 'STEM', amount: 8000, deadline: '2025-06-30', description: 'For academically talented students who demonstrate exceptional ability and potential for educational and professional achievement.', gpaRequirement: 3.5 },
  { id: 2, title: 'STEM Excellence Award', provider: 'Tech Foundation USA', category: 'STEM', amount: 12000, deadline: '2025-05-15', description: 'Supporting the next generation of science and technology leaders through substantial financial assistance.', gpaRequirement: 3.7 },
  { id: 3, title: 'Creative Arts Grant', provider: 'National Arts Council', category: 'Arts', amount: 5000, deadline: '2025-07-20', description: 'Empowering creative minds to pursue their artistic passions through dedicated financial support.', gpaRequirement: 3.0 },
  { id: 4, title: 'Future Business Leaders Fund', provider: 'Chamber of Commerce', category: 'Business', amount: 10000, deadline: '2025-08-01', description: 'Investing in future business leaders who demonstrate entrepreneurial spirit and academic excellence.' },
  { id: 5, title: 'Healthcare Heroes Scholarship', provider: 'National Health Foundation', category: 'Healthcare', amount: 15000, deadline: '2025-05-31', description: 'For aspiring healthcare professionals committed to making a difference in patient care and community health.', gpaRequirement: 3.6 },
  { id: 6, title: 'Engineering Innovation Award', provider: 'Society of Engineers', category: 'Engineering', amount: 20000, deadline: '2025-09-15', description: 'Recognizing exceptional engineering students who push boundaries and develop innovative solutions to real-world problems.', gpaRequirement: 3.8 },
  { id: 7, title: 'Law School Access Scholarship', provider: 'Bar Association', category: 'Law', amount: 18000, deadline: '2025-08-30', description: 'Making legal education accessible to talented students from diverse backgrounds.', gpaRequirement: 3.5 },
  { id: 8, title: 'Athletic Excellence Grant', provider: 'Sports Foundation', category: 'Sports', amount: 6000, deadline: '2025-06-15', description: 'Recognizing student athletes who excel both on the field and in the classroom.' },
  { id: 9, title: 'Educational Leadership Program', provider: 'Teachers Association', category: 'Education', amount: 8500, deadline: '2025-07-10', description: 'Supporting future educators who are passionate about transforming learning experiences.', gpaRequirement: 3.4 },
];

const Scholarships = () => {
  const [scholarships, setScholarships] = useState(mockScholarships);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const perPage = 6;

  const handleSearch = ({ query, category, amount }) => {
    let filtered = mockScholarships;
    if (query) filtered = filtered.filter(s =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.provider.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase())
    );
    if (category) filtered = filtered.filter(s => s.category === category);
    setScholarships(filtered);
    setPage(1);
  };

  const total = Math.ceil(scholarships.length / perPage);
  const displayed = scholarships.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="min-h-screen pt-20 px-4 pb-12" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="font-heading font-bold text-4xl text-white mb-2">
            Browse <span className="gradient-text">Scholarships</span>
          </h1>
          <p className="text-[#64748B]">Discover {mockScholarships.length}+ scholarships tailored for your success</p>
        </motion.div>

        {/* Search */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#64748B]">
            Showing <span className="text-white font-medium">{scholarships.length}</span> scholarships
          </p>
          <div className="flex items-center gap-2">
            {[
              { mode: 'grid', Icon: Grid },
              { mode: 'list', Icon: List },
            ].map(({ mode, Icon }) => (
              <button key={mode} onClick={() => setViewMode(mode)}
                className={`p-2 rounded-lg border transition-colors ${viewMode === mode ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/4 border-white/8 text-[#64748B] hover:text-white'}`}>
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <Loader />
        ) : scholarships.length === 0 ? (
          <div className="text-center py-20">
            <Filter size={40} className="mx-auto text-[#475569] mb-3" />
            <p className="text-[#64748B] font-medium">No scholarships found</p>
            <p className="text-sm text-[#475569] mt-1">Try adjusting your search filters</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5' : 'flex flex-col gap-4'}>
            {displayed.map((s, i) => <ScholarshipCard key={s.id} scholarship={s} index={i} />)}
          </div>
        )}

        {/* Pagination */}
        {total > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="btn-ghost p-2 disabled:opacity-40">
              <ChevronLeft size={18} />
            </button>
            {[...Array(total)].map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${page === i + 1 ? 'gradient-primary text-white' : 'btn-ghost'}`}>
                {i + 1}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(total, p + 1))} disabled={page === total}
              className="btn-ghost p-2 disabled:opacity-40">
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scholarships;
