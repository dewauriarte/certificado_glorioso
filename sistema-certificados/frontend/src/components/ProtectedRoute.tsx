import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { type ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  roles?: string[];
  requireAuth?: boolean;
}

export default function ProtectedRoute({ 
  children, 
  roles,
  requireAuth = true 
}: ProtectedRouteProps) {
  const location = useLocation();
  const { isAuthenticated, user } = useAuthStore();

  // Si requiere autenticación y no está autenticado
  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Si se especificaron roles, verificar que el usuario tenga al menos uno
  if (roles && roles.length > 0) {
    const userRoles = user?.roles || [];
    const hasRequiredRole = roles.some(role => userRoles.includes(role));

    if (!hasRequiredRole) {
      // Redirigir según el rol del usuario
      const redirectPath = getRoleDefaultPath(userRoles);
      return <Navigate to={redirectPath} replace />;
    }
  }

  return <>{children}</>;
}

// Helper para obtener la ruta por defecto según el rol
function getRoleDefaultPath(roles: string[]): string {
  if (roles.includes('ADMIN')) return '/admin';
  if (roles.includes('DIRECTOR')) return '/director';
  if (roles.includes('SECRETARIA')) return '/secretaria';
  if (roles.includes('DOCENTE')) return '/docente';
  if (roles.includes('OPERADOR')) return '/operador';
  // Si no tiene roles reconocidos, enviar a login
  return '/login';
}
