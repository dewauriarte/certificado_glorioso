# Sprint 5: Módulo de Matrículas

## Backend

### Repositories
- [ ] `src/repositories/matricula.repository.ts`
- [ ] `src/repositories/anioLectivo.repository.ts`
- [ ] `src/repositories/grado.repository.ts`
- [ ] `src/repositories/seccion.repository.ts`

### Services
- [ ] Crear `src/services/matriculas.service.ts`
- [ ] Validar unicidad (estudiante + año + grado)
- [ ] Generar código automático
- [ ] Validar capacidad de sección
- [ ] Calcular promedio general
- [ ] Manejar traslados y retiros

### Controllers
- [ ] Crear `src/controllers/matriculas.controller.ts`
- [ ] GET `/api/matriculas`
- [ ] GET `/api/matriculas/:id`
- [ ] POST `/api/matriculas`
- [ ] PUT `/api/matriculas/:id`
- [ ] DELETE `/api/matriculas/:id`
- [ ] GET `/api/matriculas/estudiante/:id`
- [ ] POST `/api/matriculas/:id/retirar`

### Routes
- [ ] Crear `src/routes/matriculas.routes.ts`
- [ ] Validaciones
- [ ] Permisos

### Funcionalidades Especiales
- [ ] Marcar traslado (con año y observación)
- [ ] Marcar retiro (con motivo)
- [ ] Registrar prueba de ubicación
- [ ] Registrar convalidación

---

## Frontend

### Types
- [ ] `src/types/matricula.types.ts`

### Services
- [ ] `src/services/matriculas.service.ts`

### Hooks
- [ ] `src/hooks/useMatriculas.ts`

### Componentes
- [ ] `src/components/matriculas/MatriculasList.tsx`
- [ ] `src/components/matriculas/MatriculaForm.tsx`
- [ ] `src/components/matriculas/MatriculaCard.tsx`
- [ ] `src/components/matriculas/SeleccionarEstudiante.tsx`
- [ ] `src/components/matriculas/SeleccionarGrado.tsx`
- [ ] `src/components/matriculas/SeleccionarSeccion.tsx`

### Páginas
- [ ] `src/pages/matriculas/MatriculasPage.tsx`
- [ ] `src/pages/matriculas/MatriculaDetailPage.tsx`
- [ ] `src/pages/matriculas/MatriculaCreatePage.tsx`

### Features
- [ ] Selector de estudiante (búsqueda)
- [ ] Selector de año lectivo
- [ ] Selector de grado
- [ ] Selector de sección (con capacidad)
- [ ] Registro de traslado
- [ ] Registro de retiro
- [ ] Visualizar historial de matrículas

---

## Testing

### Backend
- [ ] Test crear matrícula
- [ ] Test validación de unicidad
- [ ] Test validación de capacidad
- [ ] Test traslado
- [ ] Test retiro

### Frontend
- [ ] Test MatriculaForm
- [ ] Test selección de sección

---

## Verificación
- [ ] Matrícula funciona end-to-end
- [ ] Código se genera automáticamente
- [ ] Validaciones funcionan
- [ ] Traslados y retiros funcionan
- [ ] Tests pasan
