import LoginForm from '@/components/auth/LoginForm';
import { GraduationCap } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo y título */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-4 rounded-full">
              <GraduationCap className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Sistema de Certificados</h1>
          <p className="mt-2 text-sm text-gray-600">Colegio Glorioso</p>
        </div>

        {/* Formulario */}
        <LoginForm />
      </div>
    </div>
  );
}
