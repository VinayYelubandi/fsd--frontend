import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Eye, DollarSign, Calendar, Users } from 'lucide-react';
import { scholarshipService } from '../services/scholarshipService';
import toast from 'react-hot-toast';

const mockScholarships = [
  { id: 1, title: 'National Merit Scholarship', provider: 'NMSC', category: 'STEM', amount: 8000, deadline: '2025-06-30', applicants: 245, status: 'ACTIVE' },
  { id: 2, title: 'STEM Excellence Award', provider: 'Tech Foundation', category: 'STEM', amount: 12000, deadline: '2025-05-15', applicants: 312, status: 'ACTIVE' },
  { id: 3, title: 'Creative Arts Grant', provider: 'Arts Council', category: 'Arts', amount: 5000, deadline: '2025-07-20', applicants: 98, status: 'ACTIVE' },
  { id: 4, title: 'Business Leaders Fund', provider: 'Chamber of Commerce', category: 'Business', amount: 10000, deadline: '2025-08-01', applicants: 176, status: 'INACTIVE' },
  { id: 5, title: 'Healthcare Heroes', provider: 'Health Foundation', category: 'Healthcare', amount: 15000, deadline: '2025-05-31', applicants: 420, status: 'ACTIVE' },
];

const ManageScholarships = () => {
  const [scholarships, setScholarships] = useState(mockScholarships);
  const [query, setQuery] = useState('');

  const filtered = scholarships.filter(s =>
    s.title.toLowerCase().includes(query.toLowerCase()) ||
    s.provider.toLowerCase().includes(query.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!confirm('Delete this scholarship?')) return;
    try {
      await scholarshipService.delete(id);
      setScholarships(p => p.filter(s => s.id !== id));
      toast.success('Scholarship deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4" style={{ background: '#0F172A' }}>
      <div className="mesh-bg" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-heading">Manage Scholarships</h1>
            <p className="section-subheading">{scholarships.length} total scholarships</p>
          </div>
          <Link to="/admin/scholarships/add" className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={16} /> Add Scholarship
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569]" />
          <input value={query} onChange={e => setQuery(e.target.value)}
            className="input-field input-icon-left" placeholder="Search scholarships..." />
        </div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Scholarship</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Deadline</th>
                  <th>Applicants</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <p className="font-medium text-white text-sm">{s.title}</p>
                      <p className="text-xs text-[#64748B]">{s.provider}</p>
                    </td>
                    <td><span className="badge badge-primary text-xs">{s.category}</span></td>
                    <td className="text-amber-400 font-semibold">${s.amount?.toLocaleString()}</td>
                    <td>{new Date(s.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                    <td>{s.applicants}</td>
                    <td>
                      <span className={`badge text-xs ${s.status === 'ACTIVE' ? 'badge-success' : 'badge-error'}`}>{s.status}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Link to={`/scholarships/${s.id}`}
                          className="p-1.5 rounded-lg text-[#64748B] hover:text-indigo-400 hover:bg-indigo-400/10 transition-colors">
                          <Eye size={15} />
                        </Link>
                        <Link to={`/admin/scholarships/edit/${s.id}`}
                          className="p-1.5 rounded-lg text-[#64748B] hover:text-amber-400 hover:bg-amber-400/10 transition-colors">
                          <Edit size={15} />
                        </Link>
                        <button onClick={() => handleDelete(s.id)}
                          className="p-1.5 rounded-lg text-[#64748B] hover:text-red-400 hover:bg-red-400/10 transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ManageScholarships;
