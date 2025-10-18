📁 proyecto-certificados/
│
├── 📁 sistema-certificados/
│   ├── 📁 frontend/              ← React/Next.js (solo UI)
│   └── 📁 backend/               ← Node.js/Express (solo API)
│
└── 📁 modulo-ocr/
    ├── 📁 frontend/              ← React/Next.js (solo UI)
    └── 📁 backend/               ← Node.js/Express (solo API)
```

---

## **📦 STACK ACTUALIZADO**

### **🔷 SISTEMA CERTIFICADOS**

#### **FRONTEND:**
```
FRAMEWORK:
├── Opción 1: Vite + React 19 + TypeScript ⭐ RECOMENDADO
├── Opción 2: Next.js 15 (solo cliente, sin API routes)

UI/STYLING:
├── shadcn/ui + Tailwind CSS
├── Radix UI (base de shadcn)
└── class-variance-authority

ROUTING:
├── React Router v6 (si Vite)
└── Next.js routing (si Next.js)

STATE MANAGEMENT:
├── TanStack Query (server state)
├── Zustand (client state)
└── React Context (temas, auth)

FORMS:
├── React Hook Form
└── Zod (validación)

PDF/QR:
├── @react-pdf/renderer (generar PDFs)
├── pdf-lib (manipular PDFs)
└── qrcode.react (QR)

HTTP CLIENT:
├── Axios
└── TanStack Query

EXTRAS:
├── date-fns (fechas)
├── recharts (gráficos)
└── lucide-react (iconos)
```

#### **BACKEND:**
```
FRAMEWORK:
└── Node.js + Express + TypeScript

ORM:
└── Prisma

DATABASE:
└── PostgreSQL

AUTH:
├── Passport.js
├── JWT (jsonwebtoken)
└── bcryptjs

VALIDATION:
└── Zod

FILE HANDLING:
├── multer (uploads)
└── sharp (imágenes)

EMAIL:
└── nodemailer

PDF SERVER:
├── puppeteer (PDFs complejos)
└── pdfkit (PDFs simples)

TASKS:
└── node-cron

EXTRAS:
├── helmet (security)
├── cors
├── express-rate-limit
└── winston (logs)
```

---

### **🔶 MÓDULO OCR**

#### **FRONTEND:**
```
FRAMEWORK:
├── Vite + React 19 + TypeScript ⭐

UI/STYLING:
├── shadcn/ui + Tailwind CSS

ROUTING:
└── React Router v6

STATE:
├── TanStack Query
└── Zustand (preview editable)

TABLA EDITABLE:
├── TanStack Table ⭐
└── react-contenteditable ⭐

IMAGE HANDLING:
├── react-image-compare ⭐
├── react-zoom-pan-pinch ⭐
└── react-diff-viewer ⭐

FORMS:
├── React Hook Form
└── Zod

FILE UPLOAD:
└── react-dropzone

HTTP CLIENT:
└── Axios

EXTRAS:
├── react-hot-toast
└── lucide-react
```

#### **BACKEND:**
```
FRAMEWORK:
└── Node.js + Express + TypeScript

ORM:
└── Prisma

FILE PROCESSING:
├── multer (uploads)
├── pdfjs-dist (PDF → imagen) ⭐
├── canvas (renderizar PDF) ⭐
└── sharp (optimizar) ⭐

IA/OCR:
└── @google/generative-ai (Gemini 2.5 Pro) ⭐

EXCEL:
├── exceljs ⭐
└── xlsx (alternativa)

STORAGE:
├── AWS SDK (S3)
├── Google Cloud Storage
└── UploadThing SDK

VALIDATION:
└── Zod

EXTRAS:
├── helmet
├── cors
├── express-rate-limit
└── winston
```

---

## **🗂️ ESTRUCTURA - SISTEMA CERTIFICADOS**

### **📁 frontend/**
```
frontend/
├── public/
│   ├── images/
│   └── fonts/
│
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   ├── estudiantes/
│   │   ├── matriculas/
│   │   ├── notas/
│   │   ├── certificados/
│   │   ├── solicitudes/
│   │   └── pagos/
│   │
│   ├── pages/                     # o routes/
│   │   ├── auth/
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── dashboard/
│   │   ├── estudiantes/
│   │   ├── matriculas/
│   │   ├── notas/
│   │   ├── certificados/
│   │   ├── solicitudes/
│   │   ├── pagos/
│   │   └── configuracion/
│   │
│   ├── services/                  # API calls
│   │   ├── api.ts
│   │   ├── auth.service.ts
│   │   ├── estudiantes.service.ts
│   │   ├── certificados.service.ts
│   │   ├── solicitudes.service.ts
│   │   └── pagos.service.ts
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useEstudiantes.ts
│   │   ├── useCertificados.ts
│   │   └── useToast.ts
│   │
│   ├── store/
│   │   ├── authStore.ts
│   │   ├── themeStore.ts
│   │   └── configStore.ts
│   │
│   ├── types/
│   │   ├── auth.types.ts
│   │   ├── estudiante.types.ts
│   │   ├── certificado.types.ts
│   │   └── api.types.ts
│   │
│   ├── utils/
│   │   ├── validators.ts
│   │   ├── formatters.ts
│   │   └── helpers.ts
│   │
│   ├── lib/
│   │   └── queryClient.ts
│   │
│   ├── styles/
│   │   └── globals.css
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── router.tsx
│
├── .env
├── .env.example
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

### **📁 backend/**
```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   ├── env.ts
│   │   └── constants.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── validation.middleware.ts
│   │   └── upload.middleware.ts
│   │
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── estudiantes.routes.ts
│   │   ├── matriculas.routes.ts
│   │   ├── notas.routes.ts
│   │   ├── certificados.routes.ts
│   │   ├── solicitudes.routes.ts
│   │   ├── pagos.routes.ts
│   │   └── index.ts
│   │
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── estudiantes.controller.ts
│   │   ├── certificados.controller.ts
│   │   ├── solicitudes.controller.ts
│   │   └── pagos.controller.ts
│   │
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── estudiantes.service.ts
│   │   ├── certificados.service.ts
│   │   ├── pdf.service.ts
│   │   ├── qr.service.ts
│   │   ├── email.service.ts
│   │   └── storage.service.ts
│   │
│   ├── repositories/
│   │   ├── estudiante.repository.ts
│   │   ├── matricula.repository.ts
│   │   ├── nota.repository.ts
│   │   ├── certificado.repository.ts
│   │   └── solicitud.repository.ts
│   │
│   ├── types/
│   │   ├── express.d.ts
│   │   └── models.types.ts
│   │
│   ├── utils/
│   │   ├── validators.ts
│   │   ├── logger.ts
│   │   └── helpers.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── uploads/                       # temporal
├── logs/
├── .env
├── .env.example
├── package.json
├── tsconfig.json
└── nodemon.json
```

---

## **🗂️ ESTRUCTURA - MÓDULO OCR**

### **📁 frontend/**
```
frontend/
├── public/
│
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn
│   │   ├── layout/
│   │   └── actas/
│   │       ├── FileUploader.tsx
│   │       ├── PDFPreview.tsx
│   │       ├── ProcessingStatus.tsx
│   │       ├── EditableDataTable.tsx    # ⭐
│   │       ├── StudentRow.tsx
│   │       ├── GradeCell.tsx
│   │       ├── ImageViewer.tsx
│   │       ├── SplitView.tsx
│   │       ├── ValidationPanel.tsx
│   │       ├── DataComparison.tsx
│   │       └── ExportDialog.tsx
│   │
│   ├── pages/
│   │   ├── ActasList.tsx
│   │   ├── ActaUpload.tsx
│   │   ├── ActaProcessing.tsx
│   │   ├── ActaPreview.tsx          # ⭐ Editar
│   │   ├── ActaConfirm.tsx
│   │   └── ActaExport.tsx
│   │
│   ├── services/
│   │   ├── api.ts
│   │   └── actas.service.ts
│   │
│   ├── hooks/
│   │   ├── useActas.ts
│   │   ├── useUpload.ts
│   │   └── useEditableTable.ts      # ⭐
│   │
│   ├── store/
│   │   ├── previewStore.ts          # ⭐ Estado tabla
│   │   └── uploadStore.ts
│   │
│   ├── types/
│   │   ├── acta.types.ts
│   │   ├── estudiante.types.ts
│   │   └── gemini.types.ts
│   │
│   ├── utils/
│   │   ├── validators.ts
│   │   └── formatters.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── router.tsx
│
├── .env
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

### **📁 backend/**
```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   ├── gemini.ts              # Config Gemini
│   │   └── storage.ts             # Config S3/GCS
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── upload.middleware.ts   # multer
│   │   └── validation.middleware.ts
│   │
│   ├── routes/
│   │   ├── upload.routes.ts
│   │   ├── actas.routes.ts
│   │   └── index.ts
│   │
│   ├── controllers/
│   │   ├── upload.controller.ts
│   │   ├── actas.controller.ts
│   │   └── export.controller.ts
│   │
│   ├── services/
│   │   ├── pdf-processor.service.ts    # ⭐ PDF → imagen
│   │   ├── image-optimizer.service.ts  # ⭐ Sharp
│   │   ├── gemini-ocr.service.ts       # ⭐ Gemini
│   │   ├── data-parser.service.ts      # Parse JSON
│   │   ├── excel-generator.service.ts  # ⭐ Excel
│   │   ├── storage.service.ts          # S3/GCS
│   │   └── validation.service.ts
│   │
│   ├── repositories/
│   │   ├── acta.repository.ts
│   │   ├── estudiante.repository.ts
│   │   └── nota.repository.ts
│   │
│   ├── types/
│   │   ├── acta.types.ts
│   │   ├── gemini.types.ts
│   │   └── excel.types.ts
│   │
│   ├── utils/
│   │   ├── logger.ts
│   │   └── helpers.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── prisma/
│   └── schema.prisma              # Solo tablas OCR
│
├── uploads/                       # temporal
├── temp/                          # PDFs procesados
├── exports/                       # Excel generados
├── logs/
├── .env
├── package.json
├── tsconfig.json
└── nodemon.json
```

---

## **🔗 COMUNICACIÓN**
```
┌──────────────────────────┐
│  FRONTEND Sistema        │
│  http://localhost:5173   │
│  (Vite)                  │
└──────────┬───────────────┘
           │
           │ Axios/Fetch
           ▼
┌──────────────────────────┐
│  BACKEND Sistema         │
│  http://localhost:4000   │
│  (Express)               │
└──────────┬───────────────┘
           │
           │
┌──────────▼───────────────┐
│  FRONTEND OCR            │
│  http://localhost:5174   │
│  (Vite)                  │
└──────────┬───────────────┘
           │
           │ Axios/Fetch
           ▼
┌──────────────────────────┐
│  BACKEND OCR             │
│  http://localhost:4001   │
│  (Express)               │
└──────────┬───────────────┘
           │
           ▼
┌──────────────────────────┐
│  PostgreSQL              │
│  localhost:5432          │
└──────────────────────────┘
```

---

## **⚙️ PUERTOS**
```
Sistema Certificados:
├── Frontend: 5173 (Vite)
└── Backend:  4000 (Express)

Módulo OCR:
├── Frontend: 5174 (Vite)
└── Backend:  4001 (Express)

Database:
└── PostgreSQL: 5432