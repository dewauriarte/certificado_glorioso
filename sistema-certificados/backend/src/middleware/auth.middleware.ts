import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, TokenPayload } from '../config/jwt';
import { UsuarioRepository } from '../repositories/usuario.repository';

// Extender Request para incluir usuario
declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
      userId?: string;
    }
  }
}

/**
 * Middleware para verificar token JWT
 */
export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Obtener token del header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      res.status(401).json({
        success: false,
        message: 'Token no proporcionado',
      });
      return;
    }

    // Extraer token (formato: "Bearer TOKEN")
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.substring(7)
      : authHeader;

    if (!token) {
      res.status(401).json({
        success: false,
        message: 'Token no proporcionado',
      });
      return;
    }

    // Verificar token
    try {
      const decoded = verifyAccessToken(token);
      
      // Agregar usuario al request
      req.user = decoded;
      req.userId = decoded.userId;
      
      next();
    } catch (error) {
      res.status(401).json({
        success: false,
        message: 'Token inválido o expirado',
      });
      return;
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error en autenticación',
    });
    return;
  }
};

/**
 * Middleware para requerir uno o más roles
 */
export const requireRole = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          message: 'No autenticado',
        });
        return;
      }

      const userRoles = req.user.roles || [];
      
      // Verificar si el usuario tiene alguno de los roles requeridos
      const hasRole = roles.some(role => userRoles.includes(role));
      
      if (!hasRole) {
        res.status(403).json({
          success: false,
          message: 'No tiene permisos suficientes',
          requiredRoles: roles,
        });
        return;
      }

      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error verificando roles',
      });
      return;
    }
  };
};

/**
 * Middleware para requerir uno o más permisos
 */
export const requirePermission = (...permissions: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user || !req.userId) {
        res.status(401).json({
          success: false,
          message: 'No autenticado',
        });
        return;
      }

      const usuarioRepository = new UsuarioRepository();
      
      // Obtener permisos del usuario
      const userPermissions = await usuarioRepository.getUserPermissions(req.userId);
      
      // Verificar si el usuario tiene todos los permisos requeridos
      const hasAllPermissions = permissions.every(permission => 
        userPermissions.includes(permission)
      );
      
      if (!hasAllPermissions) {
        res.status(403).json({
          success: false,
          message: 'No tiene los permisos necesarios',
          requiredPermissions: permissions,
        });
        return;
      }

      next();
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error verificando permisos',
      });
      return;
    }
  };
};

/**
 * Middleware para verificar si el usuario es admin
 */
export const requireAdmin = requireRole('ADMIN');

/**
 * Middleware opcional - no falla si no hay token
 */
export const optionalAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader) {
      const token = authHeader.startsWith('Bearer ')
        ? authHeader.substring(7)
        : authHeader;

      try {
        const decoded = verifyAccessToken(token);
        req.user = decoded;
        req.userId = decoded.userId;
      } catch (error) {
        // Token inválido, pero continuamos sin autenticar
      }
    }
    
    next();
  } catch (error) {
    next();
  }
};
