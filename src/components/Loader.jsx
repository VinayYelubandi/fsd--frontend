import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Loader = ({ fullScreen = false, text = 'Loading...' }) => {
  const content = (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center"
        style={{ boxShadow: '0 0 30px rgba(79,70,229,0.5)' }}>
        <GraduationCap size={22} className="text-white" />
      </motion.div>
      <div className="flex gap-1.5">
        {[0, 1, 2].map(i => (
          <motion.div key={i} className="w-2 h-2 bg-indigo-400 rounded-full"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
        ))}
      </div>
      {text && <p className="text-sm text-[#64748B]">{text}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: '#0F172A' }}>
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-20">
      {content}
    </div>
  );
};

export default Loader;
