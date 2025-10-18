import bcrypt from 'bcryptjs';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../config/jwt';
import prisma from '../config/database';

export interface RegisterDTO {
  username: string;
  email: string;
  password: string;
  nombres: string;
  apellidos: string;
  dni?: string;
  cargo?: string;
}

export interface LoginDTO {
  username: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    username: string;
    email: string;
    nombres: string | null;
    apellidos: string | null;
    cargo: string | null;
    roles: string[];
  };
  accessToken: string;
  refreshToken: string;
}

export interface ResetPasswordDTO {
  token: string;
  newPassword: string;
}

export class AuthService {
  private usuarioRepository: UsuarioRepository;

  constructor() {
    this.usuarioRepository = new UsuarioRepository();
  }

  /**
   * Hash de password con bcrypt
   */
  private async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  /**
   * Verificar password con bcrypt
   */
  private async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  /**
   * Obtener roles de usuario
   */
  private async getUserRoles(userId: string): Promise<string[]> {
    const roles = await this.usuarioRepository.getUserRoles(userId);
    return roles.map(ur => ur.rol.codigo);
  }

  /**
   * Registrar nuevo usuario
   */
  async register(data: RegisterDTO): Promise<AuthResponse> {
    // Verificar si el usuario ya existe
    const existingUser = await this.usuarioRepository.findByUsername(data.username);
    if (existingUser) {
      throw new Error('El username ya está en uso');
    }

    // Verificar si el email ya existe
    const existingEmail = await this.usuarioRepository.findByEmail(data.email);
    if (existingEmail) {
      throw new Error('El email ya está en uso');
    }

    // Verificar si el DNI ya existe (si se proporcionó)
    if (data.dni) {
      const existingDni = await this.usuarioRepository.findByDni(data.dni);
      if (existingDni) {
        throw new Error('El DNI ya está registrado');
      }
    }

    // Hash del password
    const passwordHash = await this.hashPassword(data.password);

    // Crear usuario
    const usuario = await this.usuarioRepository.create({
      username: data.username,
      email: data.email,
      passwordhash: passwordHash,
      nombres: data.nombres,
      apellidos: data.apellidos,
      dni: data.dni,
      cargo: data.cargo,
      activo: true,
      cambiarpassword: false,
    });

    // Asignar rol por defecto (DOCENTE) al usuario recién creado
    const rolDocente = await prisma.rol.findUnique({
      where: { codigo: 'DOCENTE' },
    });

    if (rolDocente) {
      await this.usuarioRepository.assignRole(usuario.id, rolDocente.id);
    }

    // Generar tokens
    const roles = await this.getUserRoles(usuario.id);
    const accessToken = generateAccessToken({
      userId: usuario.id,
      username: usuario.username,
      email: usuario.email,
      roles,
    });
    const refreshToken = generateRefreshToken(usuario.id);

    // Guardar sesión en BD
    await prisma.sesion.create({
      data: {
        usuario_id: usuario.id,
        token: refreshToken,
        fechaexpiracion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 días
        activa: true,
      },
    });

    return {
      user: {
        id: usuario.id,
        username: usuario.username,
        email: usuario.email,
        nombres: usuario.nombres,
        apellidos: usuario.apellidos,
        cargo: usuario.cargo,
        roles,
      },
      accessToken,
      refreshToken,
    };
  }

  /**
   * Login de usuario
   */
  async login(data: LoginDTO): Promise<AuthResponse> {
    // Buscar usuario
    const usuario = await this.usuarioRepository.findByUsername(data.username);
    if (!usuario) {
      throw new Error('Credenciales inválidas');
    }

    // Verificar si el usuario está activo
    if (!usuario.activo) {
      throw new Error('Usuario inactivo');
    }

    // Verificar si el usuario está bloqueado
    if (usuario.bloqueado) {
      throw new Error('Usuario bloqueado. Contacte al administrador');
    }

    // Verificar password
    const isValidPassword = await this.verifyPassword(data.password, usuario.passwordhash);
    
    if (!isValidPassword) {
      // Incrementar intentos fallidos
      await this.usuarioRepository.incrementFailedAttempts(usuario.id);
      throw new Error('Credenciales inválidas');
    }

    // Resetear intentos fallidos
    await this.usuarioRepository.resetFailedAttempts(usuario.id);

    // Actualizar último acceso
    await this.usuarioRepository.updateLastAccess(usuario.id);

    // Obtener roles
    const roles = await this.getUserRoles(usuario.id);

    // Generar tokens
    const accessToken = generateAccessToken({
      userId: usuario.id,
      username: usuario.username,
      email: usuario.email,
      roles,
    });
    const refreshToken = generateRefreshToken(usuario.id);

    // Guardar sesión en BD
    await prisma.sesion.create({
      data: {
        usuario_id: usuario.id,
        token: refreshToken,
        fechaexpiracion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 días
        activa: true,
      },
    });

    return {
      user: {
        id: usuario.id,
        username: usuario.username,
        email: usuario.email,
        nombres: usuario.nombres,
        apellidos: usuario.apellidos,
        cargo: usuario.cargo,
        roles,
      },
      accessToken,
      refreshToken,
    };
  }

  /**
   * Logout de usuario
   */
  async logout(refreshToken: string): Promise<void> {
    // Buscar y desactivar la sesión
    const sesion = await prisma.sesion.findUnique({
      where: { token: refreshToken },
    });

    if (sesion) {
      await prisma.sesion.update({
        where: { id: sesion.id },
        data: {
          activa: false,
          fechacierre: new Date(),
        },
      });
    }
  }

  /**
   * Refrescar token de acceso
   */
  async refreshToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    // Verificar refresh token
    let decoded;
    try {
      decoded = verifyRefreshToken(refreshToken);
    } catch (error) {
      throw new Error('Refresh token inválido');
    }

    // Verificar que la sesión existe y está activa
    const sesion = await prisma.sesion.findUnique({
      where: { token: refreshToken },
    });

    if (!sesion || !sesion.activa) {
      throw new Error('Sesión inválida o expirada');
    }

    // Verificar que no haya expirado
    if (sesion.fechaexpiracion < new Date()) {
      await prisma.sesion.update({
        where: { id: sesion.id },
        data: { activa: false },
      });
      throw new Error('Sesión expirada');
    }

    // Obtener usuario
    const usuario = await this.usuarioRepository.findById(decoded.userId);
    if (!usuario || !usuario.activo) {
      throw new Error('Usuario no encontrado o inactivo');
    }

    // Obtener roles
    const roles = await this.getUserRoles(usuario.id);

    // Generar nuevo access token
    const newAccessToken = generateAccessToken({
      userId: usuario.id,
      username: usuario.username,
      email: usuario.email,
      roles,
    });

    // Generar nuevo refresh token
    const newRefreshToken = generateRefreshToken(usuario.id);

    // Desactivar sesión anterior
    await prisma.sesion.update({
      where: { id: sesion.id },
      data: { activa: false, fechacierre: new Date() },
    });

    // Crear nueva sesión
    await prisma.sesion.create({
      data: {
        usuario_id: usuario.id,
        token: newRefreshToken,
        fechaexpiracion: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        activa: true,
      },
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  /**
   * Solicitar reseteo de password (envía email con token)
   */
  async forgotPassword(email: string): Promise<{ message: string; resetToken?: string }> {
    // Buscar usuario por email
    const usuario = await this.usuarioRepository.findByEmail(email);
    if (!usuario) {
      // Por seguridad, no revelamos si el email existe o no
      return {
        message: 'Si el email existe, se enviará un link de recuperación',
      };
    }

    // Generar token de reseteo (válido por 1 hora)
    const resetToken = generateRefreshToken(usuario.id);

    // En producción, aquí se enviaría un email con el token
    // Por ahora, lo retornamos para testing
    
    // TODO: Implementar envío de email con el token
    // await emailService.sendPasswordResetEmail(usuario.email, resetToken);

    return {
      message: 'Si el email existe, se enviará un link de recuperación',
      resetToken, // Solo para desarrollo, eliminar en producción
    };
  }

  /**
   * Resetear password con token
   */
  async resetPassword(data: ResetPasswordDTO): Promise<{ message: string }> {
    // Verificar token
    let decoded;
    try {
      decoded = verifyRefreshToken(data.token);
    } catch (error) {
      throw new Error('Token inválido o expirado');
    }

    // Buscar usuario
    const usuario = await this.usuarioRepository.findById(decoded.userId);
    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    // Hash del nuevo password
    const newPasswordHash = await this.hashPassword(data.newPassword);

    // Actualizar password
    await this.usuarioRepository.changePassword(usuario.id, newPasswordHash);

    // Cerrar todas las sesiones activas del usuario
    await prisma.sesion.updateMany({
      where: {
        usuario_id: usuario.id,
        activa: true,
      },
      data: {
        activa: false,
        fechacierre: new Date(),
      },
    });

    return {
      message: 'Password actualizado exitosamente',
    };
  }

  /**
   * Cambiar password (usuario autenticado)
   */
  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<{ message: string }> {
    // Buscar usuario
    const usuario = await this.usuarioRepository.findById(userId);
    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    // Verificar password actual
    const isValidPassword = await this.verifyPassword(currentPassword, usuario.passwordhash);
    if (!isValidPassword) {
      throw new Error('Password actual incorrecto');
    }

    // Hash del nuevo password
    const newPasswordHash = await this.hashPassword(newPassword);

    // Actualizar password
    await this.usuarioRepository.changePassword(usuario.id, newPasswordHash);

    return {
      message: 'Password actualizado exitosamente',
    };
  }

  /**
   * Verificar si el usuario tiene un permiso específico
   */
  async hasPermission(userId: string, permission: string): Promise<boolean> {
    return this.usuarioRepository.hasPermission(userId, permission);
  }

  /**
   * Obtener información del usuario autenticado
   */
  async getProfile(userId: string): Promise<any> {
    const usuario = await this.usuarioRepository.findById(userId);
    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    const roles = await this.getUserRoles(userId);
    const permisos = await this.usuarioRepository.getUserPermissions(userId);

    return {
      id: usuario.id,
      username: usuario.username,
      email: usuario.email,
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      dni: usuario.dni,
      cargo: usuario.cargo,
      telefono: usuario.telefono,
      activo: usuario.activo,
      cambiarpassword: usuario.cambiarpassword,
      ultimoacceso: usuario.ultimoacceso,
      roles,
      permisos,
    };
  }
}
