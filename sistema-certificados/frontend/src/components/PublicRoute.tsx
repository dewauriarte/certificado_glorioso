import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { type ReactNode, useEffect } from 'react';

interface PublicRouteProps {
  children: ReactNode;
}

export default function PublicRoute({ children }: PublicRouteProps) {
  const { isAuthenticated, user, logout } = useAuthStore();

  // Limpiar estado corrupto automáticamente
  useEffect(() => {
    if (isAuthenticated && user && (!user.roles || user.roles.length === 0)) {
      console.warn('Estado de autenticación corrupto detectado - limpiando...');
      logout();
    }
  }, [isAuthenticated, user, logout]);

  // Si está autenticado, redirigir a su dashboard según rol
  if (isAuthenticated && user) {
    const roles = user.roles || [];
    
    // Si no tiene roles, no redirigir para evitar bucle
    if (roles.length === 0) {
      console.warn('Usuario sin roles, permitiendo acceso a ruta pública');
      return <>{children}</>;
    }
    
    if (roles.includes('ADMIN')) {
      return <Navigate to="/admin" replace />;
    }
    if (roles.includes('DIRECTOR')) {
      return <Navigate to="/director" replace />;
    }
    if (roles.includes('SECRETARIA')) {
      return <Navigate to="/secretaria" replace />;
    }
    if (roles.includes('DOCENTE')) {
      return <Navigate to="/docente" replace />;
    }
    if (roles.includes('OPERADOR')) {
      return <Navigate to="/operador" replace />;
    }
    
    // Si tiene roles pero ninguno reconocido, logout
    console.warn('Usuario con roles no reconocidos:', roles);
    logout();
  }

  return <>{children}</>;
}
