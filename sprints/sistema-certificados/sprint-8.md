# Sprint 8: Módulo de Solicitudes y Trámites

## Backend

### Repositories
- [ ] `src/repositories/solicitud.repository.ts`
- [ ] `src/repositories/tipoSolicitud.repository.ts`
- [ ] `src/repositories/solicitudHistorial.repository.ts`

### Services
- [ ] Crear `src/services/solicitudes.service.ts`
  - [ ] Crear solicitud
  - [ ] Generar número de expediente
  - [ ] Cambiar estado
  - [ ] Asignar certificado
  - [ ] Registrar en historial

### Controllers
- [ ] `src/controllers/solicitudes.controller.ts`
- [ ] GET `/api/solicitudes`
- [ ] GET `/api/solicitudes/:id`
- [ ] POST `/api/solicitudes`
- [ ] PUT `/api/solicitudes/:id/estado`
- [ ] GET `/api/solicitudes/estudiante/:id`
- [ ] GET `/api/solicitudes/:id/historial`
- [ ] POST `/api/solicitudes/:id/asignar-certificado`

### Routes
- [ ] `src/routes/solicitudes.routes.ts`

### Estados del Flujo
- [ ] REGISTRADA
- [ ] PAGO_VALIDADO
- [ ] EN_PROCESO
- [ ] GENERADO
- [ ] FIRMADO
- [ ] LISTO_ENTREGA
- [ ] ENTREGADO
- [ ] RECHAZADO

---

## Frontend

### Types
- [ ] `src/types/solicitud.types.ts`

### Services
- [ ] `src/services/solicitudes.service.ts`

### Hooks
- [ ] `src/hooks/useSolicitudes.ts`

### Componentes
- [ ] `src/components/solicitudes/SolicitudesList.tsx`
- [ ] `src/components/solicitudes/SolicitudCard.tsx`
- [ ] `src/components/solicitudes/SolicitudForm.tsx`
- [ ] `src/components/solicitudes/CambiarEstado.tsx`
- [ ] `src/components/solicitudes/HistorialSolicitud.tsx`
- [ ] `src/components/solicitudes/TimelineSolicitud.tsx`

### Páginas
- [ ] `src/pages/solicitudes/SolicitudesPage.tsx`
- [ ] `src/pages/solicitudes/DetailPage.tsx`
- [ ] `src/pages/solicitudes/CreatePage.tsx`

### Features
- [ ] Filtros por estado
- [ ] Timeline de estados
- [ ] Cambio de estado con modal
- [ ] Visualización de historial
- [ ] Dashboard de solicitudes pendientes

---

## Testing

### Backend
- [ ] Test crear solicitud
- [ ] Test cambio de estado
- [ ] Test historial
- [ ] Test validaciones

### Frontend
- [ ] Test SolicitudForm
- [ ] Test TimelineSolicitud
- [ ] Test cambio de estado

---

## Verificación
- [ ] Solicitudes funcionan end-to-end
- [ ] Número de expediente se genera
- [ ] Estados cambian correctamente
- [ ] Historial se registra
- [ ] Timeline se muestra
- [ ] Tests pasan
