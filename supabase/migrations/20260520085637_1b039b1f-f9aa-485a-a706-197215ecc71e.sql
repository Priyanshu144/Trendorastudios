
-- =========== site_content (CMS key/value) ===========
CREATE TABLE public.site_content (
  key text PRIMARY KEY,
  value text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- =========== admins ===========
CREATE TABLE public.admins (
  user_id uuid PRIMARY KEY,
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_admin(_uid uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.admins WHERE user_id = _uid) $$;

-- Seed founder as admin via trigger when they sign up with this email
CREATE OR REPLACE FUNCTION public.handle_new_admin_user()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NEW.email IN (
    'studiostrendora18@gmail.com',
    'singhalpriyanshu144@gmail.com'
  ) THEN
    INSERT INTO public.admins (user_id, email)
    VALUES (NEW.id, NEW.email)
    ON CONFLICT (user_id) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created_admin ON auth.users;
CREATE TRIGGER on_auth_user_created_admin
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_admin_user();

-- site_content policies
CREATE POLICY "Anyone can read site content"
ON public.site_content FOR SELECT USING (true);
CREATE POLICY "Admins can insert site content"
ON public.site_content FOR INSERT TO authenticated
WITH CHECK (public.is_admin(auth.uid()));
CREATE POLICY "Admins can update site content"
ON public.site_content FOR UPDATE TO authenticated
USING (public.is_admin(auth.uid()));
CREATE POLICY "Admins can delete site content"
ON public.site_content FOR DELETE TO authenticated
USING (public.is_admin(auth.uid()));

-- admins policies (only admins can see the list)
CREATE POLICY "Admins can read admins"
ON public.admins FOR SELECT TO authenticated
USING (public.is_admin(auth.uid()));

-- =========== bookings ===========
CREATE TABLE public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  brand text,
  budget text,
  message text,
  source text DEFAULT 'website',
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a booking"
ON public.bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can read bookings"
ON public.bookings FOR SELECT TO authenticated
USING (public.is_admin(auth.uid()));
CREATE POLICY "Admins can update bookings"
ON public.bookings FOR UPDATE TO authenticated
USING (public.is_admin(auth.uid()));
CREATE POLICY "Admins can delete bookings"
ON public.bookings FOR DELETE TO authenticated
USING (public.is_admin(auth.uid()));

-- =========== team_members ===========
CREATE TABLE public.team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  role text NOT NULL,
  description text,
  instagram text,
  email text,
  phone text,
  photo_url text,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view team"
ON public.team_members FOR SELECT USING (true);
CREATE POLICY "Admins can insert team"
ON public.team_members FOR INSERT TO authenticated
WITH CHECK (public.is_admin(auth.uid()));
CREATE POLICY "Admins can update team"
ON public.team_members FOR UPDATE TO authenticated
USING (public.is_admin(auth.uid()));
CREATE POLICY "Admins can delete team"
ON public.team_members FOR DELETE TO authenticated
USING (public.is_admin(auth.uid()));

INSERT INTO public.team_members (slug, name, role, description, sort_order) VALUES
('priyanshu', 'Priyanshu Singhal', 'Founder + Lead Videographer', 'Client acquisition, strategy, and directing on-site shoots.', 1),
('pranjali', 'Pranjali Agrawal', 'Analyst', 'Analysing insights, tracking clients and pacing, and adding trending audio/captions.', 2),
('divyansh', 'Divyansh Pareek', 'Scriptwriter / Concept Creator', 'Writing hooks, research, and planning the shoot storyboard.', 3),
('lakshaya', 'Lakshaya Agarwal', 'Graphic Designer / Thumbnail Specialist', 'Designing cover frames, static carousel posts, and basic branding.', 4),
('nakul', 'Nakul Sharma', 'Account Manager / Ad Specialist', 'Community engagement, posting scheduling, and running Meta/YouTube ads.', 5);

-- =========== storage bucket ===========
INSERT INTO storage.buckets (id, name, public) VALUES ('site-assets', 'site-assets', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can read site assets"
ON storage.objects FOR SELECT USING (bucket_id = 'site-assets');
CREATE POLICY "Admins can upload site assets"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'site-assets' AND public.is_admin(auth.uid()));
CREATE POLICY "Admins can update site assets"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'site-assets' AND public.is_admin(auth.uid()));
CREATE POLICY "Admins can delete site assets"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'site-assets' AND public.is_admin(auth.uid()));

-- updated_at trigger
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

CREATE TRIGGER trg_site_content_updated_at
BEFORE UPDATE ON public.site_content
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE TRIGGER trg_team_members_updated_at
BEFORE UPDATE ON public.team_members
FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();
