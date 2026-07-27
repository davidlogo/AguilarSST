-- ==============================================================================
-- 0012_employees_module.sql
-- ==============================================================================

-- 1. CREACIÓN DE TABLA INTERMEDIA: employee_tags
-- ==============================================================================
CREATE TABLE employee_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(employee_id, tag_id)
);

CREATE INDEX idx_employee_tags_employee_id ON employee_tags(employee_id);
CREATE INDEX idx_employee_tags_tag_id ON employee_tags(tag_id);

ALTER TABLE employee_tags ENABLE ROW LEVEL SECURITY;

-- 2. POLÍTICAS DE SEGURIDAD RLS (EMPLEADOS Y RELACIONADAS)
-- ==============================================================================

-- 2.1. employees
CREATE POLICY "Usuarios ven empleados de su empresa" ON public.employees
  FOR SELECT USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios insertan empleados de su empresa" ON public.employees
  FOR INSERT WITH CHECK (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios actualizan empleados de su empresa" ON public.employees
  FOR UPDATE USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios eliminan empleados de su empresa" ON public.employees
  FOR DELETE USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

-- 2.2. employee_social_security
CREATE POLICY "Usuarios ven seguridad social de empleados de su empresa" ON public.employee_social_security
  FOR SELECT USING (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios insertan seguridad social de empleados de su empresa" ON public.employee_social_security
  FOR INSERT WITH CHECK (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios actualizan seguridad social de empleados de su empresa" ON public.employee_social_security
  FOR UPDATE USING (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios eliminan seguridad social de empleados de su empresa" ON public.employee_social_security
  FOR DELETE USING (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

-- 2.3. employee_positions
CREATE POLICY "Usuarios ven cargos de empleados de su empresa" ON public.employee_positions
  FOR SELECT USING (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios insertan cargos de empleados de su empresa" ON public.employee_positions
  FOR INSERT WITH CHECK (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios actualizan cargos de empleados de su empresa" ON public.employee_positions
  FOR UPDATE USING (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios eliminan cargos de empleados de su empresa" ON public.employee_positions
  FOR DELETE USING (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

-- 2.4. employee_tags
CREATE POLICY "Usuarios ven etiquetas de empleados de su empresa" ON public.employee_tags
  FOR SELECT USING (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios insertan etiquetas de empleados de su empresa" ON public.employee_tags
  FOR INSERT WITH CHECK (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios eliminan etiquetas de empleados de su empresa" ON public.employee_tags
  FOR DELETE USING (employee_id IN (SELECT id FROM public.employees WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

-- 3. DATOS SEMILLA (CATÁLOGOS COLOMBIA)
-- ==============================================================================

INSERT INTO public.eps_entities (code, name) VALUES
('EPS001', 'SURA EPS'),
('EPS002', 'Sanitas EPS'),
('EPS003', 'Salud Total EPS'),
('EPS004', 'Nueva EPS'),
('EPS005', 'Compensar EPS'),
('EPS006', 'Aliansalud EPS'),
('EPS007', 'Famisanar EPS'),
('EPS008', 'Coomeva EPS'),
('EPS009', 'Mutual Ser EPS')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.arl_entities (code, name) VALUES
('ARL001', 'SURA ARL'),
('ARL002', 'Positiva ARL'),
('ARL003', 'Colmena ARL'),
('ARL004', 'Bolívar ARL'),
('ARL005', 'Equidad ARL'),
('ARL006', 'Alfa ARL')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.afp_entities (code, name) VALUES
('AFP001', 'Porvenir'),
('AFP002', 'Protección'),
('AFP003', 'Colfondos'),
('AFP004', 'Skandia'),
('AFP005', 'Colpensiones')
ON CONFLICT (code) DO NOTHING;
