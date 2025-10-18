# Sprint 4: Módulo de Estudiantes (CRUD)

## Backend

### Repository
- [ ] Crear `src/repositories/estudiante.repository.ts`
- [ ] Métodos: findAll, findById, findByDni, create, update, delete
- [ ] Búsqueda con filtros (nombre, dni, estado)
- [ ] Paginación

### Service
- [ ] Crear `src/services/estudiantes.service.ts`
- [ ] Validar DNI único
- [ ] Calcular edad automáticamente
- [ ] Formatear nombre completo
- [ ] Manejar estados (ACTIVO, INACTIVO)

### Controller
- [ ] Crear `src/controllers/estudiantes.controller.ts`
- [ ] GET `/api/estudiantes` (lista con filtros)
- [ ] GET `/api/estudiantes/:id`
- [ ] POST `/api/estudiantes`
- [ ] PUT `/api/estudiantes/:id`
- [ ] DELETE `/api/estudiantes/:id`
- [ ] GET `/api/estudiantes/search` (búsqueda)

### Routes
- [ ] Crear `src/routes/estudiantes.routes.ts`
- [ ] Aplicar middleware de autenticación
- [ ] Validaciones con express-validator
- [ ] Permisos por rol

### Validations
- [ ] Validar DNI (8 dígitos)
- [ ] Validar fecha de nacimiento
- [ ] Validar email (opcional)
- [ ] Validar teléfono (opcional)
- [ ] Validar sexo (M/H)

---

## Frontend

### Types
- [ ] Crear `src/types/estudiante.types.ts`
- [ ] Interfaces: Estudiante, EstudianteForm, EstudianteFilters

### Service
- [ ] Crear `src/services/estudiantes.service.ts`
- [ ] getAll(), getById(), create(), update(), delete()
- [ ] Búsqueda con filtros

### Hooks
- [ ] Crear `src/hooks/useEstudiantes.ts`
- [ ] useQuery para listar/obtener
- [ ] useMutation para crear/editar/eliminar
- [ ] Invalidación de cache

### Componentes
- [ ] Crear `src/components/estudiantes/EstudiantesList.tsx`
- [ ] Crear `src/components/estudiantes/EstudianteCard.tsx`
- [ ] Crear `src/components/estudiantes/EstudianteForm.tsx`
- [ ] Crear `src/components/estudiantes/EstudianteFilters.tsx`
- [ ] Crear `src/components/estudiantes/EstudianteModal.tsx`

### Páginas
- [ ] Crear `src/pages/estudiantes/EstudiantesPage.tsx`
- [ ] Crear `src/pages/estudiantes/EstudianteDetailPage.tsx`
- [ ] Crear `src/pages/estudiantes/EstudianteCreatePage.tsx`
- [ ] Crear `src/pages/estudiantes/EstudianteEditPage.tsx`

### Validaciones (Zod)
- [ ] Crear schema de validación
- [ ] Integrar con react-hook-form

### UI Features
- [ ] Tabla con paginación
- [ ] Búsqueda por nombre/DNI
- [ ] Filtros (estado, edad)
- [ ] Modal para crear/editar
- [ ] Confirmación para eliminar
- [ ] Mensajes de éxito/error (toast)

---

## Testing

### Backend
- [ ] Test CRUD completo
- [ ] Test validaciones
- [ ] Test búsqueda y filtros
- [ ] Test permisos

### Frontend
- [ ] Test EstudianteForm
- [ ] Test EstudiantesList
- [ ] Test useEstudiantes hook
- [ ] Test validaciones

---

## Verificación
- [ ] CRUD completo funciona
- [ ] Búsqueda funciona
- [ ] Filtros funcionan
- [ ] Paginación funciona
- [ ] Validaciones funcionan
- [ ] UI responsive
- [ ] Tests pasan
