-- Fix 1: Restrict listing of site-assets to admins only.
-- Files remain publicly fetchable via direct URL because the bucket is public,
-- but anonymous clients can no longer enumerate the bucket contents.
DROP POLICY IF EXISTS "Public can read site assets" ON storage.objects;

CREATE POLICY "Admins can list site assets"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (bucket_id = 'site-assets' AND public.is_admin(auth.uid()));

-- Fix 2: Replace permissive WITH CHECK (true) on bookings INSERT with
-- minimal validation so the policy is no longer "always true".
DROP POLICY IF EXISTS "Anyone can submit a booking" ON public.bookings;

CREATE POLICY "Anyone can submit a booking"
  ON public.bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(name) BETWEEN 1 AND 200
    AND char_length(email) BETWEEN 3 AND 320
    AND email LIKE '%_@_%.__%'
    AND (message IS NULL OR char_length(message) <= 5000)
    AND (brand IS NULL OR char_length(brand) <= 200)
    AND (phone IS NULL OR char_length(phone) <= 40)
    AND (budget IS NULL OR char_length(budget) <= 100)
  );