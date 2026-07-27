-- ==============================================================================
-- 0001_catalogs_and_enums.sql
-- ==============================================================================
-- Este archivo contiene las funciones globales, tipos ENUM y catálogos estáticos 
-- que no dependen de una empresa en particular (ej: EPS, ARL, Países).
-- ==============================================================================

-- 1. FUNCIONES GLOBALES
-- ==============================================================================
-- Función para actualizar la columna updated_at automáticamente
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. TIPOS DE DATOS (ENUMS)
-- ==============================================================================
-- ENUM: Estados generales
CREATE TYPE entity_status AS ENUM ('active', 'inactive', 'archived', 'deleted');

-- ENUM: Tipos de Documento de Identidad
CREATE TYPE identity_document_type AS ENUM (
  'CC', -- Cédula de Ciudadanía
  'CE', -- Cédula de Extranjería
  'TI', -- Tarjeta de Identidad
  'PA', -- Pasaporte
  'PEP' -- Permiso Especial de Permanencia
);

-- ENUM: Tipos de Documentos del Sistema (Gestión Documental)
CREATE TYPE system_document_type AS ENUM (
  'policy',     -- Política
  'manual',     -- Manual
  'procedure',  -- Procedimiento
  'format',     -- Formato
  'guide',      -- Guía
  'record',     -- Registro
  'program',    -- Programa
  'plan'        -- Plan
);

-- ENUM: Estados de Documentos
CREATE TYPE document_status AS ENUM ('draft', 'in_review', 'approved', 'obsolete');

-- ENUM: Tipos de Actividad
CREATE TYPE activity_type AS ENUM ('training', 'inspection', 'meeting', 'drill', 'audit', 'health_campaign');

-- ENUM: Estados de Actividad
CREATE TYPE activity_status AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled', 'rescheduled');

-- ENUM: Tipos de Hallazgo
CREATE TYPE finding_type AS ENUM ('non_conformity', 'opportunity_for_improvement', 'observation');

-- ENUM: Estados de Hallazgo
CREATE TYPE finding_status AS ENUM ('open', 'in_progress', 'closed', 'cancelled');


-- 3. TABLAS CATÁLOGO GLOBALES
-- ==============================================================================
-- Estas tablas son públicas y compartidas por todas las empresas (Multi-tenant global)

-- 3.1. Países
CREATE TABLE countries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(2) NOT NULL UNIQUE, -- ej: CO
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3.2. Departamentos (Regiones)
CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    country_id UUID NOT NULL REFERENCES countries(id) ON DELETE CASCADE,
    code VARCHAR(10) NOT NULL UNIQUE, -- Código DANE
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3.3. Ciudades (Municipios)
CREATE TABLE cities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    department_id UUID NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
    code VARCHAR(10) NOT NULL UNIQUE, -- Código DANE
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3.4. EPS (Entidades Promotoras de Salud)
CREATE TABLE eps_entities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(20) UNIQUE,
    name VARCHAR(150) NOT NULL,
    status entity_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3.5. ARL (Administradoras de Riesgos Laborales)
CREATE TABLE arl_entities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(20) UNIQUE,
    name VARCHAR(150) NOT NULL,
    status entity_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3.6. Fondos de Pensión (AFP)
CREATE TABLE afp_entities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(20) UNIQUE,
    name VARCHAR(150) NOT NULL,
    status entity_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


-- 4. TRIGGERS DE ACTUALIZACIÓN
-- ==============================================================================
CREATE TRIGGER update_countries_updated_at BEFORE UPDATE ON countries FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_departments_updated_at BEFORE UPDATE ON departments FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_cities_updated_at BEFORE UPDATE ON cities FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_eps_entities_updated_at BEFORE UPDATE ON eps_entities FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_arl_entities_updated_at BEFORE UPDATE ON arl_entities FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_afp_entities_updated_at BEFORE UPDATE ON afp_entities FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 5. SEGURIDAD RLS (Lectura Global)
-- ==============================================================================
ALTER TABLE countries ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE eps_entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE arl_entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE afp_entities ENABLE ROW LEVEL SECURITY;

-- Cualquiera (incluso anon) o al menos usuarios autenticados pueden leer los catálogos.
CREATE POLICY "Permitir lectura global a todos los usuarios" ON countries FOR SELECT USING (true);
CREATE POLICY "Permitir lectura global a todos los usuarios" ON departments FOR SELECT USING (true);
CREATE POLICY "Permitir lectura global a todos los usuarios" ON cities FOR SELECT USING (true);
CREATE POLICY "Permitir lectura global a todos los usuarios" ON eps_entities FOR SELECT USING (true);
CREATE POLICY "Permitir lectura global a todos los usuarios" ON arl_entities FOR SELECT USING (true);
CREATE POLICY "Permitir lectura global a todos los usuarios" ON afp_entities FOR SELECT USING (true);
