-- ==============================================================================
-- 0002_companies.sql
-- ==============================================================================
-- Dominio 1: Empresas
-- Define la estructura principal para la arquitectura Multi-Tenant.
-- ==============================================================================

-- 1. TABLAS DEL DOMINIO
-- ==============================================================================

-- 1.1. Empresas (Companies)
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nit VARCHAR(20) NOT NULL UNIQUE,
    business_name VARCHAR(255) NOT NULL,
    trade_name VARCHAR(255),
    economic_activity_code VARCHAR(10), -- Código CIIU
    risk_level INT CHECK (risk_level >= 1 AND risk_level <= 5),
    total_employees INT DEFAULT 0,
    status entity_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID, -- Se relacionará con users más adelante
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID
);

-- 1.2. Configuraciones de la Empresa (Settings)
CREATE TABLE company_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    timezone VARCHAR(50) DEFAULT 'America/Bogota',
    date_format VARCHAR(20) DEFAULT 'DD/MM/YYYY',
    currency VARCHAR(3) DEFAULT 'COP',
    sgsst_manager_name VARCHAR(150),
    sgsst_manager_license VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id) -- Relación 1 a 1
);

-- 1.3. Sedes / Centros de Trabajo (Locations)
CREATE TABLE company_locations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    address VARCHAR(255),
    city_id UUID REFERENCES cities(id),
    is_main_office BOOLEAN DEFAULT false,
    risk_level INT CHECK (risk_level >= 1 AND risk_level <= 5),
    status entity_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID,
    updated_by UUID,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID
);

-- 1.4. Identidad Visual (Branding)
CREATE TABLE company_branding (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    logo_url TEXT,
    primary_color VARCHAR(7) DEFAULT '#000000',
    secondary_color VARCHAR(7) DEFAULT '#ffffff',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id) -- Relación 1 a 1
);


-- 2. ÍNDICES
-- ==============================================================================
CREATE INDEX idx_companies_nit ON companies(nit);
CREATE INDEX idx_company_locations_company_id ON company_locations(company_id);
CREATE INDEX idx_company_locations_city_id ON company_locations(city_id);

-- 3. TRIGGERS DE ACTUALIZACIÓN
-- ==============================================================================
CREATE TRIGGER update_companies_updated_at BEFORE UPDATE ON companies FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_company_settings_updated_at BEFORE UPDATE ON company_settings FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_company_locations_updated_at BEFORE UPDATE ON company_locations FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_company_branding_updated_at BEFORE UPDATE ON company_branding FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 4. SEGURIDAD RLS (Preparación)
-- ==============================================================================
-- Las políticas finales de RLS dependerán de la tabla `users` que se creará en 0003.
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_branding ENABLE ROW LEVEL SECURITY;
