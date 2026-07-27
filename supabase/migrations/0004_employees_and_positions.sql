-- ==============================================================================
-- 0004_employees_and_positions.sql
-- ==============================================================================
-- Dominios 3 y 4: Empleados y Cargos
-- ==============================================================================

-- 1. CARGOS Y FUNCIONES (Dominio 4)
-- ==============================================================================

-- 1.1. Cargos (Job Positions)
CREATE TABLE job_positions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    risk_level INT CHECK (risk_level >= 1 AND risk_level <= 5),
    reports_to UUID REFERENCES job_positions(id), -- Jerarquía opcional
    status entity_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID
);

-- 1.2. Funciones del Cargo
CREATE TABLE job_functions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_position_id UUID NOT NULL REFERENCES job_positions(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.3. Responsabilidades SST del Cargo
CREATE TABLE job_responsibilities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_position_id UUID NOT NULL REFERENCES job_positions(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


-- 2. EMPLEADOS (Dominio 3)
-- ==============================================================================

-- 2.1. Empleados (Employees)
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id), -- Opcional: no todo empleado tiene acceso al sistema
    job_position_id UUID REFERENCES job_positions(id),
    location_id UUID REFERENCES company_locations(id),
    
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    document_type identity_document_type NOT NULL,
    document_number VARCHAR(50) NOT NULL,
    birth_date DATE,
    gender VARCHAR(20),
    blood_type VARCHAR(5),
    
    email VARCHAR(255),
    phone VARCHAR(50),
    emergency_contact_name VARCHAR(150),
    emergency_contact_phone VARCHAR(50),
    
    hire_date DATE NOT NULL,
    termination_date DATE,
    salary_type VARCHAR(50), -- Fijo, Variable, Integral
    contract_type VARCHAR(50), -- Indefinido, Fijo, Obra o Labor, Prestación de Servicios
    
    status entity_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID,
    
    UNIQUE(company_id, document_type, document_number)
);

-- 2.2. Seguridad Social del Empleado (Social Security)
CREATE TABLE employee_social_security (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    eps_id UUID REFERENCES eps_entities(id),
    arl_id UUID REFERENCES arl_entities(id),
    afp_id UUID REFERENCES afp_entities(id),
    eps_affiliation_date DATE,
    arl_affiliation_date DATE,
    afp_affiliation_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id) -- Relación 1 a 1
);

-- 2.3. Historial de Cargos del Empleado
CREATE TABLE employee_positions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    job_position_id UUID NOT NULL REFERENCES job_positions(id),
    start_date DATE NOT NULL,
    end_date DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. ÍNDICES
-- ==============================================================================
CREATE INDEX idx_job_positions_company_id ON job_positions(company_id);
CREATE INDEX idx_employees_company_id ON employees(company_id);
CREATE INDEX idx_employees_document ON employees(document_type, document_number);
CREATE INDEX idx_employees_job_position ON employees(job_position_id);

-- 4. TRIGGERS DE ACTUALIZACIÓN
-- ==============================================================================
CREATE TRIGGER update_job_positions_updated_at BEFORE UPDATE ON job_positions FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON employees FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_employee_social_security_updated_at BEFORE UPDATE ON employee_social_security FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 5. SEGURIDAD RLS
-- ==============================================================================
ALTER TABLE job_positions ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_functions ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_responsibilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_social_security ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_positions ENABLE ROW LEVEL SECURITY;
