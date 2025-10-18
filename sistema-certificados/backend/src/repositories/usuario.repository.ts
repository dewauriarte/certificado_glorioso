import { usuario } from '@prisma/client';
import { BaseRepository } from './base.repository';

export class UsuarioRepository extends BaseRepository<usuario> {
  protected modelName = 'usuario';
  
  constructor() {
    super();
  }

  /**
   * Buscar usuario por username
   */
  async findByUsername(username: string): Promise<usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { username },
      include: {
        usuariorol_usuariorol_usuario_idTousuario: {
          include: {
            rol: {
              include: {
                rolpermiso: {
                  include: {
                    permiso: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  /**
   * Buscar usuario por email
   */
  async findByEmail(email: string): Promise<usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { email },
    });
  }

  /**
   * Buscar usuario por DNI
   */
  async findByDni(dni: string): Promise<usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { dni },
    });
  }

  /**
   * Buscar usuarios activos
   */
  async findActive(): Promise<usuario[]> {
    return this.findAll({
      where: { activo: true },
      orderBy: { fechacreacion: 'desc' },
    });
  }

  /**
   * Actualizar último acceso
   */
  async updateLastAccess(id: string): Promise<usuario> {
    return this.prisma.usuario.update({
      where: { id },
      data: {
        ultimoacceso: new Date(),
      },
    });
  }

  /**
   * Incrementar intentos fallidos
   */
  async incrementFailedAttempts(id: string): Promise<usuario> {
    const usuario = await this.findById(id);
    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    const intentos = (usuario.intentosfallidos || 0) + 1;
    const bloqueado = intentos >= 5;

    return this.prisma.usuario.update({
      where: { id },
      data: {
        intentosfallidos: intentos,
        bloqueado: bloqueado,
        fechabloqueo: bloqueado ? new Date() : null,
      },
    });
  }

  /**
   * Resetear intentos fallidos
   */
  async resetFailedAttempts(id: string): Promise<usuario> {
    return this.prisma.usuario.update({
      where: { id },
      data: {
        intentosfallidos: 0,
        bloqueado: false,
        fechabloqueo: null,
      },
    });
  }

  /**
   * Cambiar contraseña
   */
  async changePassword(id: string, newPasswordHash: string): Promise<usuario> {
    return this.prisma.usuario.update({
      where: { id },
      data: {
        passwordhash: newPasswordHash,
        cambiarpassword: false,
        fechaactualizacion: new Date(),
      },
    });
  }

  /**
   * Asignar rol a usuario
   */
  async assignRole(usuarioId: string, rolId: string, asignadoPorId?: string) {
    return this.prisma.usuariorol.create({
      data: {
        usuario_id: usuarioId,
        rol_id: rolId,
        usuarioasigno_id: asignadoPorId,
        activo: true,
      },
    });
  }

  /**
   * Remover rol de usuario
   */
  async removeRole(usuarioId: string, rolId: string) {
    return this.prisma.usuariorol.delete({
      where: {
        usuario_id_rol_id: {
          usuario_id: usuarioId,
          rol_id: rolId,
        },
      },
    });
  }

  /**
   * Obtener roles de usuario
   */
  async getUserRoles(usuarioId: string) {
    return this.prisma.usuariorol.findMany({
      where: {
        usuario_id: usuarioId,
        activo: true,
      },
      include: {
        rol: {
          include: {
            rolpermiso: {
              include: {
                permiso: true,
              },
            },
          },
        },
      },
    });
  }

  /**
   * Obtener permisos de usuario
   */
  async getUserPermissions(usuarioId: string) {
    const roles = await this.getUserRoles(usuarioId);
    const permisos = new Set<string>();

    for (const usuariorol of roles) {
      for (const rolpermiso of usuariorol.rol.rolpermiso) {
        permisos.add(rolpermiso.permiso.codigo);
      }
    }

    return Array.from(permisos);
  }

  /**
   * Verificar si usuario tiene permiso
   */
  async hasPermission(usuarioId: string, codigoPermiso: string): Promise<boolean> {
    const permisos = await this.getUserPermissions(usuarioId);
    return permisos.includes(codigoPermiso);
  }

  /**
   * Buscar usuarios con sus roles
   */
  async findWithRoles(where?: any) {
    return this.prisma.usuario.findMany({
      where,
      include: {
        usuariorol_usuariorol_usuario_idTousuario: {
          where: { activo: true },
          include: {
            rol: true,
          },
        },
      },
      orderBy: { fechacreacion: 'desc' },
    });
  }
}
