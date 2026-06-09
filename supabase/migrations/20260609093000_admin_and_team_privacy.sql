INSERT INTO public.admins (user_id, email)
SELECT id, email
FROM auth.users
WHERE lower(email) = 'studiostrendora18@gmail.com'
ON CONFLICT (user_id) DO UPDATE SET email = EXCLUDED.email;

DROP POLICY IF EXISTS "Anyone can view team" ON public.team_members;
DROP POLICY IF EXISTS "Admins can read team" ON public.team_members;
CREATE POLICY "Admins can read team"
ON public.team_members
FOR SELECT
TO authenticated
USING (app_private.is_admin(auth.uid()));

REVOKE ALL ON public.team_members FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.team_members TO authenticated;

DROP VIEW IF EXISTS public.team_public_profiles;
CREATE VIEW public.team_public_profiles
WITH (security_barrier = true)
AS
SELECT id, slug, name, role, description, instagram, photo_url, sort_order
FROM public.team_members;

GRANT SELECT ON public.team_public_profiles TO anon, authenticated;

DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role);
DROP FUNCTION IF EXISTS public.is_admin(uuid);
