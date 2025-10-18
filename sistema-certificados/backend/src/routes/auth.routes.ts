import { Router } from 'express';
import { body } from 'express-validator';
import * as authController from '../controllers/auth.controller';
import { verifyToken } from '../middleware/auth.middleware';
import { loginLimiter, strictLimiter } from '../middleware/rate-limit.middleware';

const router = Router();

/**
 * POST /api/auth/register
 * Registrar nuevo usuario
 */
router.post(
  '/register',
  [
    body('username')
      .trim()
      .isLength({ min: 3, max: 50 })
      .withMessage('Username debe tener entre 3 y 50 caracteres')
      .matches(/^[a-zA-Z0-9_]+$/)
      .withMessage('Username solo puede contener letras, números y guiones bajos'),
    body('email')
      .trim()
      .isEmail()
      .withMessage('Email inválido')
      .normalizeEmail(),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password debe tener al menos 6 caracteres')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .withMessage('Password debe contener al menos una mayúscula, una minúscula y un número'),
    body('nombres')
      .trim()
      .notEmpty()
      .withMessage('Nombres es requerido')
      .isLength({ max: 150 })
      .withMessage('Nombres no puede exceder 150 caracteres'),
    body('apellidos')
      .trim()
      .notEmpty()
      .withMessage('Apellidos es requerido')
      .isLength({ max: 150 })
      .withMessage('Apellidos no puede exceder 150 caracteres'),
    body('dni')
      .optional()
      .trim()
      .isLength({ min: 8, max: 8 })
      .withMessage('DNI debe tener 8 dígitos')
      .isNumeric()
      .withMessage('DNI solo puede contener números'),
    body('cargo')
      .optional()
      .trim()
      .isLength({ max: 100 })
      .withMessage('Cargo no puede exceder 100 caracteres'),
  ],
  authController.register
);

/**
 * POST /api/auth/login
 * Login de usuario (con rate limiting)
 */
router.post(
  '/login',
  loginLimiter,
  [
    body('username')
      .trim()
      .notEmpty()
      .withMessage('Username es requerido'),
    body('password')
      .notEmpty()
      .withMessage('Password es requerido'),
  ],
  authController.login
);

/**
 * POST /api/auth/logout
 * Logout de usuario
 */
router.post(
  '/logout',
  [
    body('refreshToken')
      .notEmpty()
      .withMessage('Refresh token es requerido'),
  ],
  authController.logout
);

/**
 * POST /api/auth/refresh
 * Refrescar token de acceso
 */
router.post(
  '/refresh',
  [
    body('refreshToken')
      .notEmpty()
      .withMessage('Refresh token es requerido'),
  ],
  authController.refreshToken
);

/**
 * POST /api/auth/forgot-password
 * Solicitar reseteo de password (con rate limiting estricto)
 */
router.post(
  '/forgot-password',
  strictLimiter,
  [
    body('email')
      .trim()
      .isEmail()
      .withMessage('Email inválido')
      .normalizeEmail(),
  ],
  authController.forgotPassword
);

/**
 * POST /api/auth/reset-password
 * Resetear password con token
 */
router.post(
  '/reset-password',
  [
    body('token')
      .notEmpty()
      .withMessage('Token es requerido'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('Password debe tener al menos 6 caracteres')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .withMessage('Password debe contener al menos una mayúscula, una minúscula y un número'),
  ],
  authController.resetPassword
);

/**
 * GET /api/auth/me
 * Obtener usuario actual (requiere autenticación)
 */
router.get('/me', verifyToken, authController.getMe);

/**
 * PUT /api/auth/change-password
 * Cambiar password (requiere autenticación)
 */
router.put(
  '/change-password',
  verifyToken,
  [
    body('currentPassword')
      .notEmpty()
      .withMessage('Password actual es requerido'),
    body('newPassword')
      .isLength({ min: 6 })
      .withMessage('Nuevo password debe tener al menos 6 caracteres')
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
      .withMessage('Password debe contener al menos una mayúscula, una minúscula y un número'),
  ],
  authController.changePassword
);

export default router;
