# Sprint 9: Módulo de Pagos

## Backend

### Repositories
- [ ] `src/repositories/pago.repository.ts`

### Services
- [ ] Crear `src/services/pagos.service.ts`
  - [ ] Registrar pago
  - [ ] Generar número de orden
  - [ ] Validar pago
  - [ ] Conciliar pago
  - [ ] Rechazar pago

### Controllers
- [ ] `src/controllers/pagos.controller.ts`
- [ ] GET `/api/pagos`
- [ ] GET `/api/pagos/:id`
- [ ] POST `/api/pagos`
- [ ] PUT `/api/pagos/:id/validar`
- [ ] PUT `/api/pagos/:id/conciliar`
- [ ] PUT `/api/pagos/:id/rechazar`
- [ ] GET `/api/pagos/pendientes`

### Routes
- [ ] `src/routes/pagos.routes.ts`

### Upload de Comprobantes
- [ ] Configurar multer
- [ ] Middleware de upload
- [ ] Validar formatos (PDF, JPG, PNG)
- [ ] Almacenar comprobantes

---

## Frontend

### Types
- [ ] `src/types/pago.types.ts`

### Services
- [ ] `src/services/pagos.service.ts`

### Hooks
- [ ] `src/hooks/usePagos.ts`

### Componentes
- [ ] `src/components/pagos/PagosList.tsx`
- [ ] `src/components/pagos/PagoCard.tsx`
- [ ] `src/components/pagos/PagoForm.tsx`
- [ ] `src/components/pagos/ValidarPago.tsx`
- [ ] `src/components/pagos/UploadComprobante.tsx`
- [ ] `src/components/pagos/VisorComprobante.tsx`

### Páginas
- [ ] `src/pages/pagos/PagosPage.tsx`
- [ ] `src/pages/pagos/DetailPage.tsx`
- [ ] `src/pages/pagos/ValidarPage.tsx`

### Features
- [ ] Upload de comprobante
- [ ] Vista previa de comprobante
- [ ] Validación de pago
- [ ] Conciliación
- [ ] Filtros (estado, fecha, monto)
- [ ] Reportes de pagos

---

## Testing

### Backend
- [ ] Test registro de pago
- [ ] Test validación
- [ ] Test upload de comprobante
- [ ] Test conciliación

### Frontend
- [ ] Test PagoForm
- [ ] Test UploadComprobante
- [ ] Test ValidarPago

---

## Verificación
- [ ] Pagos funcionan end-to-end
- [ ] Upload de comprobante funciona
- [ ] Validación funciona
- [ ] Conciliación funciona
- [ ] Tests pasan
