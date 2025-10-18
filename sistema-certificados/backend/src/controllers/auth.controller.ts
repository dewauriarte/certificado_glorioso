import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { validationResult } from 'express-validator';

const authService = new AuthService();

/**
 * POST /api/auth/register
 * Registrar nuevo usuario
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validar errores de express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Errores de validación',
        errors: errors.array(),
      });
      return;
    }

    const result = await authService.register(req.body);

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error al registrar usuario',
    });
  }
};

/**
 * POST /api/auth/login
 * Login de usuario
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Errores de validación',
        errors: errors.array(),
      });
      return;
    }

    const result = await authService.login(req.body);

    res.status(200).json({
      success: true,
      message: 'Login exitoso',
      data: result,
    });
  } catch (error: any) {
    res.status(401).json({
      success: false,
      message: error.message || 'Error al iniciar sesión',
    });
  }
};

/**
 * POST /api/auth/logout
 * Logout de usuario
 */
export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({
        success: false,
        message: 'Refresh token requerido',
      });
      return;
    }

    await authService.logout(refreshToken);

    res.status(200).json({
      success: true,
      message: 'Logout exitoso',
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error al cerrar sesión',
    });
  }
};

/**
 * POST /api/auth/refresh
 * Refrescar token de acceso
 */
export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({
        success: false,
        message: 'Refresh token requerido',
      });
      return;
    }

    const result = await authService.refreshToken(refreshToken);

    res.status(200).json({
      success: true,
      message: 'Token refrescado exitosamente',
      data: result,
    });
  } catch (error: any) {
    res.status(401).json({
      success: false,
      message: error.message || 'Error al refrescar token',
    });
  }
};

/**
 * POST /api/auth/forgot-password
 * Solicitar reseteo de password
 */
export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Errores de validación',
        errors: errors.array(),
      });
      return;
    }

    const { email } = req.body;
    const result = await authService.forgotPassword(email);

    res.status(200).json({
      success: true,
      message: result.message,
      // Solo en desarrollo
      ...(process.env.NODE_ENV === 'development' && { resetToken: result.resetToken }),
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error al solicitar reseteo de password',
    });
  }
};

/**
 * POST /api/auth/reset-password
 * Resetear password con token
 */
export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Errores de validación',
        errors: errors.array(),
      });
      return;
    }

    const result = await authService.resetPassword(req.body);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error al resetear password',
    });
  }
};

/**
 * GET /api/auth/me
 * Obtener usuario actual
 */
export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: 'No autenticado',
      });
      return;
    }

    const profile = await authService.getProfile(req.userId);

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error al obtener perfil',
    });
  }
};

/**
 * PUT /api/auth/change-password
 * Cambiar password del usuario autenticado
 */
export const changePassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Errores de validación',
        errors: errors.array(),
      });
      return;
    }

    if (!req.userId) {
      res.status(401).json({
        success: false,
        message: 'No autenticado',
      });
      return;
    }

    const { currentPassword, newPassword } = req.body;
    const result = await authService.changePassword(req.userId, currentPassword, newPassword);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error al cambiar password',
    });
  }
};
