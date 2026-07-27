-- ==============================================================================
-- 0008_fix_company_policies.sql
-- ==============================================================================
-- Agrega las políticas RLS faltantes para permitir a los usuarios actualizar
-- los datos de su empresa y gestionar la identidad visual (branding).
-- ==============================================================================

-- 1. Políticas para companies (Permitir UPDATE)
CREATE POLICY "Usuarios actualizan su propia empresa" ON public.companies
  FOR UPDATE USING (
    id = (SELECT company_id FROM public.users WHERE id = auth.uid())
  );

-- 2. Políticas para company_branding (Permitir SELECT, INSERT, UPDATE)
CREATE POLICY "Usuarios ven branding de su empresa" ON public.company_branding
  FOR SELECT USING (
    company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())
  );

CREATE POLICY "Usuarios insertan branding de su empresa" ON public.company_branding
  FOR INSERT WITH CHECK (
    company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())
  );

CREATE POLICY "Usuarios actualizan branding de su empresa" ON public.company_branding
  FOR UPDATE USING (
    company_id = (SELECT company_id FROM public.users WHERE id = auth.uid())
  );
