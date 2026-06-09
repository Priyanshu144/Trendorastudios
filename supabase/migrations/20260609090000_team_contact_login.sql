CREATE OR REPLACE FUNCTION public.verify_team_contact_login(_email text, _contact text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.team_access
    WHERE active = true
      AND lower(email) = lower(trim(_email))
      AND phone IS NOT NULL
      AND regexp_replace(phone, '\D', '', 'g') = regexp_replace(_contact, '\D', '', 'g')
      AND char_length(regexp_replace(_contact, '\D', '', 'g')) >= 7
  );
$$;

REVOKE EXECUTE ON FUNCTION public.verify_team_contact_login(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.verify_team_contact_login(text, text) TO anon, authenticated;
