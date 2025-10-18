import prisma from '../config/database';

/**
 * Script para limpiar sesiones expiradas
 * Se puede ejecutar manualmente o como cron job
 */
async function cleanupExpiredSessions() {
  console.log('🧹 Iniciando limpieza de sesiones expiradas...');

  try {
    const now = new Date();

    // Contar sesiones expiradas antes de eliminar
    const expiredCount = await prisma.sesion.count({
      where: {
        OR: [
          {
            fechaexpiracion: {
              lt: now,
            },
          },
          {
            activa: false,
            fechacierre: {
              lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Más de 30 días cerradas
            },
          },
        ],
      },
    });

    if (expiredCount === 0) {
      console.log('✅ No hay sesiones expiradas para limpiar');
      return;
    }

    // Eliminar sesiones expiradas
    const result = await prisma.sesion.deleteMany({
      where: {
        OR: [
          {
            fechaexpiracion: {
              lt: now,
            },
          },
          {
            activa: false,
            fechacierre: {
              lt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
            },
          },
        ],
      },
    });

    console.log(`✅ Limpieza completada: ${result.count} sesiones eliminadas`);
  } catch (error) {
    console.error('❌ Error al limpiar sesiones:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  cleanupExpiredSessions()
    .then(() => {
      console.log('✅ Script completado exitosamente');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Error:', error);
      process.exit(1);
    });
}

export default cleanupExpiredSessions;
