# Sprint 7: Módulo de Certificados

## Backend

### Instalación
- [ ] Instalar: `puppeteer`, `qrcode`, `uuid`

### Repositories
- [ ] `src/repositories/certificado.repository.ts`
- [ ] `src/repositories/certificadoDetalle.repository.ts`
- [ ] `src/repositories/verificacion.repository.ts`

### Services
- [ ] Crear `src/services/certificados.service.ts`
  - [ ] Generar código virtual único
  - [ ] Recopilar datos del estudiante
  - [ ] Obtener matrículas completadas
  - [ ] Obtener notas por año
  - [ ] Calcular promedio general
- [ ] Crear `src/services/pdf.service.ts`
  - [ ] Generar PDF con Puppeteer
  - [ ] Calcular hash SHA-256
  - [ ] Almacenar PDF
- [ ] Crear `src/services/qr.service.ts`
  - [ ] Generar código QR
  - [ ] URL de verificación
- [ ] Crear `src/services/storage.service.ts`
  - [ ] Subir a S3/local

### Controllers
- [ ] `src/controllers/certificados.controller.ts`
- [ ] POST `/api/certificados/generar`
- [ ] GET `/api/certificados/:id`
- [ ] GET `/api/certificados/estudiante/:id`
- [ ] GET `/api/certificados/:id/pdf`
- [ ] POST `/api/certificados/:id/anular`
- [ ] POST `/api/certificados/:id/rectificar`
- [ ] GET `/api/certificados/verificar/:codigo`

### Routes
- [ ] `src/routes/certificados.routes.ts`

### Funcionalidades
- [ ] Generación de certificado
- [ ] Vista previa antes de generar
- [ ] Generación de PDF
- [ ] Generación de QR
- [ ] Anulación de certificados
- [ ] Rectificaciones
- [ ] Verificación pública

---

## Frontend

### Types
- [ ] `src/types/certificado.types.ts`

### Services
- [ ] `src/services/certificados.service.ts`

### Hooks
- [ ] `src/hooks/useCertificados.ts`

### Componentes
- [ ] `src/components/certificados/CertificadosList.tsx`
- [ ] `src/components/certificados/CertificadoCard.tsx`
- [ ] `src/components/certificados/GenerarCertificado.tsx`
- [ ] `src/components/certificados/PreviewCertificado.tsx`
- [ ] `src/components/certificados/VisorPDF.tsx`
- [ ] `src/components/certificados/VerificacionPublica.tsx`

### Páginas
- [ ] `src/pages/certificados/CertificadosPage.tsx`
- [ ] `src/pages/certificados/GenerarPage.tsx`
- [ ] `src/pages/certificados/DetailPage.tsx`
- [ ] `src/pages/verificar/VerificarPage.tsx` (pública)

### Features
- [ ] Selector de estudiante
- [ ] Vista previa de datos
- [ ] Confirmación antes de generar
- [ ] Descarga de PDF
- [ ] Visualizar QR
- [ ] Verificación pública (sin login)
- [ ] Historial de verificaciones

---

## Testing

### Backend
- [ ] Test generación de certificado
- [ ] Test generación de PDF
- [ ] Test generación de QR
- [ ] Test verificación
- [ ] Test anulación
- [ ] Test hash de PDF

### Frontend
- [ ] Test GenerarCertificado
- [ ] Test PreviewCertificado
- [ ] Test VerificacionPublica

---

## Verificación
- [ ] Certificado se genera correctamente
- [ ] PDF se crea con todos los datos
- [ ] QR funciona
- [ ] Hash se calcula
- [ ] Verificación pública funciona
- [ ] Anulación funciona
- [ ] Tests pasan
