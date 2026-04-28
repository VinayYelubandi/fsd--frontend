import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { useState } from 'react';

// Layout
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Loader from './components/Loader';

// Public pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Scholarships from './pages/Scholarships';
import ScholarshipDetails from './pages/ScholarshipDetails';

// Student pages
import StudentDashboard from './pages/StudentDashboard';
import MyApplications from './pages/MyApplications';
import SavedScholarships from './pages/SavedScholarships';
import ApplyForm from './pages/ApplyForm';
import Profile from './pages/Profile';

// Admin pages
import AdminDashboard from './admin/AdminDashboard';
import ManageScholarships from './admin/ManageScholarships';
import AddScholarship from './admin/AddScholarship';
import EditScholarship from './admin/EditScholarship';
import ApplicationsManagement from './admin/ApplicationsManagement';
import FinancialAidManagement from './admin/FinancialAidManagement';
import ReportsAnalytics from './admin/ReportsAnalytics';
import UserManagement from './admin/UserManagement';

// Protected route wrapper
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  if (loading) return <Loader fullScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (adminOnly && !isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
};

// Public-only route (redirect logged in users)
const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  if (loading) return <Loader fullScreen />;
  if (isAuthenticated) return <Navigate to={isAdmin ? '/admin' : '/dashboard'} replace />;
  return children;
};

// Layout wrapper with Navbar + Sidebar
const Layout = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div style={{ background: '#0F172A', minHeight: '100vh' }}>
      <Navbar onMenuToggle={() => setSidebarOpen(p => !p)} sidebarOpen={sidebarOpen} />
      {isAuthenticated && <Sidebar open={sidebarOpen} />}
      <main style={{
        marginLeft: isAuthenticated && sidebarOpen ? '260px' : '0',
        transition: 'margin-left 0.3s ease',
        minHeight: '100vh',
      }}>
        {children}
      </main>
    </div>
  );
};

const AppRoutes = () => (
  <Layout>
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/scholarships" element={<Scholarships />} />
      <Route path="/scholarships/:id" element={<ScholarshipDetails />} />
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Student Protected */}
      <Route path="/dashboard" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
      <Route path="/my-applications" element={<ProtectedRoute><MyApplications /></ProtectedRoute>} />
      <Route path="/saved" element={<ProtectedRoute><SavedScholarships /></ProtectedRoute>} />
      <Route path="/apply/:id" element={<ProtectedRoute><ApplyForm /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      {/* Admin Protected */}
      <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/scholarships" element={<ProtectedRoute adminOnly><ManageScholarships /></ProtectedRoute>} />
      <Route path="/admin/scholarships/add" element={<ProtectedRoute adminOnly><AddScholarship /></ProtectedRoute>} />
      <Route path="/admin/scholarships/edit/:id" element={<ProtectedRoute adminOnly><EditScholarship /></ProtectedRoute>} />
      <Route path="/admin/applications" element={<ProtectedRoute adminOnly><ApplicationsManagement /></ProtectedRoute>} />
      <Route path="/admin/financial-aid" element={<ProtectedRoute adminOnly><FinancialAidManagement /></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute adminOnly><ReportsAnalytics /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute adminOnly><UserManagement /></ProtectedRoute>} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Layout>
);

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <NotificationProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1E293B',
              color: '#F8FAFC',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '0.75rem',
              fontSize: '0.875rem',
            },
            success: { iconTheme: { primary: '#10B981', secondary: '#fff' } },
            error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
          }}
        />
      </NotificationProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
