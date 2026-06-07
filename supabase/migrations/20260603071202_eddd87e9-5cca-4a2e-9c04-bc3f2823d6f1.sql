REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO service_role;

REVOKE EXECUTE ON FUNCTION public.is_admin(uuid) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.is_admin(uuid) FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_admin(uuid) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin(uuid) TO service_role;

REVOKE EXECUTE ON FUNCTION public.handle_new_admin_user() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_new_admin_user() FROM anon;
REVOKE EXECUTE ON FUNCTION public.handle_new_admin_user() FROM authenticated;
GRANT EXECUTE ON FUNCTION public.handle_new_admin_user() TO service_role;