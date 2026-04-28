import { useState, useRef, useEffect } from 'react';
import { Bell, Check, CheckCheck, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNotifications } from '../context/NotificationContext';

const typeIcons = {
  info: { Icon: Info, color: 'text-blue-400' },
  warning: { Icon: AlertTriangle, color: 'text-amber-400' },
  success: { Icon: CheckCircle, color: 'text-green-400' },
};

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, markAllRead, markRead } = useNotifications();
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button id="notification-bell" onClick={() => setOpen(!open)}
        className="relative w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white transition-colors">
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-indigo-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-80 glass-card overflow-hidden"
            style={{ zIndex: 100 }}>

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <h3 className="font-semibold text-sm text-white">Notifications</h3>
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                  <CheckCheck size={13} /> Mark all read
                </button>
              )}
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <Bell size={24} className="mx-auto text-[#475569] mb-2" />
                  <p className="text-sm text-[#64748B]">No notifications</p>
                </div>
              ) : (
                notifications.map(n => {
                  const { Icon, color } = typeIcons[n.type] || typeIcons.info;
                  return (
                    <button key={n.id} onClick={() => markRead(n.id)}
                      className={`w-full px-4 py-3 flex items-start gap-3 text-left transition-colors hover:bg-white/4
                        ${!n.read ? 'bg-indigo-500/5' : ''}`}>
                      <Icon size={16} className={`${color} shrink-0 mt-0.5`} />
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs leading-relaxed ${n.read ? 'text-[#64748B]' : 'text-[#CBD5E1]'}`}>{n.message}</p>
                        <p className="text-xs text-[#475569] mt-1">{n.time}</p>
                      </div>
                      {!n.read && <div className="w-2 h-2 bg-indigo-400 rounded-full shrink-0 mt-1.5" />}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;
