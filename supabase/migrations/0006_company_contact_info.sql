-- ==============================================================================
-- 0006_company_contact_info.sql
-- ==============================================================================
-- Agrega campos de contacto a la tabla de empresas.
-- ==============================================================================

ALTER TABLE companies
ADD COLUMN phone VARCHAR(50),
ADD COLUMN email VARCHAR(255),
ADD COLUMN address VARCHAR(255),
ADD COLUMN website VARCHAR(255);
