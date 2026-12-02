import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { OrbitSplitProvider, useOrbitSplit } from './context/OrbitSplitContext';
import { ToastContainer } from './components/ui';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import GroupsPage from './pages/GroupsPage';
import GroupDetailPage from './pages/GroupDetailPage';
import BillsPage from './pages/BillsPage';
import SettlePage from './pages/SettlePage';
import ProfilePage from './pages/ProfilePage';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useOrbitSplit();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function PublicAuthRoute({ children }) {
  const { isAuthenticated } = useOrbitSplit();
  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }
  return children;
}

function AnimatedAppRoutes() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const { toasts, dismissToast } = useOrbitSplit();

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/login"
              element={
                <PublicAuthRoute>
                  <LoginPage />
                </PublicAuthRoute>
              }
            />
            <Route
              path="/signup"
              element={
                <PublicAuthRoute>
                  <SignupPage />
                </PublicAuthRoute>
              }
            />

            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <DashboardPage />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/groups"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <GroupsPage />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/groups/:id"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <GroupDetailPage />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/bills"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <BillsPage />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/settle"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <SettlePage />
                  </AppLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/profile"
              element={
                <ProtectedRoute>
                  <AppLayout>
                    <ProfilePage />
                  </AppLayout>
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <OrbitSplitProvider>
          <HashRouter>
            <AnimatedAppRoutes />
          </HashRouter>
        </OrbitSplitProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
