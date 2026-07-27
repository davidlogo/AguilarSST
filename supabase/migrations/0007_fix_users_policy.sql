-- ==============================================================================
-- 0007_fix_users_policy.sql
-- ==============================================================================
-- Arregla el error de recursión infinita en la política RLS de la tabla users.
-- ==============================================================================

DROP POLICY IF EXISTS "Usuarios ven su propia empresa" ON public.users;

-- Reemplazamos por una política que permite a cada usuario leer su propio registro
CREATE POLICY "Usuarios leen su propio perfil" ON public.users
  FOR SELECT USING (id = auth.uid());
