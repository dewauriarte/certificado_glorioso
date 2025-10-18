# Sprint 11: Dashboard, Reportes y Configuración

## Backend

### Instalación
- [ ] Instalar: `exceljs` (para reportes Excel)

### Services
- [ ] Crear `src/services/reportes.service.ts`
  - [ ] Reporte de estudiantes
  - [ ] Reporte de matrículas por año
  - [ ] Reporte de certificados emitidos
  - [ ] Reporte de solicitudes por estado
  - [ ] Estadísticas generales
- [ ] Crear `src/services/estadisticas.service.ts`
  - [ ] Total estudiantes activos
  - [ ] Certificados del mes
  - [ ] Solicitudes pendientes
  - [ ] Pagos por validar

### Controllers
- [ ] `src/controllers/dashboard.controller.ts`
- [ ] GET `/api/dashboard/stats`
- [ ] GET `/api/dashboard/grafico-certificados`
- [ ] GET `/api/dashboard/grafico-solicitudes`
- [ ] `src/controllers/reportes.controller.ts`
- [ ] GET `/api/reportes/estudiantes`
- [ ] GET `/api/reportes/matriculas`
- [ ] GET `/api/reportes/certificados`
- [ ] POST `/api/reportes/excel`

### Routes
- [ ] `src/routes/dashboard.routes.ts`
- [ ] `src/routes/reportes.routes.ts`

### Configuración Institucional
- [ ] Controller para configuración
- [ ] PUT `/api/config/institucion`
- [ ] GET `/api/config/institucion`
- [ ] Upload de logo
- [ ] Upload de firma

---

## Frontend

### Instalación
- [ ] Instalar: `recharts` (gráficos)

### Types
- [ ] `src/types/dashboard.types.ts`
- [ ] `src/types/reporte.types.ts`

### Services
- [ ] `src/services/dashboard.service.ts`
- [ ] `src/services/reportes.service.ts`

### Hooks
- [ ] `src/hooks/useDashboard.ts`
- [ ] `src/hooks/useReportes.ts`

### Componentes Dashboard
- [ ] `src/components/dashboard/StatsCard.tsx`
- [ ] `src/components/dashboard/GraficoCertificados.tsx`
- [ ] `src/components/dashboard/GraficoSolicitudes.tsx`
- [ ] `src/components/dashboard/ActividadReciente.tsx`
- [ ] `src/components/dashboard/SolicitudesPendientes.tsx`

### Páginas
- [ ] `src/pages/dashboard/DashboardPage.tsx`
- [ ] `src/pages/reportes/ReportesPage.tsx`
- [ ] `src/pages/configuracion/ConfigPage.tsx`

### Componentes Reportes
- [ ] `src/components/reportes/FiltrosReporte.tsx`
- [ ] `src/components/reportes/TablaReporte.tsx`
- [ ] `src/components/reportes/ExportarExcel.tsx`

### Configuración
- [ ] `src/components/configuracion/InstitucionForm.tsx`
- [ ] `src/components/configuracion/UploadLogo.tsx`
- [ ] `src/components/configuracion/UploadFirma.tsx`

### Features Dashboard
- [ ] Cards con estadísticas principales
- [ ] Gráfico de certificados por mes
- [ ] Gráfico de solicitudes por estado
- [ ] Tabla de actividad reciente
- [ ] Lista de tareas pendientes

### Features Reportes
- [ ] Filtros por rango de fechas
- [ ] Filtros por estado
- [ ] Vista previa de datos
- [ ] Exportar a Excel
- [ ] Imprimir

---

## Testing

### Backend
- [ ] Test estadísticas
- [ ] Test generación de reportes
- [ ] Test exportación a Excel

### Frontend
- [ ] Test StatsCard
- [ ] Test gráficos
- [ ] Test exportación

---

## Verificación
- [ ] Dashboard muestra estadísticas
- [ ] Gráficos funcionan
- [ ] Reportes se generan
- [ ] Exportación a Excel funciona
- [ ] Configuración se guarda
- [ ] Upload de logo funciona
- [ ] Tests pasan
