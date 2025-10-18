import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { cleanCorruptedAuthState } from '@/utils/auth.utils';

// Auth pages
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';

// Dashboards
import AdminDashboard from '@/pages/dashboards/AdminDashboard';
import DirectorDashboard from '@/pages/dashboards/DirectorDashboard';
import SecretariaDashboard from '@/pages/dashboards/SecretariaDashboard';
import DocenteDashboard from '@/pages/dashboards/DocenteDashboard';
import OperadorDashboard from '@/pages/dashboards/OperadorDashboard';

// Route guards
import ProtectedRoute from '@/components/ProtectedRoute';
import PublicRoute from '@/components/PublicRoute';

function App() {
  // Limpiar estado corrupto al iniciar la aplicación
  useEffect(() => {
    cleanCorruptedAuthState();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#10b981',
              secondary: '#fff',
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          {/* Rutas públicas */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <PublicRoute>
                <ForgotPassword />
              </PublicRoute>
            }
          />
          <Route
            path="/reset-password"
            element={
              <PublicRoute>
                <ResetPassword />
              </PublicRoute>
            }
          />

          {/* Dashboard Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Dashboard Director */}
          <Route
            path="/director"
            element={
              <ProtectedRoute roles={['DIRECTOR']}>
                <DirectorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Dashboard Secretaría */}
          <Route
            path="/secretaria"
            element={
              <ProtectedRoute roles={['SECRETARIA']}>
                <SecretariaDashboard />
              </ProtectedRoute>
            }
          />

          {/* Dashboard Docente */}
          <Route
            path="/docente"
            element={
              <ProtectedRoute roles={['DOCENTE']}>
                <DocenteDashboard />
              </ProtectedRoute>
            }
          />

          {/* Dashboard Operador */}
          <Route
            path="/operador"
            element={
              <ProtectedRoute roles={['OPERADOR']}>
                <OperadorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Ruta por defecto */}
          <Route path="/" element={<Login />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
