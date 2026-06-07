CREATE SCHEMA IF NOT EXISTS app_private;
GRANT USAGE ON SCHEMA app_private TO authenticated;
GRANT USAGE ON SCHEMA app_private TO service_role;

CREATE OR REPLACE FUNCTION app_private.is_admin(_uid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$ SELECT EXISTS (SELECT 1 FROM public.admins WHERE user_id = _uid) $$;

CREATE OR REPLACE FUNCTION app_private.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  ) OR (_role = 'admin' AND app_private.is_admin(_user_id));
$$;

GRANT EXECUTE ON FUNCTION app_private.is_admin(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION app_private.has_role(uuid, public.app_role) TO authenticated;
GRANT EXECUTE ON FUNCTION app_private.is_admin(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION app_private.has_role(uuid, public.app_role) TO service_role;
REVOKE ALL ON FUNCTION app_private.is_admin(uuid) FROM anon;
REVOKE ALL ON FUNCTION app_private.has_role(uuid, public.app_role) FROM anon;

ALTER POLICY "Admins can read admins" ON public.admins USING (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can delete bookings" ON public.bookings USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can read bookings" ON public.bookings USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can update bookings" ON public.bookings USING (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can read profiles" ON public.profiles USING (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can delete site content" ON public.site_content USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can insert site content" ON public.site_content WITH CHECK (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can update site content" ON public.site_content USING (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can delete studio bookings" ON public.studio_bookings USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can read studio bookings" ON public.studio_bookings USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can update studio bookings" ON public.studio_bookings USING (app_private.is_admin(auth.uid())) WITH CHECK (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can manage team access" ON public.team_access USING (app_private.is_admin(auth.uid())) WITH CHECK (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can read team login events" ON public.team_login_events USING (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can delete team" ON public.team_members USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can insert team" ON public.team_members WITH CHECK (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can update team" ON public.team_members USING (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can delete testimonials" ON public.testimonials USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can insert testimonials" ON public.testimonials WITH CHECK (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can update testimonials" ON public.testimonials USING (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can manage roles" ON public.user_roles USING (app_private.is_admin(auth.uid())) WITH CHECK (app_private.is_admin(auth.uid()));
ALTER POLICY "Users can read own roles" ON public.user_roles USING ((auth.uid() = user_id) OR app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can delete visitors" ON public.visitors USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can read visitors" ON public.visitors USING (app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can update visitors" ON public.visitors USING (app_private.is_admin(auth.uid())) WITH CHECK (app_private.is_admin(auth.uid()));

ALTER POLICY "Admins can delete site assets" ON storage.objects USING ((bucket_id = 'site-assets'::text) AND app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can list site assets" ON storage.objects USING ((bucket_id = 'site-assets'::text) AND app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can update site assets" ON storage.objects USING ((bucket_id = 'site-assets'::text) AND app_private.is_admin(auth.uid()));
ALTER POLICY "Admins can upload site assets" ON storage.objects WITH CHECK ((bucket_id = 'site-assets'::text) AND app_private.is_admin(auth.uid()));

REVOKE EXECUTE ON FUNCTION public.is_admin(uuid) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.is_admin(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_admin(uuid) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC;