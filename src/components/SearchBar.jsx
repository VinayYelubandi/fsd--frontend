import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'STEM', 'Arts', 'Business', 'Healthcare', 'Law', 'Engineering', 'Education', 'Sports'];
const amounts = ['Any Amount', 'Under $1,000', '$1,000 - $5,000', '$5,000 - $10,000', 'Over $10,000'];

const SearchBar = ({ onSearch, initialValue = '' }) => {
  const [query, setQuery] = useState(initialValue);
  const [showFilters, setShowFilters] = useState(false);
  const [category, setCategory] = useState('All');
  const [amount, setAmount] = useState('Any Amount');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.({ query, category: category === 'All' ? '' : category, amount });
  };

  const clearQuery = () => {
    setQuery('');
    onSearch?.({ query: '', category: '', amount: '' });
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSearch}>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
            <input
              id="scholarship-search"
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search scholarships by name, category, or provider..."
              className="input-field input-icon-both h-12"
            />
            {query && (
              <button type="button" onClick={clearQuery} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white">
                <X size={16} />
              </button>
            )}
          </div>
          <button type="button" onClick={() => setShowFilters(!showFilters)}
            className={`px-4 h-12 rounded-xl border transition-colors flex items-center gap-2 text-sm font-medium
              ${showFilters ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/5 border-white/10 text-[#94A3B8] hover:border-white/20 hover:text-white'}`}>
            <SlidersHorizontal size={17} />
            <span className="hidden sm:block">Filters</span>
          </button>
          <button type="submit" className="btn-primary px-6 h-12 whitespace-nowrap">Search</button>
        </div>
      </form>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden">
            <div className="mt-3 p-4 glass-card flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="text-xs text-[#64748B] font-medium block mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button key={cat} type="button" onClick={() => setCategory(cat)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors border
                        ${category === cat ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300' : 'bg-white/3 border-white/10 text-[#94A3B8] hover:border-white/20'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="sm:w-48">
                <label className="text-xs text-[#64748B] font-medium block mb-2">Amount Range</label>
                <select value={amount} onChange={e => setAmount(e.target.value)}
                  className="input-field text-sm">
                  {amounts.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
