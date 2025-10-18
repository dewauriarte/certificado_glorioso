import { estudiante } from '@prisma/client';
import { BaseRepository } from './base.repository';

export interface EstudianteCreateInput {
  dni: string;
  apellidopaterno: string;
  apellidomaterno: string;
  nombres: string;
  fechanacimiento: Date;
  lugarnacimiento?: string;
  sexo?: string;
  email?: string;
  telefono?: string;
  direccion?: string;
  nacionalidad?: string;
  codigomodular?: string;
  activo?: boolean;
}

export interface EstudianteUpdateInput {
  dni?: string;
  apellidopaterno?: string;
  apellidomaterno?: string;
  nombres?: string;
  fechanacimiento?: Date;
  lugarnacimiento?: string;
  sexo?: string;
  email?: string;
  telefono?: string;
  direccion?: string;
  nacionalidad?: string;
  codigomodular?: string;
  activo?: boolean;
}

export class EstudianteRepository extends BaseRepository<estudiante> {
  protected modelName = 'estudiante';

  /**
   * Buscar estudiante por DNI
   */
  async findByDni(dni: string): Promise<estudiante | null> {
    return this.findOne({ dni });
  }

  /**
   * Buscar estudiante por código modular
   */
  async findByCodigoModular(codigomodular: string): Promise<estudiante | null> {
    return this.findOne({ codigomodular });
  }

  /**
   * Buscar estudiantes activos
   */
  async findActivos(options?: {
    skip?: number;
    take?: number;
    orderBy?: any;
  }): Promise<estudiante[]> {
    return this.findAll({
      where: { activo: true },
      ...options,
    });
  }

  /**
   * Buscar estudiantes por nombre (búsqueda parcial)
   */
  async searchByName(searchTerm: string): Promise<estudiante[]> {
    return this.prisma.estudiante.findMany({
      where: {
        OR: [
          { nombres: { contains: searchTerm, mode: 'insensitive' } },
          { apellidopaterno: { contains: searchTerm, mode: 'insensitive' } },
          { apellidomaterno: { contains: searchTerm, mode: 'insensitive' } },
          { nombrecompleto: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      orderBy: { nombrecompleto: 'asc' },
      take: 50,
    });
  }

  /**
   * Obtener estudiantes con sus matrículas
   */
  async findWithMatriculas(estudianteId: string) {
    return this.prisma.estudiante.findUnique({
      where: { id: estudianteId },
      include: {
        matricula: {
          include: {
            aniolectivo: true,
            grado: true,
            seccion: true,
          },
          orderBy: {
            aniolectivo: { anio: 'desc' },
          },
        },
      },
    });
  }

  /**
   * Verificar si el DNI ya existe (para validación)
   */
  async dniExists(dni: string, excludeId?: string): Promise<boolean> {
    const where: any = { dni };
    if (excludeId) {
      where.id = { not: excludeId };
    }
    return this.exists(where);
  }

  /**
   * Crear estudiante con validación de DNI único
   */
  async createEstudiante(data: EstudianteCreateInput): Promise<estudiante> {
    // Verificar que el DNI no exista
    const exists = await this.dniExists(data.dni);
    if (exists) {
      throw new Error('Ya existe un estudiante con este DNI');
    }

    return this.create(data);
  }

  /**
   * Actualizar estudiante con validación de DNI único
   */
  async updateEstudiante(
    id: string,
    data: EstudianteUpdateInput
  ): Promise<estudiante> {
    // Si se está actualizando el DNI, verificar que no exista
    if (data.dni) {
      const exists = await this.dniExists(data.dni, id);
      if (exists) {
        throw new Error('Ya existe un estudiante con este DNI');
      }
    }

    return this.update(id, data);
  }

  /**
   * Desactivar estudiante (soft delete)
   */
  async desactivar(id: string): Promise<estudiante> {
    return this.update(id, { activo: false });
  }

  /**
   * Activar estudiante
   */
  async activar(id: string): Promise<estudiante> {
    return this.update(id, { activo: true });
  }
}

// Exportar instancia singleton
export const estudianteRepository = new EstudianteRepository();
