import { sign, verify, decode, SignOptions, Secret } from 'jsonwebtoken';

const JWT_SECRET: Secret = process.env.JWT_SECRET || 'default-secret-change-me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '30d';

export interface TokenPayload {
  userId: string;
  username: string;
  email: string;
  roles?: string[];
}

export interface RefreshTokenPayload {
  userId: string;
  type: 'refresh';
}

/**
 * Generar token de acceso JWT
 */
export const generateAccessToken = (payload: TokenPayload): string => {
  const options: SignOptions = {
    expiresIn: JWT_EXPIRES_IN as any,
  };
  return sign(payload, JWT_SECRET, options);
};

/**
 * Generar refresh token JWT
 */
export const generateRefreshToken = (userId: string): string => {
  const payload: RefreshTokenPayload = {
    userId,
    type: 'refresh',
  };
  
  const options: SignOptions = {
    expiresIn: JWT_REFRESH_EXPIRES_IN as any,
  };
  return sign(payload, JWT_SECRET, options);
};

/**
 * Verificar y decodificar token de acceso
 */
export const verifyAccessToken = (token: string): TokenPayload => {
  try {
    return verify(token, JWT_SECRET) as TokenPayload;
  } catch (error) {
    throw new Error('Token inválido o expirado');
  }
};

/**
 * Verificar y decodificar refresh token
 */
export const verifyRefreshToken = (token: string): RefreshTokenPayload => {
  try {
    const decoded = verify(token, JWT_SECRET) as RefreshTokenPayload;
    
    if (decoded.type !== 'refresh') {
      throw new Error('Token no es un refresh token');
    }
    
    return decoded;
  } catch (error) {
    throw new Error('Refresh token inválido o expirado');
  }
};

/**
 * Decodificar token sin verificar (útil para debugging)
 */
export const decodeToken = (token: string): any => {
  return decode(token);
};

/**
 * Obtener tiempo de expiración del token
 */
export const getTokenExpiration = (token: string): Date | null => {
  try {
    const decoded = decode(token) as any;
    if (decoded && decoded.exp) {
      return new Date(decoded.exp * 1000);
    }
    return null;
  } catch (error) {
    return null;
  }
};

/**
 * Verificar si un token ha expirado
 */
export const isTokenExpired = (token: string): boolean => {
  const expiration = getTokenExpiration(token);
  if (!expiration) return true;
  return expiration < new Date();
};
