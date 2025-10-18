import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Comenzando seeds...');

  // ============================================
  // 1. CONFIGURACIÓN DE LA INSTITUCIÓN
  // ============================================
  console.log('📋 Insertando configuración de la institución...');
  
  await prisma.configuracioninstitucion.upsert({
    where: { codigomodular: '0401234' },
    update: {},
    create: {
      codigomodular: '0401234',
      nombre: 'INSTITUCIÓN EDUCATIVA SECUNDARIA MODELO',
      ugel: 'UGEL PUNO',
      distrito: 'ACORA',
      provincia: 'PUNO',
      departamento: 'PUNO',
      direccion: 'Jr. Ejemplo 123',
      telefono: '051-123456',
      email: 'colegio@ejemplo.edu.pe',
      nombredirector: 'Juan Pérez García',
      cargodirector: 'Director',
      textolegal: 'El certificado de estudios debe contar con la firma del funcionario responsable de la emisión para tener validez, conforme con la Resolución Ministerial N° 432-2020-MINEDU.',
      activo: true,
    },
  });

  // ============================================
  // 2. GRADOS DE SECUNDARIA
  // ============================================
  console.log('📚 Insertando grados...');
  
  const grados = [
    { numero: 1, nombre: 'PRIMER', orden: 1 },
    { numero: 2, nombre: 'SEGUNDO', orden: 2 },
    { numero: 3, nombre: 'TERCER', orden: 3 },
    { numero: 4, nombre: 'CUARTO', orden: 4 },
    { numero: 5, nombre: 'QUINTO', orden: 5 },
  ];

  for (const grado of grados) {
    await prisma.grado.upsert({
      where: { numero: grado.numero },
      update: {},
      create: grado,
    });
  }

  // ============================================
  // 3. AÑOS LECTIVOS (5 AÑOS)
  // ============================================
  console.log('📅 Insertando años lectivos...');
  
  const aniosLectivos = [
    { anio: 2021, fechainicio: new Date('2021-03-01'), fechafin: new Date('2021-12-20'), activo: false },
    { anio: 2022, fechainicio: new Date('2022-03-01'), fechafin: new Date('2022-12-20'), activo: false },
    { anio: 2023, fechainicio: new Date('2023-03-01'), fechafin: new Date('2023-12-20'), activo: false },
    { anio: 2024, fechainicio: new Date('2024-03-01'), fechafin: new Date('2024-12-20'), activo: false },
    { anio: 2025, fechainicio: new Date('2025-03-01'), fechafin: new Date('2025-12-20'), activo: true },
  ];

  for (const anio of aniosLectivos) {
    await prisma.aniolectivo.upsert({
      where: { anio: anio.anio },
      update: {},
      create: anio,
    });
  }

  // ============================================
  // 4. ÁREAS CURRICULARES BÁSICAS
  // ============================================
  console.log('📖 Insertando áreas curriculares...');
  
  const areas = [
    { codigo: 'MAT', nombre: 'MATEMÁTICA', orden: 1, escompetenciatransversal: false },
    { codigo: 'COM', nombre: 'COMUNICACIÓN', orden: 2, escompetenciatransversal: false },
    { codigo: 'ING', nombre: 'INGLÉS', orden: 3, escompetenciatransversal: false },
    { codigo: 'CYT', nombre: 'CIENCIA Y TECNOLOGÍA', orden: 4, escompetenciatransversal: false },
    { codigo: 'CS', nombre: 'CIENCIAS SOCIALES', orden: 5, escompetenciatransversal: false },
    { codigo: 'DPCC', nombre: 'DESARROLLO PERSONAL, CIUDADANÍA Y CÍVICA', orden: 6, escompetenciatransversal: false },
    { codigo: 'EPT', nombre: 'EDUCACIÓN PARA EL TRABAJO', orden: 7, escompetenciatransversal: false },
    { codigo: 'EF', nombre: 'EDUCACIÓN FÍSICA', orden: 8, escompetenciatransversal: false },
    { codigo: 'ER', nombre: 'EDUCACIÓN RELIGIOSA', orden: 9, escompetenciatransversal: false },
    { codigo: 'AYC', nombre: 'ARTE Y CULTURA', orden: 10, escompetenciatransversal: false },
    { codigo: 'HGE', nombre: 'HISTORIA, GEOGRAFÍA Y ECONOMÍA', orden: 11, escompetenciatransversal: false },
    { codigo: 'FCC', nombre: 'FORMACIÓN CIUDADANA Y CÍVICA', orden: 12, escompetenciatransversal: false },
    { codigo: 'PFRH', nombre: 'PERSONA, FAMILIA Y RELACIONES HUMANAS', orden: 13, escompetenciatransversal: false },
    { codigo: 'CTA', nombre: 'CIENCIA, TECNOLOGÍA Y AMBIENTE', orden: 14, escompetenciatransversal: false },
    { codigo: 'ARTE', nombre: 'ARTE', orden: 15, escompetenciatransversal: false },
    { codigo: 'CSL', nombre: 'CASTELLANO COMO SEGUNDA LENGUA', orden: 16, escompetenciatransversal: false },
    { codigo: 'COMP', nombre: 'COMPORTAMIENTO', orden: 99, escompetenciatransversal: false },
  ];

  for (const area of areas) {
    await prisma.areacurricular.upsert({
      where: { codigo: area.codigo },
      update: {},
      create: area,
    });
  }

  // ============================================
  // 5. ROLES BÁSICOS
  // ============================================
  console.log('👥 Insertando roles...');
  
  const roles = [
    { codigo: 'ADMIN', nombre: 'Administrador', descripcion: 'Administrador del sistema con acceso total', nivel: 1 },
    { codigo: 'DIRECTOR', nombre: 'Director', descripcion: 'Director de la institución educativa', nivel: 2 },
    { codigo: 'SECRETARIA', nombre: 'Secretaría', descripcion: 'Personal de secretaría y mesa de partes', nivel: 3 },
    { codigo: 'DOCENTE', nombre: 'Docente', descripcion: 'Profesor encargado de registro de notas', nivel: 4 },
    { codigo: 'OPERADOR', nombre: 'Operador', descripcion: 'Operador del sistema para consultas', nivel: 5 },
  ];

  for (const rol of roles) {
    await prisma.rol.upsert({
      where: { codigo: rol.codigo },
      update: {},
      create: rol,
    });
  }

  // ============================================
  // 6. PERMISOS DEL SISTEMA
  // ============================================
  console.log('🔐 Insertando permisos...');
  
  const permisos = [
    // Estudiantes
    { codigo: 'EST_VER', nombre: 'Ver estudiantes', modulo: 'ESTUDIANTES' },
    { codigo: 'EST_CREAR', nombre: 'Crear estudiantes', modulo: 'ESTUDIANTES' },
    { codigo: 'EST_EDITAR', nombre: 'Editar estudiantes', modulo: 'ESTUDIANTES' },
    { codigo: 'EST_ELIMINAR', nombre: 'Eliminar estudiantes', modulo: 'ESTUDIANTES' },
    // Matrículas
    { codigo: 'MAT_VER', nombre: 'Ver matrículas', modulo: 'MATRICULAS' },
    { codigo: 'MAT_CREAR', nombre: 'Crear matrículas', modulo: 'MATRICULAS' },
    { codigo: 'MAT_EDITAR', nombre: 'Editar matrículas', modulo: 'MATRICULAS' },
    // Notas
    { codigo: 'NOT_VER', nombre: 'Ver notas', modulo: 'NOTAS' },
    { codigo: 'NOT_CREAR', nombre: 'Registrar notas', modulo: 'NOTAS' },
    { codigo: 'NOT_EDITAR', nombre: 'Editar notas', modulo: 'NOTAS' },
    { codigo: 'NOT_VALIDAR', nombre: 'Validar notas', modulo: 'NOTAS' },
    // Actas
    { codigo: 'ACT_VER', nombre: 'Ver actas', modulo: 'ACTAS' },
    { codigo: 'ACT_SUBIR', nombre: 'Subir actas', modulo: 'ACTAS' },
    { codigo: 'ACT_PROCESAR', nombre: 'Procesar actas con IA', modulo: 'ACTAS' },
    { codigo: 'ACT_EXPORTAR', nombre: 'Exportar a Excel', modulo: 'ACTAS' },
    // Certificados
    { codigo: 'CERT_VER', nombre: 'Ver certificados', modulo: 'CERTIFICADOS' },
    { codigo: 'CERT_GENERAR', nombre: 'Generar certificados', modulo: 'CERTIFICADOS' },
    { codigo: 'CERT_FIRMAR', nombre: 'Firmar certificados', modulo: 'CERTIFICADOS' },
    { codigo: 'CERT_ANULAR', nombre: 'Anular certificados', modulo: 'CERTIFICADOS' },
    { codigo: 'CERT_DESCARGAR', nombre: 'Descargar certificados', modulo: 'CERTIFICADOS' },
    // Solicitudes
    { codigo: 'SOL_VER', nombre: 'Ver solicitudes', modulo: 'SOLICITUDES' },
    { codigo: 'SOL_CREAR', nombre: 'Crear solicitudes', modulo: 'SOLICITUDES' },
    { codigo: 'SOL_PROCESAR', nombre: 'Procesar solicitudes', modulo: 'SOLICITUDES' },
    { codigo: 'SOL_APROBAR', nombre: 'Aprobar solicitudes', modulo: 'SOLICITUDES' },
    { codigo: 'SOL_ENTREGAR', nombre: 'Entregar solicitudes', modulo: 'SOLICITUDES' },
    // Pagos
    { codigo: 'PAG_VER', nombre: 'Ver pagos', modulo: 'PAGOS' },
    { codigo: 'PAG_REGISTRAR', nombre: 'Registrar pagos', modulo: 'PAGOS' },
    { codigo: 'PAG_CONCILIAR', nombre: 'Conciliar pagos', modulo: 'PAGOS' },
    // Usuarios
    { codigo: 'USU_VER', nombre: 'Ver usuarios', modulo: 'USUARIOS' },
    { codigo: 'USU_CREAR', nombre: 'Crear usuarios', modulo: 'USUARIOS' },
    { codigo: 'USU_EDITAR', nombre: 'Editar usuarios', modulo: 'USUARIOS' },
    { codigo: 'USU_ELIMINAR', nombre: 'Eliminar usuarios', modulo: 'USUARIOS' },
    { codigo: 'USU_ROLES', nombre: 'Asignar roles', modulo: 'USUARIOS' },
    // Reportes
    { codigo: 'REP_ESTUDIANTES', nombre: 'Reporte de estudiantes', modulo: 'REPORTES' },
    { codigo: 'REP_NOTAS', nombre: 'Reporte de notas', modulo: 'REPORTES' },
    { codigo: 'REP_CERTIFICADOS', nombre: 'Reporte de certificados', modulo: 'REPORTES' },
    { codigo: 'REP_SOLICITUDES', nombre: 'Reporte de solicitudes', modulo: 'REPORTES' },
    // Configuración
    { codigo: 'CONF_VER', nombre: 'Ver configuración', modulo: 'CONFIGURACION' },
    { codigo: 'CONF_EDITAR', nombre: 'Editar configuración', modulo: 'CONFIGURACION' },
    // Auditoría
    { codigo: 'AUD_VER', nombre: 'Ver auditoría', modulo: 'AUDITORIA' },
  ];

  for (const permiso of permisos) {
    await prisma.permiso.upsert({
      where: { codigo: permiso.codigo },
      update: {},
      create: permiso,
    });
  }

  // ============================================
  // 7. ASIGNACIÓN DE PERMISOS A ROLES
  // ============================================
  console.log('🔗 Asignando permisos a roles...');
  
  // Obtener todos los roles y permisos
  const allRoles = await prisma.rol.findMany();
  const allPermisos = await prisma.permiso.findMany();

  // Administrador: TODOS los permisos
  const adminRole = allRoles.find(r => r.codigo === 'ADMIN');
  if (adminRole) {
    for (const permiso of allPermisos) {
      await prisma.rolpermiso.upsert({
        where: {
          rol_id_permiso_id: {
            rol_id: adminRole.id,
            permiso_id: permiso.id,
          },
        },
        update: {},
        create: {
          rol_id: adminRole.id,
          permiso_id: permiso.id,
        },
      });
    }
  }

  // Director: Ver todo, generar y firmar certificados
  const directorRole = allRoles.find(r => r.codigo === 'DIRECTOR');
  const directorPermisosCodigos = [
    'EST_VER', 'MAT_VER', 'NOT_VER', 'ACT_VER',
    'CERT_VER', 'CERT_GENERAR', 'CERT_FIRMAR', 'CERT_DESCARGAR',
    'SOL_VER', 'SOL_APROBAR', 'PAG_VER',
    'REP_ESTUDIANTES', 'REP_NOTAS', 'REP_CERTIFICADOS', 'REP_SOLICITUDES',
    'AUD_VER'
  ];
  if (directorRole) {
    for (const codigoPermiso of directorPermisosCodigos) {
      const permiso = allPermisos.find(p => p.codigo === codigoPermiso);
      if (permiso) {
        await prisma.rolpermiso.upsert({
          where: {
            rol_id_permiso_id: {
              rol_id: directorRole.id,
              permiso_id: permiso.id,
            },
          },
          update: {},
          create: {
            rol_id: directorRole.id,
            permiso_id: permiso.id,
          },
        });
      }
    }
  }

  // Secretaría: Gestión de estudiantes, solicitudes y pagos
  const secretariaRole = allRoles.find(r => r.codigo === 'SECRETARIA');
  const secretariaPermisosCodigos = [
    'EST_VER', 'EST_CREAR', 'EST_EDITAR',
    'MAT_VER', 'MAT_CREAR', 'MAT_EDITAR',
    'NOT_VER',
    'CERT_VER', 'CERT_DESCARGAR',
    'SOL_VER', 'SOL_CREAR', 'SOL_PROCESAR', 'SOL_ENTREGAR',
    'PAG_VER', 'PAG_REGISTRAR', 'PAG_CONCILIAR',
    'REP_ESTUDIANTES', 'REP_SOLICITUDES'
  ];
  if (secretariaRole) {
    for (const codigoPermiso of secretariaPermisosCodigos) {
      const permiso = allPermisos.find(p => p.codigo === codigoPermiso);
      if (permiso) {
        await prisma.rolpermiso.upsert({
          where: {
            rol_id_permiso_id: {
              rol_id: secretariaRole.id,
              permiso_id: permiso.id,
            },
          },
          update: {},
          create: {
            rol_id: secretariaRole.id,
            permiso_id: permiso.id,
          },
        });
      }
    }
  }

  // Docente: Gestión de notas y actas
  const docenteRole = allRoles.find(r => r.codigo === 'DOCENTE');
  const docentePermisosCodigos = [
    'EST_VER',
    'MAT_VER',
    'NOT_VER', 'NOT_CREAR', 'NOT_EDITAR',
    'ACT_VER', 'ACT_SUBIR', 'ACT_PROCESAR', 'ACT_EXPORTAR',
    'REP_NOTAS'
  ];
  if (docenteRole) {
    for (const codigoPermiso of docentePermisosCodigos) {
      const permiso = allPermisos.find(p => p.codigo === codigoPermiso);
      if (permiso) {
        await prisma.rolpermiso.upsert({
          where: {
            rol_id_permiso_id: {
              rol_id: docenteRole.id,
              permiso_id: permiso.id,
            },
          },
          update: {},
          create: {
            rol_id: docenteRole.id,
            permiso_id: permiso.id,
          },
        });
      }
    }
  }

  // Operador: Solo lectura
  const operadorRole = allRoles.find(r => r.codigo === 'OPERADOR');
  const operadorPermisosCodigos = [
    'EST_VER', 'MAT_VER', 'NOT_VER', 'CERT_VER', 'SOL_VER'
  ];
  if (operadorRole) {
    for (const codigoPermiso of operadorPermisosCodigos) {
      const permiso = allPermisos.find(p => p.codigo === codigoPermiso);
      if (permiso) {
        await prisma.rolpermiso.upsert({
          where: {
            rol_id_permiso_id: {
              rol_id: operadorRole.id,
              permiso_id: permiso.id,
            },
          },
          update: {},
          create: {
            rol_id: operadorRole.id,
            permiso_id: permiso.id,
          },
        });
      }
    }
  }

  // ============================================
  // 8. USUARIO ADMINISTRADOR
  // ============================================
  console.log('👤 Insertando usuario administrador...');
  
  // Contraseña: admin123
  // Hash generado con bcrypt (rounds=10)
  const adminUser = await prisma.usuario.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      email: 'admin@colegio.edu.pe',
      passwordhash: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', // admin123
      nombres: 'Administrador',
      apellidos: 'Sistema',
      cargo: 'Administrador del Sistema',
      activo: true,
      cambiarpassword: true,
    },
  });

  // Asignar rol de administrador
  if (adminRole && adminUser) {
    await prisma.usuariorol.upsert({
      where: {
        usuario_id_rol_id: {
          usuario_id: adminUser.id,
          rol_id: adminRole.id,
        },
      },
      update: {},
      create: {
        usuario_id: adminUser.id,
        rol_id: adminRole.id,
        activo: true,
      },
    });
  }

  // ============================================
  // 9. TIPOS DE SOLICITUD
  // ============================================
  console.log('📋 Insertando tipos de solicitud...');
  
  const tiposSolicitud = [
    {
      codigo: 'CERT_NORMAL',
      nombre: 'Certificado de Estudios Normal',
      descripcion: 'Certificado de estudios con entrega en 7 días',
      requierepago: true,
      montobase: 30.00,
      tiempoentregadias: 7,
    },
    {
      codigo: 'CERT_EXPRESS',
      nombre: 'Certificado de Estudios Express',
      descripcion: 'Certificado de estudios con entrega en 48 horas',
      requierepago: true,
      montobase: 60.00,
      tiempoentregadias: 2,
    },
    {
      codigo: 'CERT_DIGITAL',
      nombre: 'Certificado de Estudios Digital',
      descripcion: 'Certificado de estudios en formato digital PDF',
      requierepago: true,
      montobase: 20.00,
      tiempoentregadias: 1,
    },
    {
      codigo: 'CERT_GRATUITO',
      nombre: 'Certificado de Estudios Gratuito',
      descripcion: 'Certificado de estudios sin costo (primera vez)',
      requierepago: false,
      montobase: 0.00,
      tiempoentregadias: 10,
    },
  ];

  for (const tipo of tiposSolicitud) {
    await prisma.tiposolicitud.upsert({
      where: { codigo: tipo.codigo },
      update: {},
      create: tipo,
    });
  }

  // ============================================
  // 10. PARÁMETROS DEL SISTEMA
  // ============================================
  console.log('⚙️ Insertando parámetros del sistema...');
  
  const parametros = [
    {
      codigo: 'CERT_TIEMPO_VALIDEZ',
      nombre: 'Tiempo de validez del certificado',
      valor: '10',
      tipo: 'INT',
      descripcion: 'Años de validez del certificado',
      modificable: true,
    },
    {
      codigo: 'CERT_PREFIJO_CODIGO',
      nombre: 'Prefijo del código virtual',
      valor: 'CERT-',
      tipo: 'STRING',
      descripcion: 'Prefijo para el código virtual del certificado',
      modificable: true,
    },
    {
      codigo: 'SOL_TIEMPO_MAX_PROCESO',
      nombre: 'Tiempo máximo de procesamiento',
      valor: '15',
      tipo: 'INT',
      descripcion: 'Días máximos para procesar una solicitud',
      modificable: true,
    },
    {
      codigo: 'PAG_MONTO_MINIMO',
      nombre: 'Monto mínimo de pago',
      valor: '10.00',
      tipo: 'DECIMAL',
      descripcion: 'Monto mínimo para registrar un pago',
      modificable: true,
    },
    {
      codigo: 'NOTIF_EMAIL_HABILITADO',
      nombre: 'Notificaciones por email habilitadas',
      valor: 'true',
      tipo: 'BOOLEAN',
      descripcion: 'Habilita el envío de notificaciones por correo',
      modificable: true,
    },
    {
      codigo: 'NOTIF_SMS_HABILITADO',
      nombre: 'Notificaciones por SMS habilitadas',
      valor: 'false',
      tipo: 'BOOLEAN',
      descripcion: 'Habilita el envío de notificaciones por SMS',
      modificable: true,
    },
    {
      codigo: 'SIS_NOMBRE_CORTO',
      nombre: 'Nombre corto del sistema',
      valor: 'SISCERT',
      tipo: 'STRING',
      descripcion: 'Nombre corto del sistema',
      modificable: false,
    },
    {
      codigo: 'SIS_VERSION',
      nombre: 'Versión del sistema',
      valor: '1.0.0',
      tipo: 'STRING',
      descripcion: 'Versión actual del sistema',
      modificable: false,
    },
    {
      codigo: 'CERT_LUGAR_EMISION',
      nombre: 'Lugar de emisión por defecto',
      valor: 'ACORA',
      tipo: 'STRING',
      descripcion: 'Lugar de emisión de certificados',
      modificable: true,
    },
    {
      codigo: 'IA_CONFIANZA_MINIMA',
      nombre: 'Confianza mínima de IA',
      valor: '0.85',
      tipo: 'DECIMAL',
      descripcion: 'Nivel mínimo de confianza para aceptar datos de IA',
      modificable: true,
    },
  ];

  for (const parametro of parametros) {
    await prisma.parametro.upsert({
      where: { codigo: parametro.codigo },
      update: {},
      create: parametro,
    });
  }

  // ============================================
  // RESUMEN
  // ============================================
  console.log('\n✅ Seeds completados exitosamente!\n');
  
  const institucion = await prisma.configuracioninstitucion.findFirst();
  const totalGrados = await prisma.grado.count();
  const totalAnios = await prisma.aniolectivo.count();
  const totalAreas = await prisma.areacurricular.count();
  const totalRoles = await prisma.rol.count();
  const totalPermisos = await prisma.permiso.count();
  const totalTiposSolicitud = await prisma.tiposolicitud.count();
  const totalUsuarios = await prisma.usuario.count();
  const totalParametros = await prisma.parametro.count();

  console.log('📊 Resumen de datos insertados:');
  console.log(`   Institución: ${institucion?.nombre}`);
  console.log(`   Grados: ${totalGrados}`);
  console.log(`   Años lectivos: ${totalAnios}`);
  console.log(`   Áreas curriculares: ${totalAreas}`);
  console.log(`   Roles: ${totalRoles}`);
  console.log(`   Permisos: ${totalPermisos}`);
  console.log(`   Tipos de solicitud: ${totalTiposSolicitud}`);
  console.log(`   Usuarios: ${totalUsuarios}`);
  console.log(`   Parámetros: ${totalParametros}`);
  console.log('\n🔑 Usuario admin creado:');
  console.log('   Username: admin');
  console.log('   Password: admin123');
  console.log('   Email: admin@colegio.edu.pe');
  console.log('   ⚠️  IMPORTANTE: Cambiar la contraseña en producción!\n');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Error durante la ejecución de seeds:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
