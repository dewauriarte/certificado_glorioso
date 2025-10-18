import AppLayout from '@/components/layout/AppLayout';
import { GraduationCap, ClipboardList, FileText, BookOpen } from 'lucide-react';

export default function DocenteDashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard - Docente</h1>
          <p className="text-gray-600 mt-2">Registro de notas y actas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Estudiantes</p>
                <p className="text-2xl font-bold">--</p>
              </div>
              <GraduationCap className="h-10 w-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Notas Registradas</p>
                <p className="text-2xl font-bold">--</p>
              </div>
              <ClipboardList className="h-10 w-10 text-green-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Actas</p>
                <p className="text-2xl font-bold">--</p>
              </div>
              <FileText className="h-10 w-10 text-purple-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Cursos</p>
                <p className="text-2xl font-bold">--</p>
              </div>
              <BookOpen className="h-10 w-10 text-orange-500" />
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
