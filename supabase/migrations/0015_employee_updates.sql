-- 1. Create CCF table (Caja de Compensación Familiar)
CREATE TABLE IF NOT EXISTS ccf_entities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(20) UNIQUE,
    name VARCHAR(150) NOT NULL,
    status entity_status DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trigger for CCF
DROP TRIGGER IF EXISTS update_ccf_entities_updated_at ON ccf_entities;
CREATE TRIGGER update_ccf_entities_updated_at BEFORE UPDATE ON ccf_entities FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- RLS for CCF
ALTER TABLE ccf_entities ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Usuarios autenticados pueden ver CCF" ON ccf_entities;
CREATE POLICY "Usuarios autenticados pueden ver CCF" ON ccf_entities
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- Preload some CCFs
INSERT INTO ccf_entities (code, name) VALUES 
('CCF01', 'Compensar'),
('CCF02', 'Comfama'),
('CCF03', 'Cafam'),
('CCF04', 'Comfenalco')
ON CONFLICT (code) DO NOTHING;

-- 2. Modify employees table
ALTER TABLE employees ADD COLUMN IF NOT EXISTS address VARCHAR(255);

-- Change status column type to allow custom status
ALTER TABLE employees ALTER COLUMN status DROP DEFAULT;
ALTER TABLE employees ALTER COLUMN status TYPE VARCHAR(30) USING status::text;
ALTER TABLE employees ALTER COLUMN status SET DEFAULT 'Activo';

-- 3. Modify employee_social_security
ALTER TABLE employee_social_security ADD COLUMN IF NOT EXISTS ccf_id UUID REFERENCES ccf_entities(id);
ALTER TABLE employee_social_security ADD COLUMN IF NOT EXISTS ccf_affiliation_date DATE;
