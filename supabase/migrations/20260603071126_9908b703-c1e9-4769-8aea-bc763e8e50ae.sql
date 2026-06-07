DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'team', 'visitor');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS public.profiles (
  user_id uuid PRIMARY KEY,
  display_name text,
  phone text,
  avatar_url text,
  preferences jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins can read profiles" ON public.profiles;
CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can read profiles" ON public.profiles FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can read own roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;
CREATE POLICY "Users can read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.is_admin(auth.uid()));
CREATE POLICY "Admins can manage roles" ON public.user_roles FOR ALL TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  ) OR (_role = 'admin' AND public.is_admin(_user_id));
$$;

CREATE TABLE IF NOT EXISTS public.team_access (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  full_name text NOT NULL,
  phone text,
  designation text NOT NULL DEFAULT 'Team Member',
  instagram text,
  photo_url text,
  active boolean NOT NULL DEFAULT true,
  admin_allowed boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.team_access TO authenticated;
GRANT ALL ON public.team_access TO service_role;
ALTER TABLE public.team_access ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Team can verify own access" ON public.team_access;
DROP POLICY IF EXISTS "Admins can manage team access" ON public.team_access;
CREATE POLICY "Team can verify own access" ON public.team_access FOR SELECT TO authenticated USING (active = true AND lower(email) = lower((auth.jwt() ->> 'email')));
CREATE POLICY "Admins can manage team access" ON public.team_access FOR ALL TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));

CREATE TABLE IF NOT EXISTS public.visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_key text NOT NULL UNIQUE,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  source text NOT NULL DEFAULT 'visitor-gate',
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.visitors TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.visitors TO authenticated;
GRANT ALL ON public.visitors TO service_role;
ALTER TABLE public.visitors ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can add visitor lead" ON public.visitors;
DROP POLICY IF EXISTS "Admins can read visitors" ON public.visitors;
DROP POLICY IF EXISTS "Admins can update visitors" ON public.visitors;
DROP POLICY IF EXISTS "Admins can delete visitors" ON public.visitors;
CREATE POLICY "Anyone can add visitor lead" ON public.visitors FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(visitor_key) BETWEEN 8 AND 120
  AND char_length(name) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 320
  AND email LIKE '%_@_%.__%'
  AND (phone IS NULL OR char_length(phone) <= 40)
  AND char_length(source) <= 80
);
CREATE POLICY "Admins can read visitors" ON public.visitors FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE POLICY "Admins can update visitors" ON public.visitors FOR UPDATE TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE POLICY "Admins can delete visitors" ON public.visitors FOR DELETE TO authenticated USING (public.is_admin(auth.uid()));

CREATE TABLE IF NOT EXISTS public.team_login_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  email text,
  access_type text NOT NULL,
  success boolean NOT NULL DEFAULT false,
  failure_reason text,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.team_login_events TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.team_login_events TO authenticated;
GRANT ALL ON public.team_login_events TO service_role;
ALTER TABLE public.team_login_events ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can record team login attempt" ON public.team_login_events;
DROP POLICY IF EXISTS "Admins can read team login events" ON public.team_login_events;
CREATE POLICY "Anyone can record team login attempt" ON public.team_login_events FOR INSERT TO anon, authenticated WITH CHECK (
  access_type IN ('admin', 'team')
  AND (email IS NULL OR char_length(email) <= 320)
  AND (failure_reason IS NULL OR char_length(failure_reason) <= 500)
  AND (user_agent IS NULL OR char_length(user_agent) <= 1000)
);
CREATE POLICY "Admins can read team login events" ON public.team_login_events FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));

CREATE TABLE IF NOT EXISTS public.studio_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  shoot_type text NOT NULL,
  gear_option text NOT NULL,
  editing_option text NOT NULL,
  package_name text,
  estimated_total integer,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.studio_bookings TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.studio_bookings TO authenticated;
GRANT ALL ON public.studio_bookings TO service_role;
ALTER TABLE public.studio_bookings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can submit studio booking" ON public.studio_bookings;
DROP POLICY IF EXISTS "Admins can read studio bookings" ON public.studio_bookings;
DROP POLICY IF EXISTS "Admins can update studio bookings" ON public.studio_bookings;
DROP POLICY IF EXISTS "Admins can delete studio bookings" ON public.studio_bookings;
CREATE POLICY "Anyone can submit studio booking" ON public.studio_bookings FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(name) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 320
  AND email LIKE '%_@_%.__%'
  AND (phone IS NULL OR char_length(phone) <= 40)
  AND shoot_type IN ('reel', 'audio', 'green-screen', 'combo')
  AND gear_option IN ('client-gear', 'trendora-gear')
  AND editing_option IN ('shoot-only', 'basic-edit', 'premium-edit')
  AND (package_name IS NULL OR char_length(package_name) <= 120)
  AND (estimated_total IS NULL OR estimated_total >= 0)
  AND (message IS NULL OR char_length(message) <= 5000)
);
CREATE POLICY "Admins can read studio bookings" ON public.studio_bookings FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE POLICY "Admins can update studio bookings" ON public.studio_bookings FOR UPDATE TO authenticated USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE POLICY "Admins can delete studio bookings" ON public.studio_bookings FOR DELETE TO authenticated USING (public.is_admin(auth.uid()));

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();
CREATE TRIGGER update_team_access_updated_at BEFORE UPDATE ON public.team_access FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE OR REPLACE FUNCTION public.handle_new_admin_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF lower(NEW.email) = 'studiostrendora18@gmail.com' THEN
    INSERT INTO public.admins (user_id, email)
    VALUES (NEW.id, NEW.email)
    ON CONFLICT (user_id) DO NOTHING;

    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;

  INSERT INTO public.profiles (user_id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data ->> 'full_name', split_part(NEW.email, '@', 1)))
  ON CONFLICT (user_id) DO NOTHING;

  IF EXISTS (SELECT 1 FROM public.team_access WHERE lower(email) = lower(NEW.email) AND active = true) THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'team')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'visitor')
  ON CONFLICT (user_id, role) DO NOTHING;

  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS on_auth_user_created_trendora_access ON auth.users;
CREATE TRIGGER on_auth_user_created_trendora_access
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_admin_user();

INSERT INTO public.team_access (email, full_name, phone, designation, instagram, admin_allowed, sort_order)
VALUES
  ('studiostrendora18@gmail.com', 'Priyanshu Singhal', '+91 86198 39601', 'Founder & Creative Director', 'https://www.instagram.com/priyanshu.syntax/', true, 0),
  ('singhalpriyanshu144@gmail.com', 'Priyanshu Singhal', NULL, 'Team Member', 'https://www.instagram.com/priyanshu.syntax/', false, 1)
ON CONFLICT (email) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  phone = COALESCE(EXCLUDED.phone, public.team_access.phone),
  designation = EXCLUDED.designation,
  instagram = COALESCE(EXCLUDED.instagram, public.team_access.instagram),
  admin_allowed = EXCLUDED.admin_allowed,
  active = true,
  sort_order = EXCLUDED.sort_order;

CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON public.user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_team_access_email ON public.team_access(lower(email));
CREATE INDEX IF NOT EXISTS idx_visitors_created_at ON public.visitors(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_team_login_events_created_at ON public.team_login_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_studio_bookings_created_at ON public.studio_bookings(created_at DESC);