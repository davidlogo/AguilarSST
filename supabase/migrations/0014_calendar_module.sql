-- ==============================================================================
-- 0014_calendar_module.sql
-- ==============================================================================
-- Módulo de Calendario y Programación de Actividades (Dominio 7)
-- Soporta vistas Anual/Mensual/Semanal, asignación por Empleados y Etiquetas,
-- asistencia, estados ('scheduled', 'completed', 'cancelled', 'overdue') y notificaciones.
-- ==============================================================================

-- 1. CREACIÓN DE TABLAS
-- ==============================================================================

-- 1.1. Tabla principal de eventos de calendario
CREATE TABLE IF NOT EXISTS calendar_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    activity_id UUID REFERENCES activities(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_type VARCHAR(50) NOT NULL DEFAULT 'training',
    status VARCHAR(20) NOT NULL DEFAULT 'scheduled',
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    is_all_day BOOLEAN DEFAULT false,
    responsible_id UUID REFERENCES employees(id) ON DELETE SET NULL,
    location VARCHAR(255),
    recurrence VARCHAR(30) DEFAULT 'none',
    audience_type VARCHAR(30) DEFAULT 'all',
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.2. Tabla de asignación directa de empleados (M:N)
CREATE TABLE IF NOT EXISTS calendar_event_employees (
    event_id UUID NOT NULL REFERENCES calendar_events(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    PRIMARY KEY (event_id, employee_id)
);

-- 1.3. Tabla de asignación de etiquetas (M:N)
CREATE TABLE IF NOT EXISTS calendar_event_tags (
    event_id UUID NOT NULL REFERENCES calendar_events(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (event_id, tag_id)
);

-- 1.4. Tabla de asistencia y evidencias de ejecución
CREATE TABLE IF NOT EXISTS calendar_event_attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID NOT NULL REFERENCES calendar_events(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
    attended BOOLEAN DEFAULT false,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(event_id, employee_id)
);


-- 2. ASEGURAR COLUMNAS Y CONSTRAINTS EN CALENDAR_EVENTS
-- ==============================================================================
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS event_type VARCHAR(50) DEFAULT 'training';
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'scheduled';
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS responsible_id UUID;
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS location VARCHAR(255);
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS recurrence VARCHAR(30) DEFAULT 'none';
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS audience_type VARCHAR(30) DEFAULT 'all';
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS created_by UUID;
ALTER TABLE calendar_events ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

ALTER TABLE calendar_events DROP CONSTRAINT IF EXISTS calendar_events_responsible_id_fkey;
ALTER TABLE calendar_events DROP CONSTRAINT IF EXISTS fk_calendar_events_responsible;


-- 3. ÍNDICES Y TRIGGERS
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_calendar_events_company_id ON calendar_events(company_id);
CREATE INDEX IF NOT EXISTS idx_calendar_events_start_date ON calendar_events(start_date);
CREATE INDEX IF NOT EXISTS idx_calendar_events_status ON calendar_events(status);
CREATE INDEX IF NOT EXISTS idx_calendar_event_employees_employee_id ON calendar_event_employees(employee_id);
CREATE INDEX IF NOT EXISTS idx_calendar_event_tags_tag_id ON calendar_event_tags(tag_id);

DROP TRIGGER IF EXISTS update_calendar_events_updated_at ON calendar_events;
CREATE TRIGGER update_calendar_events_updated_at 
    BEFORE UPDATE ON calendar_events 
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();


-- 4. POLÍTICAS DE SEGURIDAD RLS (ROW LEVEL SECURITY)
-- ==============================================================================
ALTER TABLE calendar_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_event_employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_event_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE calendar_event_attendance ENABLE ROW LEVEL SECURITY;

-- Limpieza de políticas previas (ahora todas las tablas existen garantizadas)
DROP POLICY IF EXISTS "Acceso a eventos por empresa" ON calendar_events;
DROP POLICY IF EXISTS "Usuarios ven eventos de su empresa" ON calendar_events;
DROP POLICY IF EXISTS "Usuarios insertan eventos de su empresa" ON calendar_events;
DROP POLICY IF EXISTS "Usuarios actualizan eventos de su empresa" ON calendar_events;
DROP POLICY IF EXISTS "Usuarios eliminan eventos de su empresa" ON calendar_events;

DROP POLICY IF EXISTS "Acceso a empleados de eventos por empresa" ON calendar_event_employees;
DROP POLICY IF EXISTS "Usuarios ven empleados de eventos" ON calendar_event_employees;
DROP POLICY IF EXISTS "Usuarios insertan empleados de eventos" ON calendar_event_employees;
DROP POLICY IF EXISTS "Usuarios eliminan empleados de eventos" ON calendar_event_employees;

DROP POLICY IF EXISTS "Acceso a etiquetas de eventos por empresa" ON calendar_event_tags;
DROP POLICY IF EXISTS "Usuarios ven etiquetas de eventos" ON calendar_event_tags;
DROP POLICY IF EXISTS "Usuarios insertan etiquetas de eventos" ON calendar_event_tags;
DROP POLICY IF EXISTS "Usuarios eliminan etiquetas de eventos" ON calendar_event_tags;

DROP POLICY IF EXISTS "Acceso a asistencia de eventos por empresa" ON calendar_event_attendance;
DROP POLICY IF EXISTS "Usuarios ven asistencia de eventos" ON calendar_event_attendance;
DROP POLICY IF EXISTS "Usuarios insertan asistencia de eventos" ON calendar_event_attendance;
DROP POLICY IF EXISTS "Usuarios actualizan asistencia de eventos" ON calendar_event_attendance;
DROP POLICY IF EXISTS "Usuarios eliminan asistencia de eventos" ON calendar_event_attendance;

-- Definición de políticas RLS
CREATE POLICY "Usuarios ven eventos de su empresa" ON calendar_events
  FOR SELECT USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios insertan eventos de su empresa" ON calendar_events
  FOR INSERT WITH CHECK (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios actualizan eventos de su empresa" ON calendar_events
  FOR UPDATE USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()))
  WITH CHECK (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios eliminan eventos de su empresa" ON calendar_events
  FOR DELETE USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios ven empleados de eventos" ON calendar_event_employees
  FOR SELECT USING (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios insertan empleados de eventos" ON calendar_event_employees
  FOR INSERT WITH CHECK (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios eliminan empleados de eventos" ON calendar_event_employees
  FOR DELETE USING (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios ven etiquetas de eventos" ON calendar_event_tags
  FOR SELECT USING (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios insertan etiquetas de eventos" ON calendar_event_tags
  FOR INSERT WITH CHECK (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios eliminan etiquetas de eventos" ON calendar_event_tags
  FOR DELETE USING (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios ven asistencia de eventos" ON calendar_event_attendance
  FOR SELECT USING (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios insertan asistencia de eventos" ON calendar_event_attendance
  FOR INSERT WITH CHECK (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios actualizan asistencia de eventos" ON calendar_event_attendance
  FOR UPDATE USING (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));

CREATE POLICY "Usuarios eliminan asistencia de eventos" ON calendar_event_attendance
  FOR DELETE USING (event_id IN (SELECT id FROM calendar_events WHERE company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())));
