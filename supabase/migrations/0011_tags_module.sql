-- ==============================================================================
-- 0011_tags_module.sql
-- ==============================================================================
-- Dominio: Configuracion / Empleados (Etiquetas)
-- Define la gestión de etiquetas reutilizables que se pueden asignar a empleados.
-- ==============================================================================

-- 1. TABLA PRINCIPAL: tags
-- ==============================================================================
CREATE TABLE tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(50) NOT NULL,
    color VARCHAR(20) DEFAULT '#3b82f6', -- Color por defecto (Azul)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(company_id, name) -- Evitar etiquetas duplicadas por empresa
);

-- 2. ÍNDICES
-- ==============================================================================
CREATE INDEX idx_tags_company_id ON tags(company_id);

-- 3. TRIGGERS
-- ==============================================================================
CREATE TRIGGER update_tags_updated_at 
BEFORE UPDATE ON tags 
FOR EACH ROW 
EXECUTE FUNCTION set_updated_at();

-- 4. POLÍTICAS DE SEGURIDAD RLS
-- ==============================================================================
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;

-- Lectura: los usuarios ven las etiquetas de su empresa
CREATE POLICY "Usuarios pueden ver etiquetas de su empresa" 
ON tags FOR SELECT 
USING (company_id = (SELECT company_id FROM users WHERE id = auth.uid()));

-- Inserción: los usuarios pueden crear etiquetas para su empresa
CREATE POLICY "Usuarios pueden crear etiquetas para su empresa" 
ON tags FOR INSERT 
WITH CHECK (company_id = (SELECT company_id FROM users WHERE id = auth.uid()));

-- Actualización: los usuarios pueden actualizar etiquetas de su empresa
CREATE POLICY "Usuarios pueden actualizar etiquetas de su empresa" 
ON tags FOR UPDATE 
USING (company_id = (SELECT company_id FROM users WHERE id = auth.uid()));

-- Eliminación: los usuarios pueden eliminar etiquetas de su empresa
CREATE POLICY "Usuarios pueden eliminar etiquetas de su empresa" 
ON tags FOR DELETE 
USING (company_id = (SELECT company_id FROM users WHERE id = auth.uid()));
