# 🌱 Instrucciones para Ejecutar Seeds

## Prerequisitos

1. Base de datos PostgreSQL corriendo en puerto 5432
2. Base de datos `certificados_db` creada
3. Migraciones SQL ejecutadas (schema, foreign keys, índices, triggers)
4. Variables de entorno configuradas en `.env`:
   ```
   DATABASE_URL="postgresql://usuario:password@localhost:5432/certificados_db"
   ```

## Ejecutar Seeds

### Opción 1: Comando Prisma (Recomendado)
```bash
cd backend
npx prisma db seed
```

### Opción 2: Script NPM
```bash
cd backend
npm run seed
```

### Opción 3: ts-node directo
```bash
cd backend
ts-node prisma/seed.ts
```

## ¿Qué se inserta?

✅ **Configuración de la Institución**
- Datos de la I.E. Secundaria Modelo
- Código modular, UGEL, dirección, etc.

✅ **Grados (5)**
- 1° a 5° de secundaria

✅ **Años Lectivos (5)**
- 2021, 2022, 2023, 2024, 2025

✅ **Áreas Curriculares (17)**
- Matemática, Comunicación, Inglés, etc.

✅ **Roles del Sistema (5)**
- Administrador, Director, Secretaría, Docente, Operador

✅ **Permisos (40+)**
- Permisos asignados a cada rol

✅ **Usuario Administrador**
```
Username: admin
Password: admin123
Email: admin@colegio.edu.pe
```

✅ **Tipos de Solicitud (4)**
- Certificado Normal, Express, Digital, Gratuito

✅ **Parámetros del Sistema (10)**
- Configuraciones generales

## Verificar Datos Insertados

### Usando Prisma Studio
```bash
npx prisma studio
```

### Usando psql
```bash
psql -U postgres -d certificados_db

-- Ver resumen
SELECT 
    (SELECT COUNT(*) FROM grado) as grados,
    (SELECT COUNT(*) FROM aniolectivo) as anios,
    (SELECT COUNT(*) FROM areacurricular) as areas,
    (SELECT COUNT(*) FROM rol) as roles,
    (SELECT COUNT(*) FROM permiso) as permisos,
    (SELECT COUNT(*) FROM usuario) as usuarios,
    (SELECT COUNT(*) FROM tiposolicitud) as tipos_solicitud,
    (SELECT COUNT(*) FROM parametro) as parametros;
```

## Resetear Base de Datos

⚠️ **CUIDADO**: Esto eliminará TODOS los datos

```bash
npx prisma migrate reset
```

Esto automáticamente:
1. Borra todas las tablas
2. Vuelve a crear las tablas
3. Ejecuta los seeds

## Solución de Problemas

### Error: Cannot find module '@prisma/client'
```bash
npm install @prisma/client
npx prisma generate
```

### Error: Cannot find module 'ts-node'
```bash
npm install -D ts-node
```

### Error de conexión a la BD
- Verificar que PostgreSQL esté corriendo
- Verificar el `DATABASE_URL` en `.env`
- Verificar que la base de datos `certificados_db` exista

### Seeds no se ejecutan automáticamente
Verificar que `package.json` tenga:
```json
{
  "prisma": {
    "seed": "ts-node prisma/seed.ts"
  }
}
```

## Contraseñas

Todas las contraseñas están hasheadas con bcrypt (10 rounds).

**Contraseña de prueba:**
- Texto plano: `admin123`
- Hash bcrypt: `$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy`

⚠️ **IMPORTANTE**: Cambiar estas contraseñas en producción!

## Notas Importantes

- Los seeds usan `upsert` para evitar duplicados
- Puedes ejecutar los seeds múltiples veces sin problemas
- Si un registro ya existe, se mantiene sin cambios
- Las relaciones entre tablas se respetan (foreign keys)
- Los permisos se asignan automáticamente a los roles

## Próximos Pasos

Después de ejecutar los seeds exitosamente:

1. ✅ Verificar datos en Prisma Studio
2. ✅ Probar login con usuario admin
3. ✅ Verificar que los roles y permisos funcionen
4. 🔄 Crear más usuarios de prueba si es necesario
5. 🔄 Agregar estudiantes y matrículas de ejemplo
