import AppLayout from '@/components/layout/AppLayout';
import { Shield, Users, GraduationCap, FileText } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard - Administrador</h1>
          <p className="text-gray-600 mt-2">Bienvenido al panel de administración</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Usuarios</p>
                <p className="text-2xl font-bold">--</p>
              </div>
              <Users className="h-10 w-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Estudiantes</p>
                <p className="text-2xl font-bold">--</p>
              </div>
              <GraduationCap className="h-10 w-10 text-green-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Certificados</p>
                <p className="text-2xl font-bold">--</p>
              </div>
              <FileText className="h-10 w-10 text-purple-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Sistema</p>
                <p className="text-2xl font-bold">Activo</p>
              </div>
              <Shield className="h-10 w-10 text-red-500" />
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
