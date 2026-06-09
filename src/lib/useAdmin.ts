import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { enableAdminMode, disableAdminMode } from "@/lib/adminMode";
import { isOwnerEmail } from "@/lib/authAccess";
import type { User } from "@supabase/supabase-js";

export function useAdmin() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const check = async (uid?: string | null, email?: string | null) => {
      if (!uid || !isOwnerEmail(email)) {
        setIsAdmin(false);
        disableAdminMode();
        return;
      }
      const { data, error } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", uid)
        .maybeSingle();
      const ok = !error && !!data;
      setIsAdmin(ok);
      if (ok) enableAdminMode();
      else disableAdminMode();
    };

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      check(data.session?.user?.id ?? null, data.session?.user?.email ?? null).finally(() =>
        setLoading(false),
      );
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
      check(session?.user?.id ?? null, session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return { user, isAdmin, loading, signOut };
}
