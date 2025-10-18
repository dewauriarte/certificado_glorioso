import { z } from 'zod';

export const loginSchema = z.object({
  username: z
    .string()
    .min(3, 'Username debe tener al menos 3 caracteres')
    .max(50, 'Username no puede exceder 50 caracteres'),
  password: z
    .string()
    .min(6, 'Password debe tener al menos 6 caracteres'),
});

export const registerSchema = z.object({
  username: z
    .string()
    .min(3, 'Username debe tener al menos 3 caracteres')
    .max(50, 'Username no puede exceder 50 caracteres')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username solo puede contener letras, números y guiones bajos'),
  email: z
    .string()
    .email('Email inválido'),
  password: z
    .string()
    .min(6, 'Password debe tener al menos 6 caracteres')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password debe contener al menos una mayúscula, una minúscula y un número'),
  confirmPassword: z
    .string(),
  nombres: z
    .string()
    .min(1, 'Nombres es requerido')
    .max(150, 'Nombres no puede exceder 150 caracteres'),
  apellidos: z
    .string()
    .min(1, 'Apellidos es requerido')
    .max(150, 'Apellidos no puede exceder 150 caracteres'),
  dni: z
    .string()
    .length(8, 'DNI debe tener 8 dígitos')
    .regex(/^\d+$/, 'DNI solo puede contener números')
    .optional()
    .or(z.literal('')),
  cargo: z
    .string()
    .max(100, 'Cargo no puede exceder 100 caracteres')
    .optional()
    .or(z.literal('')),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .email('Email inválido'),
});

export const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(6, 'Password debe tener al menos 6 caracteres')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password debe contener al menos una mayúscula, una minúscula y un número'),
  confirmPassword: z
    .string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
