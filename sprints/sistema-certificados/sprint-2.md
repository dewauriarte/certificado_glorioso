# Sprint 2: Base de Datos y Prisma

## Backend

### Instalación Prisma
- [x] Instalar: `npm install prisma @prisma/client`
- [x] Inicializar: `npx prisma init`
- [x] Configurar `DATABASE_URL` en `.env`

### Migración de BD
- [x] Conectar a PostgreSQL (puerto 5432)
- [x] Crear base de datos: `certificados_db`
- [x] Ejecutar scripts SQL optimizados:
  - [x] `01_schema_optimizado.sql`
  - [x] `02_certificados_usuarios.sql`
  - [x] `03_foreign_keys.sql`
  - [x] `04_indices.sql`
  - [x] `05_triggers_funciones.sql`

### Generar Schema Prisma
- [x] Ejecutar: `npx prisma db pull`
- [x] Revisar `prisma/schema.prisma` generado (29 modelos)
- [x] Ejecutar: `npx prisma generate`
- [x] Verificar cliente Prisma creado

### Configuración Prisma
- [x] Crear `src/config/database.ts`
- [x] Exportar instancia de PrismaClient
- [x] Configurar singleton pattern
- [x] Manejar desconexión en shutdown

### Repositories Base
- [x] Crear `src/repositories/base.repository.ts`
- [x] Crear `src/repositories/estudiante.repository.ts`
- [x] Crear `src/repositories/usuario.repository.ts`
- [x] Implementar métodos CRUD básicos

### Seeds (Datos Iniciales)
- [x] Crear `prisma/seed.ts`
- [x] Insertar años lectivos (2021-2025)
- [x] Insertar grados (1-5)
- [x] Insertar áreas curriculares básicas
- [x] Insertar usuario admin
- [x] Insertar roles básicos
- [x] Script: `npx prisma db seed`

---

## Testing

### Tests de BD
- [ ] Test de conexión a BD
- [ ] Tests de repositories (CRUD)
- [ ] Tests de transacciones
- [ ] Mock de Prisma para tests unitarios

---

## Verificación Final
- [x] BD creada con 29 tablas
- [x] 90+ índices creados
- [x] Triggers funcionando
- [x] Prisma Client generado
- [x] Seeds ejecutados correctamente
- [x] Conexión desde backend funcional
- [x] Repositories probados
