-- ============================================
-- SEEDS - DATOS INICIALES
-- Sistema de Certificados
-- ============================================

-- ============================================
-- 1. CONFIGURACIÓN DE LA INSTITUCIÓN
-- ============================================

INSERT INTO ConfiguracionInstitucion (
    codigoModular,
    nombre,
    ugel,
    distrito,
    provincia,
    departamento,
    direccion,
    telefono,
    email,
    nombreDirector,
    cargoDirector,
    textoLegal
) VALUES (
    '0401234',
    'INSTITUCIÓN EDUCATIVA SECUNDARIA MODELO',
    'UGEL PUNO',
    'ACORA',
    'PUNO',
    'PUNO',
    'Jr. Ejemplo 123',
    '051-123456',
    'colegio@ejemplo.edu.pe',
    'Juan Pérez García',
    'Director',
    'El certificado de estudios debe contar con la firma del funcionario responsable de la emisión para tener validez, conforme con la Resolución Ministerial N° 432-2020-MINEDU.'
);

-- ============================================
-- 2. GRADOS DE SECUNDARIA
-- ============================================

INSERT INTO Grado (numero, nombre, orden) VALUES
                                              (1, 'PRIMER', 1),
                                              (2, 'SEGUNDO', 2),
                                              (3, 'TERCER', 3),
                                              (4, 'CUARTO', 4),
                                              (5, 'QUINTO', 5);

-- ============================================
-- 3. AÑOS LECTIVOS
-- ============================================

INSERT INTO AnioLectivo (anio, fechaInicio, fechaFin, activo) VALUES
                                                                  (2020, '2020-03-01', '2020-12-20', false),
                                                                  (2021, '2021-03-01', '2021-12-20', false),
                                                                  (2022, '2022-03-01', '2022-12-20', false),
                                                                  (2023, '2023-03-01', '2023-12-20', false),
                                                                  (2024, '2024-03-01', '2024-12-20', false),
                                                                  (2025, '2025-03-01', '2025-12-20', true);

-- ============================================
-- 4. SECCIONES POR GRADO Y AÑO
-- ============================================

-- Secciones para 2024
INSERT INTO Seccion (nombre, grado_id, anioLectivo_id, capacidad)
SELECT
    s.nombre,
    g.id,
    a.id,
    30
FROM (VALUES ('A'), ('B'), ('C')) AS s(nombre)
         CROSS JOIN Grado g
         CROSS JOIN AnioLectivo a
WHERE a.anio = 2024;

-- Secciones para 2025
INSERT INTO Seccion (nombre, grado_id, anioLectivo_id, capacidad)
SELECT
    s.nombre,
    g.id,
    a.id,
    30
FROM (VALUES ('A'), ('B'), ('C')) AS s(nombre)
         CROSS JOIN Grado g
         CROSS JOIN AnioLectivo a
WHERE a.anio = 2025;

-- ============================================
-- 5. ÁREAS CURRICULARES
-- ============================================

INSERT INTO AreaCurricular (codigo, nombre, orden, esCompetenciaTransversal) VALUES
                                                                                 ('MAT', 'MATEMÁTICA', 1, false),
                                                                                 ('COM', 'COMUNICACIÓN', 2, false),
                                                                                 ('ING', 'INGLÉS', 3, false),
                                                                                 ('CYT', 'CIENCIA Y TECNOLOGÍA', 4, false),
                                                                                 ('CS', 'CIENCIAS SOCIALES', 5, false),
                                                                                 ('DPCC', 'DESARROLLO PERSONAL, CIUDADANÍA Y CÍVICA', 6, false),
                                                                                 ('EPT', 'EDUCACIÓN PARA EL TRABAJO', 7, false),
                                                                                 ('EF', 'EDUCACIÓN FÍSICA', 8, false),
                                                                                 ('ER', 'EDUCACIÓN RELIGIOSA', 9, false),
                                                                                 ('AYC', 'ARTE Y CULTURA', 10, false),
                                                                                 ('HGE', 'HISTORIA, GEOGRAFÍA Y ECONOMÍA', 11, false),
                                                                                 ('FCC', 'FORMACIÓN CIUDADANA Y CÍVICA', 12, false),
                                                                                 ('PFRH', 'PERSONA, FAMILIA Y RELACIONES HUMANAS', 13, false),
                                                                                 ('CTA', 'CIENCIA, TECNOLOGÍA Y AMBIENTE', 14, false),
                                                                                 ('ARTE', 'ARTE', 15, false),
                                                                                 ('CSL', 'CASTELLANO COMO SEGUNDA LENGUA', 16, false),
                                                                                 ('COMP', 'COMPORTAMIENTO', 99, false);

-- ============================================
-- 6. CURRÍCULO POR GRADO (2024-2025)
-- ============================================

-- Asociar todas las áreas a todos los grados para 2024 y 2025
INSERT INTO CurriculoGrado (area_id, grado_id, anioLectivo_id, orden)
SELECT
    ac.id,
    g.id,
    al.id,
    ac.orden
FROM AreaCurricular ac
         CROSS JOIN Grado g
         CROSS JOIN AnioLectivo al
WHERE al.anio IN (2024, 2025);

-- ============================================
-- 7. PERIODOS ACADÉMICOS
-- ============================================

-- Bimestres para 2024
INSERT INTO Periodo (nombre, anioLectivo_id, orden, fechaInicio, fechaFin, tipo)
SELECT
    'Bimestre ' || p.num,
    al.id,
    p.num,
    CASE p.num
        WHEN 1 THEN '2024-03-01'::DATE
        WHEN 2 THEN '2024-05-15'::DATE
        WHEN 3 THEN '2024-08-01'::DATE
        WHEN 4 THEN '2024-10-15'::DATE
END,
    CASE p.num
        WHEN 1 THEN '2024-05-14'::DATE
        WHEN 2 THEN '2024-07-31'::DATE
        WHEN 3 THEN '2024-10-14'::DATE
        WHEN 4 THEN '2024-12-20'::DATE
END,
    'BIMESTRE'
FROM (VALUES (1), (2), (3), (4)) AS p(num)
CROSS JOIN AnioLectivo al
WHERE al.anio = 2024;

-- Periodo anual 2024 (para promedios finales)
INSERT INTO Periodo (nombre, anioLectivo_id, orden, fechaInicio, fechaFin, tipo)
SELECT
    'Anual',
    id,
    5,
    '2024-03-01'::DATE,
    '2024-12-20'::DATE,
    'ANUAL'
FROM AnioLectivo
WHERE anio = 2024;

-- Bimestres para 2025
INSERT INTO Periodo (nombre, anioLectivo_id, orden, fechaInicio, fechaFin, tipo)
SELECT
    'Bimestre ' || p.num,
    al.id,
    p.num,
    CASE p.num
        WHEN 1 THEN '2025-03-01'::DATE
        WHEN 2 THEN '2025-05-15'::DATE
        WHEN 3 THEN '2025-08-01'::DATE
        WHEN 4 THEN '2025-10-15'::DATE
END,
    CASE p.num
        WHEN 1 THEN '2025-05-14'::DATE
        WHEN 2 THEN '2025-07-31'::DATE
        WHEN 3 THEN '2025-10-14'::DATE
        WHEN 4 THEN '2025-12-20'::DATE
END,
    'BIMESTRE'
FROM (VALUES (1), (2), (3), (4)) AS p(num)
CROSS JOIN AnioLectivo al
WHERE al.anio = 2025;

-- Periodo anual 2025
INSERT INTO Periodo (nombre, anioLectivo_id, orden, fechaInicio, fechaFin, tipo)
SELECT
    'Anual',
    id,
    5,
    '2025-03-01'::DATE,
    '2025-12-20'::DATE,
    'ANUAL'
FROM AnioLectivo
WHERE anio = 2025;

-- ============================================
-- 8. ROLES DEL SISTEMA
-- ============================================

INSERT INTO Rol (codigo, nombre, descripcion, nivel) VALUES
                                                         ('ADMIN', 'Administrador', 'Administrador del sistema con acceso total', 1),
                                                         ('DIRECTOR', 'Director', 'Director de la institución educativa', 2),
                                                         ('SECRETARIA', 'Secretaría', 'Personal de secretaría y mesa de partes', 3),
                                                         ('DOCENTE', 'Docente', 'Profesor encargado de registro de notas', 4),
                                                         ('OPERADOR', 'Operador', 'Operador del sistema para consultas', 5);

-- ============================================
-- 9. PERMISOS DEL SISTEMA
-- ============================================

INSERT INTO Permiso (codigo, nombre, modulo) VALUES
-- Estudiantes
('EST_VER', 'Ver estudiantes', 'ESTUDIANTES'),
('EST_CREAR', 'Crear estudiantes', 'ESTUDIANTES'),
('EST_EDITAR', 'Editar estudiantes', 'ESTUDIANTES'),
('EST_ELIMINAR', 'Eliminar estudiantes', 'ESTUDIANTES'),

-- Matrículas
('MAT_VER', 'Ver matrículas', 'MATRICULAS'),
('MAT_CREAR', 'Crear matrículas', 'MATRICULAS'),
('MAT_EDITAR', 'Editar matrículas', 'MATRICULAS'),

-- Notas
('NOT_VER', 'Ver notas', 'NOTAS'),
('NOT_CREAR', 'Registrar notas', 'NOTAS'),
('NOT_EDITAR', 'Editar notas', 'NOTAS'),
('NOT_VALIDAR', 'Validar notas', 'NOTAS'),

-- Actas
('ACT_VER', 'Ver actas', 'ACTAS'),
('ACT_SUBIR', 'Subir actas', 'ACTAS'),
('ACT_PROCESAR', 'Procesar actas con IA', 'ACTAS'),
('ACT_EXPORTAR', 'Exportar a Excel', 'ACTAS'),

-- Certificados
('CERT_VER', 'Ver certificados', 'CERTIFICADOS'),
('CERT_GENERAR', 'Generar certificados', 'CERTIFICADOS'),
('CERT_FIRMAR', 'Firmar certificados', 'CERTIFICADOS'),
('CERT_ANULAR', 'Anular certificados', 'CERTIFICADOS'),
('CERT_DESCARGAR', 'Descargar certificados', 'CERTIFICADOS'),

-- Solicitudes
('SOL_VER', 'Ver solicitudes', 'SOLICITUDES'),
('SOL_CREAR', 'Crear solicitudes', 'SOLICITUDES'),
('SOL_PROCESAR', 'Procesar solicitudes', 'SOLICITUDES'),
('SOL_APROBAR', 'Aprobar solicitudes', 'SOLICITUDES'),
('SOL_ENTREGAR', 'Entregar solicitudes', 'SOLICITUDES'),

-- Pagos
('PAG_VER', 'Ver pagos', 'PAGOS'),
('PAG_REGISTRAR', 'Registrar pagos', 'PAGOS'),
('PAG_CONCILIAR', 'Conciliar pagos', 'PAGOS'),

-- Usuarios
('USU_VER', 'Ver usuarios', 'USUARIOS'),
('USU_CREAR', 'Crear usuarios', 'USUARIOS'),
('USU_EDITAR', 'Editar usuarios', 'USUARIOS'),
('USU_ELIMINAR', 'Eliminar usuarios', 'USUARIOS'),
('USU_ROLES', 'Asignar roles', 'USUARIOS'),

-- Reportes
('REP_ESTUDIANTES', 'Reporte de estudiantes', 'REPORTES'),
('REP_NOTAS', 'Reporte de notas', 'REPORTES'),
('REP_CERTIFICADOS', 'Reporte de certificados', 'REPORTES'),
('REP_SOLICITUDES', 'Reporte de solicitudes', 'REPORTES'),

-- Configuración
('CONF_VER', 'Ver configuración', 'CONFIGURACION'),
('CONF_EDITAR', 'Editar configuración', 'CONFIGURACION'),

-- Auditoría
('AUD_VER', 'Ver auditoría', 'AUDITORIA');

-- ============================================
-- 10. ASIGNACIÓN DE PERMISOS A ROLES
-- ============================================

-- Administrador: TODOS los permisos
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
         CROSS JOIN Permiso p
WHERE r.codigo = 'ADMIN';

-- Director: Ver todo, generar y firmar certificados
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
         CROSS JOIN Permiso p
WHERE r.codigo = 'DIRECTOR'
  AND p.codigo IN (
                   'EST_VER', 'MAT_VER', 'NOT_VER', 'ACT_VER',
                   'CERT_VER', 'CERT_GENERAR', 'CERT_FIRMAR', 'CERT_DESCARGAR',
                   'SOL_VER', 'SOL_APROBAR', 'PAG_VER',
                   'REP_ESTUDIANTES', 'REP_NOTAS', 'REP_CERTIFICADOS', 'REP_SOLICITUDES',
                   'AUD_VER'
    );

-- Secretaría: Gestión de estudiantes, solicitudes y pagos
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
         CROSS JOIN Permiso p
WHERE r.codigo = 'SECRETARIA'
  AND p.codigo IN (
                   'EST_VER', 'EST_CREAR', 'EST_EDITAR',
                   'MAT_VER', 'MAT_CREAR', 'MAT_EDITAR',
                   'NOT_VER',
                   'CERT_VER', 'CERT_DESCARGAR',
                   'SOL_VER', 'SOL_CREAR', 'SOL_PROCESAR', 'SOL_ENTREGAR',
                   'PAG_VER', 'PAG_REGISTRAR', 'PAG_CONCILIAR',
                   'REP_ESTUDIANTES', 'REP_SOLICITUDES'
    );

-- Docente: Gestión de notas y actas
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
         CROSS JOIN Permiso p
WHERE r.codigo = 'DOCENTE'
  AND p.codigo IN (
                   'EST_VER',
                   'MAT_VER',
                   'NOT_VER', 'NOT_CREAR', 'NOT_EDITAR',
                   'ACT_VER', 'ACT_SUBIR', 'ACT_PROCESAR', 'ACT_EXPORTAR',
                   'REP_NOTAS'
    );

-- Operador: Solo lectura
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
         CROSS JOIN Permiso p
WHERE r.codigo = 'OPERADOR'
  AND p.codigo IN (
                   'EST_VER', 'MAT_VER', 'NOT_VER', 'CERT_VER', 'SOL_VER'
    );

-- ============================================
-- 11. TIPOS DE SOLICITUD
-- ============================================

INSERT INTO TipoSolicitud (codigo, nombre, descripcion, requierePago, montoBase, tiempoEntregaDias) VALUES
                                                                                                        ('CERT_NORMAL', 'Certificado de Estudios Normal', 'Certificado de estudios con entrega en 7 días', true, 30.00, 7),
                                                                                                        ('CERT_EXPRESS', 'Certificado de Estudios Express', 'Certificado de estudios con entrega en 48 horas', true, 60.00, 2),
                                                                                                        ('CERT_DIGITAL', 'Certificado de Estudios Digital', 'Certificado de estudios en formato digital PDF', true, 20.00, 1),
                                                                                                        ('CERT_GRATUITO', 'Certificado de Estudios Gratuito', 'Certificado de estudios sin costo (primera vez)', false, 0.00, 10);

-- ============================================
-- 12. USUARIO ADMINISTRADOR INICIAL
-- ============================================

-- Contraseña: admin123 (cambiar en producción)
-- Hash generado con bcrypt
INSERT INTO Usuario (
    username,
    email,
    passwordHash,
    nombres,
    apellidos,
    cargo,
    activo,
    cambiarPassword
) VALUES (
             'admin',
             'admin@colegio.edu.pe',
             '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', -- admin123
             'Administrador',
             'Sistema',
             'Administrador del Sistema',
             true,
             true
         );

-- Asignar rol de administrador
INSERT INTO UsuarioRol (usuario_id, rol_id)
SELECT u.id, r.id
FROM Usuario u
         CROSS JOIN Rol r
WHERE u.username = 'admin'
  AND r.codigo = 'ADMIN';

-- ============================================
-- 13. PARÁMETROS DEL SISTEMA
-- ============================================

INSERT INTO Parametro (codigo, nombre, valor, tipo, descripcion, modificable) VALUES
                                                                                  ('CERT_TIEMPO_VALIDEZ', 'Tiempo de validez del certificado', '10', 'INT', 'Años de validez del certificado', true),
                                                                                  ('CERT_PREFIJO_CODIGO', 'Prefijo del código virtual', 'CERT-', 'STRING', 'Prefijo para el código virtual del certificado', true),
                                                                                  ('SOL_TIEMPO_MAX_PROCESO', 'Tiempo máximo de procesamiento', '15', 'INT', 'Días máximos para procesar una solicitud', true),
                                                                                  ('PAG_MONTO_MINIMO', 'Monto mínimo de pago', '10.00', 'DECIMAL', 'Monto mínimo para registrar un pago', true),
                                                                                  ('NOTIF_EMAIL_HABILITADO', 'Notificaciones por email habilitadas', 'true', 'BOOLEAN', 'Habilita el envío de notificaciones por correo', true),
                                                                                  ('NOTIF_SMS_HABILITADO', 'Notificaciones por SMS habilitadas', 'false', 'BOOLEAN', 'Habilita el envío de notificaciones por SMS', true),
                                                                                  ('SIS_NOMBRE_CORTO', 'Nombre corto del sistema', 'SISCERT', 'STRING', 'Nombre corto del sistema', false),
                                                                                  ('SIS_VERSION', 'Versión del sistema', '1.0.0', 'STRING', 'Versión actual del sistema', false),
                                                                                  ('CERT_LUGAR_EMISION', 'Lugar de emisión por defecto', 'ACORA', 'STRING', 'Lugar de emisión de certificados', true),
                                                                                  ('IA_CONFIANZA_MINIMA', 'Confianza mínima de IA', '0.85', 'DECIMAL', 'Nivel mínimo de confianza para aceptar datos de IA', true);

-- ============================================
-- 14. ESTUDIANTES DE EJEMPLO (OPCIONAL)
-- ============================================

INSERT INTO Estudiante (dni, apellidoPaterno, apellidoMaterno, nombres, fechaNacimiento, sexo) VALUES
                                                                                                   ('70123456', 'QUISPE', 'MAMANI', 'Juan Carlos', '2005-03-15', 'H'),
                                                                                                   ('70234567', 'LOPEZ', 'GUTIERREZ', 'Pedro Luis', '2005-07-22', 'H'),
                                                                                                   ('70345678', 'FLORES', 'RODRIGUEZ', 'Miguel Angel', '2005-11-08', 'H');

-- ============================================
-- 15. MATRÍCULAS DE EJEMPLO (OPCIONAL)
-- ============================================

-- Matrículas para 2024 - Quinto grado (estudiantes próximos a egresar)
INSERT INTO Matricula (
    estudiante_id,
    anioLectivo_id,
    grado_id,
    seccion_id,
    situacionFinal,
    fechaMatricula
)
SELECT
    e.id,
    al.id,
    g.id,
    s.id,
    'APROBADO',
    '2024-03-01'
FROM Estudiante e
         CROSS JOIN AnioLectivo al
         CROSS JOIN Grado g
         CROSS JOIN Seccion s
WHERE al.anio = 2024
  AND g.numero = 5
  AND s.nombre = 'A'
  AND s.grado_id = g.id
  AND s.anioLectivo_id = al.id
    LIMIT 3;

-- ============================================
-- FIN DE SEEDS
-- ============================================

-- Verificar la inserción
DO $$
BEGIN
    RAISE NOTICE 'Seeds insertados correctamente';
    RAISE NOTICE 'Institución: %', (SELECT nombre FROM ConfiguracionInstitucion LIMIT 1);
    RAISE NOTICE 'Grados: %', (SELECT COUNT(*) FROM Grado);
    RAISE NOTICE 'Años lectivos: %', (SELECT COUNT(*) FROM AnioLectivo);
    RAISE NOTICE 'Áreas curriculares: %', (SELECT COUNT(*) FROM AreaCurricular);
    RAISE NOTICE 'Secciones: %', (SELECT COUNT(*) FROM Seccion);
    RAISE NOTICE 'Periodos: %', (SELECT COUNT(*) FROM Periodo);
    RAISE NOTICE 'Roles: %', (SELECT COUNT(*) FROM Rol);
    RAISE NOTICE 'Permisos: %', (SELECT COUNT(*) FROM Permiso);
    RAISE NOTICE 'Tipos de solicitud: %', (SELECT COUNT(*) FROM TipoSolicitud);
    RAISE NOTICE 'Usuarios: %', (SELECT COUNT(*) FROM Usuario);
    RAISE NOTICE 'Parámetros: %', (SELECT COUNT(*) FROM Parametro);
END $$;