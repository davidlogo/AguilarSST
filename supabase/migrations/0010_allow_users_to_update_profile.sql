-- ==============================================================================
-- 0010_allow_users_to_update_profile.sql
-- ==============================================================================
-- Permite a los usuarios actualizar su propia información en la tabla users
-- ==============================================================================

CREATE POLICY "Usuarios pueden actualizar su propio perfil" ON public.users
  FOR UPDATE USING (id = auth.uid());
