# Sprint 6: Módulo de Notas y Evaluaciones

## Backend

### Repositories
- [ ] `src/repositories/nota.repository.ts`
- [ ] `src/repositories/areaCurricular.repository.ts`
- [ ] `src/repositories/periodo.repository.ts`
- [ ] `src/repositories/subsanacion.repository.ts`

### Services
- [ ] Crear `src/services/notas.service.ts`
- [ ] Validar rango de notas (0-20)
- [ ] Calcular promedios por periodo
- [ ] Calcular promedio anual
- [ ] Registrar subsanaciones
- [ ] Marcar exoneraciones/convalidaciones

### Controllers
- [ ] `src/controllers/notas.controller.ts`
- [ ] GET `/api/notas/matricula/:id`
- [ ] POST `/api/notas`
- [ ] PUT `/api/notas/:id`
- [ ] POST `/api/notas/bulk` (registro masivo)
- [ ] POST `/api/notas/:id/subsanar`
- [ ] GET `/api/notas/reporte/:matriculaId`

### Routes
- [ ] `src/routes/notas.routes.ts`

### Funcionalidades
- [ ] Registro individual de notas
- [ ] Registro masivo (por sección)
- [ ] Subsanaciones con resolución
- [ ] Exoneraciones
- [ ] Convalidaciones
- [ ] Generación de boletas

---

## Frontend

### Types
- [ ] `src/types/nota.types.ts`
- [ ] `src/types/periodo.types.ts`

### Services
- [ ] `src/services/notas.service.ts`

### Hooks
- [ ] `src/hooks/useNotas.ts`

### Componentes
- [ ] `src/components/notas/NotasTable.tsx`
- [ ] `src/components/notas/NotaCell.tsx` (editable)
- [ ] `src/components/notas/NotasForm.tsx`
- [ ] `src/components/notas/RegistroMasivo.tsx`
- [ ] `src/components/notas/Boleta.tsx`
- [ ] `src/components/notas/SubsanacionModal.tsx`

### Páginas
- [ ] `src/pages/notas/NotasPage.tsx`
- [ ] `src/pages/notas/RegistroNotasPage.tsx`
- [ ] `src/pages/notas/BoletaPage.tsx`

### Features
- [ ] Tabla editable de notas
- [ ] Selector de periodo
- [ ] Selector de sección
- [ ] Registro masivo por área
- [ ] Cálculo automático de promedios
- [ ] Vista de boleta
- [ ] Exportar boleta a PDF

---

## Testing

### Backend
- [ ] Test registro de notas
- [ ] Test validación de rango
- [ ] Test cálculo de promedios
- [ ] Test subsanaciones

### Frontend
- [ ] Test NotasTable
- [ ] Test NotaCell editable
- [ ] Test cálculo de promedios

---

## Verificación
- [ ] Registro de notas funciona
- [ ] Edición inline funciona
- [ ] Promedios se calculan correctamente
- [ ] Subsanaciones funcionan
- [ ] Boleta se genera
- [ ] Tests pasan
