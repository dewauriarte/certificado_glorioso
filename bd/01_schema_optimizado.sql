-- ============================================
-- SISTEMA DE CERTIFICADOS - BASE DE DATOS OPTIMIZADA
-- Parte 1: Tablas Principales con Correcciones
-- ============================================

-- Extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================
-- CONFIGURACIÓN INSTITUCIONAL
-- ============================================

CREATE TABLE ConfiguracionInstitucion (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigoModular VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(255) NOT NULL,
    ugel VARCHAR(100) NOT NULL,
    distrito VARCHAR(100) NOT NULL,
    provincia VARCHAR(100),
    departamento VARCHAR(100),
    direccion TEXT,
    telefono VARCHAR(20),
    email VARCHAR(100),
    logo_url TEXT,
    nombreDirector VARCHAR(255),
    cargoDirector VARCHAR(100) DEFAULT 'Director',
    firma_url TEXT,
    textoLegal TEXT,
    activo BOOLEAN DEFAULT true,
    fechaActualizacion TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- ESTUDIANTES
-- ============================================

CREATE TABLE Estudiante (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dni VARCHAR(8) NOT NULL UNIQUE,
    apellidoPaterno VARCHAR(100) NOT NULL,
    apellidoMaterno VARCHAR(100) NOT NULL,
    nombres VARCHAR(150) NOT NULL,
    nombreCompleto VARCHAR(400) GENERATED ALWAYS AS (nombres || ' ' || apellidoPaterno || ' ' || apellidoMaterno) STORED,
    fechaNacimiento DATE NOT NULL,
    lugarNacimiento VARCHAR(150),
    sexo CHAR(1) DEFAULT 'M' CHECK (sexo IN ('M', 'H')),  -- ✅ CORREGIDO
    email VARCHAR(100),
    telefono VARCHAR(20),
    direccion TEXT,
    observaciones TEXT,
    estado VARCHAR(20) DEFAULT 'ACTIVO',
    fechaRegistro TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    fechaActualizacion TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- AÑOS ACADÉMICOS
-- ============================================

CREATE TABLE AnioLectivo (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    anio INT NOT NULL UNIQUE,
    fechaInicio DATE NOT NULL,
    fechaFin DATE NOT NULL,
    activo BOOLEAN DEFAULT false,
    observaciones TEXT,
    CHECK (fechaFin > fechaInicio)
);

CREATE TABLE Grado (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    numero INT NOT NULL UNIQUE CHECK (numero BETWEEN 1 AND 5),
    nombre VARCHAR(50) NOT NULL,
    orden INT NOT NULL
);

CREATE TABLE Seccion (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(10) NOT NULL,
    grado_id UUID NOT NULL,
    anioLectivo_id UUID NOT NULL,
    capacidad INT DEFAULT 30,
    activo BOOLEAN DEFAULT true,
    UNIQUE(nombre, grado_id, anioLectivo_id)
);

CREATE TABLE Matricula (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo VARCHAR(50) UNIQUE,
    estudiante_id UUID NOT NULL,
    anioLectivo_id UUID NOT NULL,
    grado_id UUID NOT NULL,
    seccion_id UUID,
    situacionFinal VARCHAR(50),
    fechaMatricula DATE,
    fechaRetiro DATE,
    esTraslado BOOLEAN DEFAULT false,
    anioTraslado INT,
    observacionTraslado TEXT,
    esRetiro BOOLEAN DEFAULT false,
    motivoRetiro TEXT,
    aprobadoAutomaticamenteSIAGIE BOOLEAN DEFAULT false,
    tienePruebaUbicacion BOOLEAN DEFAULT false,
    detallePruebaUbicacion TEXT,
    tieneConvalidacion BOOLEAN DEFAULT false,
    detalleConvalidacion TEXT,
    ordenMerito INT,
    promedioGeneral DECIMAL(4,2),
    estado VARCHAR(20) DEFAULT 'ACTIVO',
    fechaRegistro TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(estudiante_id, anioLectivo_id, grado_id),
    CHECK (fechaRetiro IS NULL OR fechaRetiro >= fechaMatricula),
    CHECK (promedioGeneral IS NULL OR (promedioGeneral >= 0 AND promedioGeneral <= 20))
);

-- ============================================
-- CURRÍCULO
-- ============================================

CREATE TABLE AreaCurricular (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    orden INT NOT NULL,
    esCompetenciaTransversal BOOLEAN DEFAULT false,
    activo BOOLEAN DEFAULT true
);

CREATE TABLE CurriculoGrado (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    area_id UUID NOT NULL,
    grado_id UUID NOT NULL,
    anioLectivo_id UUID NOT NULL,
    orden INT NOT NULL,
    activo BOOLEAN DEFAULT true,
    UNIQUE(area_id, grado_id, anioLectivo_id)
);

CREATE TABLE Periodo (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(50) NOT NULL,
    anioLectivo_id UUID NOT NULL,
    orden INT NOT NULL,
    fechaInicio DATE,
    fechaFin DATE,
    tipo VARCHAR(20),
    UNIQUE(nombre, anioLectivo_id),
    CHECK (fechaFin IS NULL OR fechaInicio IS NULL OR fechaFin >= fechaInicio)
);

CREATE TABLE Nota (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    matricula_id UUID NOT NULL,
    area_id UUID NOT NULL,
    periodo_id UUID,
    valor INT CHECK (valor >= 0 AND valor <= 20),
    valorLiteral VARCHAR(50),
    esExonerado BOOLEAN DEFAULT false,
    esSubsanado BOOLEAN DEFAULT false,
    esConvalidado BOOLEAN DEFAULT false,
    esPromedioAnual BOOLEAN DEFAULT false,
    observaciones TEXT,
    usuarioRegistro_id UUID,
    fechaRegistro TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    fechaValidacion TIMESTAMPTZ,
    usuarioValidacion_id UUID,
    UNIQUE(matricula_id, area_id, periodo_id)
);

CREATE TABLE Subsanacion (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    matricula_id UUID NOT NULL,
    area_id UUID NOT NULL,
    notaOriginal INT,
    notaSubsanada INT CHECK (notaSubsanada >= 0 AND notaSubsanada <= 20),
    fecha DATE NOT NULL,
    resolucion VARCHAR(100),
    observaciones TEXT,
    usuarioRegistro_id UUID,
    fechaRegistro TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ActaFisica (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    numero VARCHAR(50) NOT NULL,
    tipo VARCHAR(30) NOT NULL,
    anioLectivo_id UUID NOT NULL,
    grado_id UUID NOT NULL,
    seccion_id UUID,
    periodo_id UUID,
    fechaEmision DATE,
    libro VARCHAR(50),
    folio VARCHAR(50),
    nombreArchivo VARCHAR(255),
    urlArchivo TEXT,
    hashArchivo VARCHAR(64),
    procesadoConIA BOOLEAN DEFAULT false,
    fechaProcesamiento TIMESTAMPTZ,
    datosExtraidosJSON JSONB,
    urlExcelExportado TEXT,
    fechaExportacionExcel TIMESTAMPTZ,
    observaciones TEXT,
    usuarioSubida_id UUID,
    fechaSubida TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(numero, anioLectivo_id)
);
