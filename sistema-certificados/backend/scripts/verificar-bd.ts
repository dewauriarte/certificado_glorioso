import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function verificarConexion() {
  console.log('='.repeat(60));
  console.log('VERIFICACION DE BASE DE DATOS');
  console.log('='.repeat(60));
  console.log();

  try {
    // 1. Verificar conexión
    console.log('1. Verificando conexión a la base de datos...');
    await prisma.$connect();
    console.log('   ✅ Conexión exitosa\n');

    // 2. Verificar tablas principales
    console.log('2. Verificando tablas principales...');
    
    const grados = await prisma.grado.count();
    console.log(`   - Grados: ${grados}`);
    
    const anios = await prisma.aniolectivo.count();
    console.log(`   - Años lectivos: ${anios}`);
    
    const areas = await prisma.areacurricular.count();
    console.log(`   - Áreas curriculares: ${areas}`);
    
    const roles = await prisma.rol.count();
    console.log(`   - Roles: ${roles}`);
    
    const permisos = await prisma.permiso.count();
    console.log(`   - Permisos: ${permisos}`);
    
    const usuarios = await prisma.usuario.count();
    console.log(`   - Usuarios: ${usuarios}`);
    
    const estudiantes = await prisma.estudiante.count();
    console.log(`   - Estudiantes: ${estudiantes}`);
    
    const institucion = await prisma.configuracioninstitucion.count();
    console.log(`   - Configuración institución: ${institucion}`);
    
    const tiposSolicitud = await prisma.tiposolicitud.count();
    console.log(`   - Tipos de solicitud: ${tiposSolicitud}`);
    
    const parametros = await prisma.parametro.count();
    console.log(`   - Parámetros: ${parametros}`);
    
    console.log();

    // 3. Mostrar datos de ejemplo
    console.log('3. Datos de ejemplo:');
    
    const primerGrado = await prisma.grado.findFirst({
      orderBy: { numero: 'asc' }
    });
    if (primerGrado) {
      console.log(`   - Primer grado: ${primerGrado.nombre} (${primerGrado.numero}°)`);
    }
    
    const anioActivo = await prisma.aniolectivo.findFirst({
      where: { activo: true }
    });
    if (anioActivo) {
      console.log(`   - Año activo: ${anioActivo.anio}`);
    }
    
    const admin = await prisma.usuario.findUnique({
      where: { username: 'admin' },
      include: {
        usuariorol_usuariorol_usuario_idTousuario: {
          include: {
            rol: true
          }
        }
      }
    });
    if (admin) {
      console.log(`   - Usuario admin: ${admin.email}`);
      console.log(`   - Roles del admin: ${admin.usuariorol_usuariorol_usuario_idTousuario.map(ur => ur.rol.nombre).join(', ')}`);
    }
    
    console.log();

    // 4. Verificar si hay datos
    const totalRegistros = grados + anios + areas + roles + permisos + usuarios + institucion + tiposSolicitud + parametros;
    
    if (totalRegistros === 0) {
      console.log('⚠️  LA BASE DE DATOS ESTÁ VACÍA');
      console.log('   Necesitas ejecutar los seeds:');
      console.log('   > npx prisma db seed');
      console.log();
    } else {
      console.log('✅ La base de datos tiene datos');
      console.log(`   Total de registros en tablas principales: ${totalRegistros}`);
      console.log();
    }

    // 5. Información de Prisma Studio
    console.log('4. Para abrir Prisma Studio:');
    console.log('   > npx prisma studio');
    console.log('   URL: http://localhost:5555');
    console.log();

  } catch (error) {
    console.error('❌ Error:', error);
    console.log();
    console.log('Posibles soluciones:');
    console.log('1. Verificar que PostgreSQL esté corriendo');
    console.log('2. Verificar DATABASE_URL en .env');
    console.log('3. Verificar que la base de datos "certificados_db" exista');
    console.log('4. Ejecutar: npx prisma generate');
    console.log('5. Ejecutar: npx prisma db push');
  } finally {
    await prisma.$disconnect();
  }

  console.log('='.repeat(60));
}

verificarConexion();
