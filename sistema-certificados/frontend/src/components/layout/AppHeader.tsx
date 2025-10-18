import { Link } from 'react-router-dom';
import { 
  LogOut, 
  User, 
  Settings, 
  Shield,
  GraduationCap,
  FileText,
  Users,
  BookOpen,
  ClipboardList,
  Eye
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function AppHeader() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    if (confirm('¿Estás seguro de cerrar sesión?')) {
      logout();
    }
  };

  const getRoleMenuItems = () => {
    const roles = user?.roles || [];

    // Menú para ADMIN
    if (roles.includes('ADMIN')) {
      return [
        { to: '/admin', icon: Shield, label: 'Dashboard' },
        { to: '/admin/usuarios', icon: Users, label: 'Usuarios' },
        { to: '/admin/estudiantes', icon: GraduationCap, label: 'Estudiantes' },
        { to: '/admin/certificados', icon: FileText, label: 'Certificados' },
        { to: '/admin/configuracion', icon: Settings, label: 'Configuración' },
      ];
    }

    // Menú para DIRECTOR
    if (roles.includes('DIRECTOR')) {
      return [
        { to: '/director', icon: Shield, label: 'Dashboard' },
        { to: '/director/estudiantes', icon: GraduationCap, label: 'Estudiantes' },
        { to: '/director/certificados', icon: FileText, label: 'Certificados' },
        { to: '/director/solicitudes', icon: ClipboardList, label: 'Solicitudes' },
        { to: '/director/reportes', icon: BookOpen, label: 'Reportes' },
      ];
    }

    // Menú para SECRETARIA
    if (roles.includes('SECRETARIA')) {
      return [
        { to: '/secretaria', icon: ClipboardList, label: 'Dashboard' },
        { to: '/secretaria/estudiantes', icon: GraduationCap, label: 'Estudiantes' },
        { to: '/secretaria/matriculas', icon: BookOpen, label: 'Matrículas' },
        { to: '/secretaria/solicitudes', icon: ClipboardList, label: 'Solicitudes' },
        { to: '/secretaria/pagos', icon: FileText, label: 'Pagos' },
      ];
    }

    // Menú para DOCENTE
    if (roles.includes('DOCENTE')) {
      return [
        { to: '/docente', icon: BookOpen, label: 'Dashboard' },
        { to: '/docente/estudiantes', icon: GraduationCap, label: 'Estudiantes' },
        { to: '/docente/notas', icon: ClipboardList, label: 'Notas' },
        { to: '/docente/actas', icon: FileText, label: 'Actas' },
      ];
    }

    // Menú para OPERADOR
    if (roles.includes('OPERADOR')) {
      return [
        { to: '/operador', icon: Eye, label: 'Dashboard' },
        { to: '/operador/estudiantes', icon: GraduationCap, label: 'Estudiantes' },
        { to: '/operador/consultas', icon: FileText, label: 'Consultas' },
      ];
    }

    return [];
  };

  const menuItems = getRoleMenuItems();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo y título */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">
                Sistema Certificados
              </span>
            </Link>
          </div>

          {/* Navegación principal */}
          <nav className="hidden md:flex space-x-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Usuario y logout */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <User className="h-5 w-5 text-gray-500" />
              <div className="hidden sm:block">
                <p className="font-medium text-gray-900">
                  {user?.nombres} {user?.apellidos}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.roles?.join(', ')}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navegación móvil */}
      <div className="md:hidden border-t">
        <nav className="flex overflow-x-auto px-4 py-2 space-x-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex flex-col items-center min-w-[80px] px-3 py-2 rounded-md text-xs font-medium text-gray-700 hover:bg-gray-100"
              >
                <Icon className="h-5 w-5 mb-1" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
