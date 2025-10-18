# Prisma Seeds - Sistema de Certificados

## Descripción

Este directorio contiene los seeds (datos iniciales) para la base de datos del sistema de certificados.

## Datos que se insertan

Los seeds incluyen:

### 1. **Configuración de la Institución**
- Datos de la institución educativa (código modular, nombre, UGEL, etc.)
- Información del director
- Texto legal para certificados

### 2. **Grados (1-5)**
- Primer grado
- Segundo grado
- Tercer grado
- Cuarto grado
- Quinto grado

### 3. **Años Lectivos (5 años)**
- 2021
- 2022
- 2023
- 2024
- 2025 (activo)

### 4. **Áreas Curriculares Básicas (17 áreas)**
- Matemática
- Comunicación
- Inglés
- Ciencia y Tecnología
- Ciencias Sociales
- Desarrollo Personal, Ciudadanía y Cívica
- Educación para el Trabajo
- Educación Física
- Educación Religiosa
- Arte y Cultura
- Historia, Geografía y Economía
- Formación Ciudadana y Cívica
- Persona, Familia y Relaciones Humanas
- Ciencia, Tecnología y Ambiente
- Arte
- Castellano como Segunda Lengua
- Comportamiento

### 5. **Roles del Sistema (5 roles)**
- **Administrador**: Acceso total al sistema
- **Director**: Ver, generar y firmar certificados
- **Secretaría**: Gestión de estudiantes, solicitudes y pagos
- **Docente**: Gestión de notas y actas
- **Operador**: Solo lectura

### 6. **Permisos del Sistema (40+ permisos)**
Organizados por módulos:
- Estudiantes
- Matrículas
- Notas
- Actas
- Certificados
- Solicitudes
- Pagos
- Usuarios
- Reportes
- Configuración
- Auditoría

### 7. **Usuario Administrador**
- **Username**: `admin`
- **Password**: `admin123`
- **Email**: `admin@colegio.edu.pe`
- **Rol**: Administrador (con todos los permisos)

⚠️ **IMPORTANTE**: Cambiar la contraseña en producción!

### 8. **Tipos de Solicitud (4 tipos)**
- Certificado Normal (7 días, S/. 30.00)
- Certificado Express (2 días, S/. 60.00)
- Certificado Digital (1 día, S/. 20.00)
- Certificado Gratuito (10 días, gratis)

### 9. **Parámetros del Sistema (10 parámetros)**
- Configuraciones generales del sistema
- Parámetros de certificados
- Configuraciones de notificaciones
- Configuraciones de IA

## Uso

### Ejecutar los seeds

```bash
# Opción 1: Usando Prisma
npx prisma db seed

# Opción 2: Usando npm script
npm run seed

# Opción 3: Usando ts-node directamente
ts-node prisma/seed.ts
```

### Resetear la base de datos y ejecutar seeds

```bash
# Resetear la base de datos (ELIMINA TODOS LOS DATOS)
npx prisma migrate reset

# Esto automáticamente ejecutará los seeds después del reset
```

### Verificar los datos insertados

```bash
# Abrir Prisma Studio para ver los datos
npx prisma studio
```

## Notas

- Los seeds usan `upsert` para evitar duplicados
- Si un registro ya existe, se mantiene sin cambios
- Las contraseñas están hasheadas con bcrypt (10 rounds)
- El script es idempotente (se puede ejecutar múltiples veces sin causar errores)

## Contraseñas

Todas las contraseñas de prueba usan el hash de bcrypt:

```
admin123 → $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
```

Para generar nuevos hashes de contraseñas, puedes usar:

```typescript
import bcrypt from 'bcrypt';
const hash = await bcrypt.hash('tu_contraseña', 10);
```

## Estructura de la Base de Datos

Para ver el esquema completo de la base de datos, consulta el archivo `schema.prisma`.
