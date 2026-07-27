-- ==============================================================================
-- 0013_job_positions_module.sql
-- ==============================================================================

-- 1. ADD URL COLUMNS TO JOB POSITIONS
-- ==============================================================================
ALTER TABLE public.job_positions 
ADD COLUMN functions_manual_url TEXT,
ADD COLUMN induction_material_url TEXT;

-- 2. RLS POLICIES FOR JOB POSITIONS
-- ==============================================================================
CREATE POLICY "Usuarios ven cargos de su empresa" ON public.job_positions
  FOR SELECT USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios insertan cargos de su empresa" ON public.job_positions
  FOR INSERT WITH CHECK (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios actualizan cargos de su empresa" ON public.job_positions
  FOR UPDATE USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

CREATE POLICY "Usuarios eliminan cargos de su empresa" ON public.job_positions
  FOR DELETE USING (company_id = (SELECT company_id FROM public.users WHERE id = auth.uid()));

-- 3. CREATE STORAGE BUCKET FOR DOCUMENTS
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('company-documents', 'company-documents', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Access" ON storage.objects 
  FOR SELECT USING (bucket_id = 'company-documents');

CREATE POLICY "Auth Insert" ON storage.objects 
  FOR INSERT WITH CHECK (
    bucket_id = 'company-documents' 
    AND auth.role() = 'authenticated'
  );

CREATE POLICY "Auth Update" ON storage.objects 
  FOR UPDATE USING (
    bucket_id = 'company-documents' 
    AND auth.role() = 'authenticated'
  );

CREATE POLICY "Auth Delete" ON storage.objects 
  FOR DELETE USING (
    bucket_id = 'company-documents' 
    AND auth.role() = 'authenticated'
  );
