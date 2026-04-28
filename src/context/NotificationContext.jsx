import { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Your application for Merit Scholarship was received', read: false, time: '2 hours ago', type: 'info' },
    { id: 2, message: 'Application deadline approaching: STEM Excellence Award', read: false, time: '1 day ago', type: 'warning' },
    { id: 3, message: 'Congratulations! You qualified for National Science Scholarship', read: true, time: '3 days ago', type: 'success' },
  ]);

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const markRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const addNotification = useCallback((notification) => {
    setNotifications(prev => [{ id: Date.now(), read: false, time: 'Just now', ...notification }, ...prev]);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, markAllRead, markRead, addNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};
