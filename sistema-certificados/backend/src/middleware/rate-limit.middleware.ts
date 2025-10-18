import rateLimit from 'express-rate-limit';

/**
 * Rate limiter para login - máximo 10 intentos en 5 minutos
 */
export const loginLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutos
  max: 10, // máximo 10 intentos
  message: {
    success: false,
    message: 'Demasiados intentos de login. Por favor espere 5 minutos.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // No contar intentos exitosos
  skip: (_req) => {
    // Deshabilitar en desarrollo si hay variable de entorno
    return process.env.NODE_ENV === 'development' && process.env.DISABLE_RATE_LIMIT === 'true';
  },
});

/**
 * Rate limiter general para API - máximo 100 requests en 15 minutos
 */
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests
  message: {
    success: false,
    message: 'Demasiadas peticiones. Por favor intente nuevamente más tarde.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Rate limiter estricto para operaciones sensibles - máximo 3 intentos en 60 minutos
 */
export const strictLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 60 minutos
  max: 3, // máximo 3 intentos
  message: {
    success: false,
    message: 'Demasiados intentos. Por favor intente nuevamente en 1 hora.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
