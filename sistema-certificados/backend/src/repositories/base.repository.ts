import { PrismaClient } from '@prisma/client';
import prisma from '../config/database';

/**
 * Repositorio base genérico con operaciones CRUD comunes
 */
export abstract class BaseRepository<T> {
  protected prisma: PrismaClient;
  protected abstract modelName: string;

  constructor() {
    this.prisma = prisma;
  }

  /**
   * Obtener todos los registros con paginación opcional
   */
  async findAll(options?: {
    skip?: number;
    take?: number;
    where?: any;
    orderBy?: any;
    include?: any;
  }): Promise<T[]> {
    const model = (this.prisma as any)[this.modelName];
    return model.findMany(options);
  }

  /**
   * Buscar un registro por ID
   */
  async findById(id: string, include?: any): Promise<T | null> {
    const model = (this.prisma as any)[this.modelName];
    return model.findUnique({
      where: { id },
      include,
    });
  }

  /**
   * Buscar un registro por criterio específico
   */
  async findOne(where: any, include?: any): Promise<T | null> {
    const model = (this.prisma as any)[this.modelName];
    return model.findFirst({
      where,
      include,
    });
  }

  /**
   * Crear un nuevo registro
   */
  async create(data: any): Promise<T> {
    const model = (this.prisma as any)[this.modelName];
    return model.create({ data });
  }

  /**
   * Actualizar un registro por ID
   */
  async update(id: string, data: any): Promise<T> {
    const model = (this.prisma as any)[this.modelName];
    return model.update({
      where: { id },
      data,
    });
  }

  /**
   * Eliminar un registro por ID
   */
  async delete(id: string): Promise<T> {
    const model = (this.prisma as any)[this.modelName];
    return model.delete({
      where: { id },
    });
  }

  /**
   * Contar registros
   */
  async count(where?: any): Promise<number> {
    const model = (this.prisma as any)[this.modelName];
    return model.count({ where });
  }

  /**
   * Verificar si existe un registro
   */
  async exists(where: any): Promise<boolean> {
    const count = await this.count(where);
    return count > 0;
  }
}
