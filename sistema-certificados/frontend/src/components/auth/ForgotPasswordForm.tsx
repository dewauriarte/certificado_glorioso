import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { Loader2, CheckCircle, ArrowLeft } from 'lucide-react';
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@/lib/validations/auth.schema';
import { useAuth } from '@/hooks/useAuth';

export default function ForgotPasswordForm() {
  const { forgotPassword, forgotPasswordMutation } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      await forgotPassword(data.email);
    } catch (error: any) {
      console.error('Forgot password error:', error);
    }
  };

  if (forgotPasswordMutation.isSuccess) {
    return (
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <h1 className="text-2xl font-bold">Email Enviado</h1>
          <p className="text-muted-foreground">
            Si el email existe en nuestro sistema, recibirás un enlace para resetear tu contraseña.
          </p>
          <p className="text-sm text-muted-foreground">
            Revisa tu bandeja de entrada y spam.
          </p>
        </div>

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 text-blue-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al login
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Recuperar Contraseña</h1>
        <p className="text-muted-foreground mt-2">
          Ingresa tu email para recibir un enlace de recuperación
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="correo@ejemplo.com"
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {forgotPasswordMutation.isError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">
              {(forgotPasswordMutation.error as any)?.response?.data?.message || 'Error al enviar email'}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={forgotPasswordMutation.isPending}
          className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {forgotPasswordMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            'Enviar Enlace de Recuperación'
          )}
        </button>
      </form>

      <Link
        to="/login"
        className="flex items-center justify-center gap-2 text-sm text-blue-600 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al login
      </Link>
    </div>
  );
}
