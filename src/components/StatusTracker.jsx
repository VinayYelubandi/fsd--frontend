import { motion } from 'framer-motion';
import { CheckCircle, Clock, FileText, XCircle, AlertCircle, Send } from 'lucide-react';

const steps = [
  { key: 'SUBMITTED', label: 'Submitted', icon: Send },
  { key: 'UNDER_REVIEW', label: 'Under Review', icon: Clock },
  { key: 'DOCUMENTS_REQUIRED', label: 'Docs Required', icon: FileText },
  { key: 'APPROVED', label: 'Approved', icon: CheckCircle },
];

const statusConfig = {
  SUBMITTED: { step: 0, color: '#6366F1' },
  UNDER_REVIEW: { step: 1, color: '#F59E0B' },
  DOCUMENTS_REQUIRED: { step: 2, color: '#EF4444' },
  APPROVED: { step: 3, color: '#10B981' },
  REJECTED: { step: -1, color: '#EF4444' },
};

const StatusTracker = ({ status = 'SUBMITTED' }) => {
  const config = statusConfig[status] || statusConfig.SUBMITTED;
  const isRejected = status === 'REJECTED';

  if (isRejected) {
    return (
      <div className="glass-card p-4 flex items-center gap-3">
        <XCircle size={20} className="text-red-400 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-red-400">Application Rejected</p>
          <p className="text-xs text-[#64748B]">Your application was not selected this time.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-4">
      <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-4">Application Status</p>
      <div className="flex items-center gap-0">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isCompleted = i <= config.step;
          const isCurrent = i === config.step;
          return (
            <div key={step.key} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1.5">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: isCurrent ? [1, 1.1, 1] : 1 }}
                  transition={{ repeat: isCurrent ? Infinity : 0, duration: 2 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all
                    ${isCompleted
                      ? isCurrent ? 'bg-[' + config.color + ']/20 border-[' + config.color + ']' : 'bg-indigo-500/15 border-indigo-500'
                      : 'bg-white/4 border-white/10'}`}
                  style={isCompleted ? { borderColor: isCurrent ? config.color : '#4F46E5' } : {}}>
                  <Icon size={14} style={{ color: isCompleted ? (isCurrent ? config.color : '#6366F1') : '#475569' }} />
                </motion.div>
                <span className={`text-xs font-medium text-center leading-tight max-w-16
                  ${isCurrent ? 'text-white' : isCompleted ? 'text-indigo-300' : 'text-[#475569]'}`}>
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="flex-1 h-0.5 mb-6 mx-1"
                  style={{ background: i < config.step ? 'linear-gradient(90deg,#4F46E5,#6366F1)' : 'rgba(51,65,85,0.5)' }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusTracker;
