DROP POLICY IF EXISTS "Users can read own bookings" ON public.bookings;
CREATE POLICY "Users can read own bookings"
ON public.bookings
FOR SELECT
TO authenticated
USING (lower(email) = lower(auth.jwt() ->> 'email'));

DROP POLICY IF EXISTS "Users can read own studio bookings" ON public.studio_bookings;
CREATE POLICY "Users can read own studio bookings"
ON public.studio_bookings
FOR SELECT
TO authenticated
USING (lower(email) = lower(auth.jwt() ->> 'email'));