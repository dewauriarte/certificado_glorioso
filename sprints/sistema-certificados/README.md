# Sprints - Sistema de Certificados

## Planificación de Desarrollo

### Sprint 1: Setup e Inicialización
- Instalación y configuración inicial
- Estructura de carpetas backend/frontend
- Configuración TypeScript, Vite, Express
- Health check y testing básico

### Sprint 2: Base de Datos y Prisma
- Migración de BD PostgreSQL
- Configuración Prisma
- Repositories base
- Seeds de datos iniciales

### Sprint 3: Autenticación y Autorización
- Login, registro, logout
- JWT y sesiones
- Roles y permisos
- Forgot/reset password
- Protección de rutas

### Sprint 4: Módulo de Estudiantes (CRUD)
- Backend: CRUD completo
- Frontend: Lista, formularios, búsqueda
- Validaciones y filtros
- Tests

### Sprint 5: Módulo de Matrículas
- CRUD de matrículas
- Validación de capacidad
- Traslados y retiros
- Generación automática de códigos

### Sprint 6: Módulo de Notas y Evaluaciones
- Registro de notas
- Registro masivo
- Cálculo de promedios
- Subsanaciones y boletas

### Sprint 7: Módulo de Certificados
- Generación de certificados
- PDF y QR
- Verificación pública
- Anulaciones y rectificaciones

### Sprint 8: Módulo de Solicitudes y Trámites
- CRUD de solicitudes
- Estados y workflow
- Historial y timeline
- Asignación de certificados

### Sprint 9: Módulo de Pagos
- Registro de pagos
- Upload de comprobantes
- Validación y conciliación
- Reportes

### Sprint 10: Módulo de Notificaciones
- Envío de emails
- Templates HTML
- Cron jobs
- UI de notificaciones

### Sprint 11: Dashboard, Reportes y Configuración
- Dashboard con estadísticas
- Gráficos (recharts)
- Reportes y exportación a Excel
- Configuración institucional

### Sprint 12: Seguridad y Logging
- Rate limiting
- Logging con winston
- Auditoría
- Error handling global

### Sprint 13: Testing Completo y Optimización
- Tests E2E (Playwright)
- Coverage > 80%
- Optimización de performance
- Code splitting

### Sprint 14: Deployment y Documentación
- Docker y Nginx
- SSL/HTTPS
- Documentación API (Swagger)
- Monitoreo y backups

---

## Stack Tecnológico

**Backend:**
- Node.js + Express + TypeScript
- Prisma ORM
- PostgreSQL
- JWT + bcrypt
- Puppeteer (PDFs)
- Nodemailer

**Frontend:**
- Vite + React 19 + TypeScript
- shadcn/ui + Tailwind CSS
- React Router v6
- TanStack Query + Zustand
- React Hook Form + Zod
- Recharts

**Testing:**
- Jest + Supertest (backend)
- Vitest + Testing Library (frontend)
- Playwright (E2E)

---

## Duración Estimada

- **Sprints 1-3:** 2 semanas (fundación)
- **Sprints 4-7:** 3 semanas (módulos principales)
- **Sprints 8-11:** 2.5 semanas (módulos complementarios)
- **Sprints 12-14:** 1.5 semanas (seguridad y deployment)

**Total:** ~9 semanas

---

## Progreso

- [ ] Sprint 1
- [ ] Sprint 2
- [ ] Sprint 3
- [ ] Sprint 4
- [ ] Sprint 5
- [ ] Sprint 6
- [ ] Sprint 7
- [ ] Sprint 8
- [ ] Sprint 9
- [ ] Sprint 10
- [ ] Sprint 11
- [ ] Sprint 12
- [ ] Sprint 13
- [ ] Sprint 14
