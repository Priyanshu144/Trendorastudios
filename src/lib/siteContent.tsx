import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

type Map = Record<string, string>;
type SiteContentRow = Database["public"]["Tables"]["site_content"]["Row"];
type Ctx = {
  get: (key: string, fallback: string) => string;
  set: (key: string, value: string) => Promise<void>;
  ready: boolean;
};

const SiteContentCtx = createContext<Ctx | null>(null);
const LS_PREFIX = "trendora_text_v1::";

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Map>({});
  const [ready, setReady] = useState(false);
  const cacheRef = useRef<Map>({});

  useEffect(() => {
    (async () => {
      try {
        const { data: rows, error } = await supabase.from("site_content").select("key,value");
        if (error) console.warn("[site_content] load failed:", error.message);
        const m: Map = {};
        rows?.forEach((row) => (m[row.key] = row.value));
        cacheRef.current = m;
        setData(m);
      } finally {
        setReady(true);
      }
    })();

    // Realtime: keep all viewers in sync without refresh
    const ch = supabase
      .channel("site_content_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "site_content" },
        (payload: RealtimePostgresChangesPayload<SiteContentRow>) => {
          const row = payload.new ?? payload.old;
          if (!("key" in row) || typeof row.key !== "string") return;
          const value = "value" in payload.new ? payload.new.value : "";
          cacheRef.current = { ...cacheRef.current, [row.key]: value };
          setData(cacheRef.current);
        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, []);

  const get = useCallback(
    (key: string, fallback: string) => {
      if (data[key] !== undefined) return data[key];
      try {
        const v = localStorage.getItem(LS_PREFIX + key);
        if (v !== null) return v;
      } catch {
        // Local storage is only a fallback cache.
      }
      return fallback;
    },
    [data],
  );

  const set = useCallback(async (key: string, value: string) => {
    // Optimistic UI update
    cacheRef.current = { ...cacheRef.current, [key]: value };
    setData(cacheRef.current);

    // Require auth — anonymous writes will silently land in localStorage only
    const { data: sess } = await supabase.auth.getSession();
    if (!sess.session) {
      try {
        localStorage.setItem(LS_PREFIX + key, value);
      } catch {
        // The toast below explains that the local fallback was unavailable.
      }
      toast.error("Sign in as admin to publish edits", {
        description: "Your change is visible only in this browser until you sign in.",
      });
      return;
    }

    const { error } = await supabase
      .from("site_content")
      .upsert({ key, value, updated_by: sess.session.user.id }, { onConflict: "key" });

    if (error) {
      try {
        localStorage.setItem(LS_PREFIX + key, value);
      } catch {
        // Keep the optimistic value in memory when local storage is unavailable.
      }
      console.warn("[site_content] save failed:", error.message);
      toast.error("Could not publish edit", {
        description: error.message + " — saved locally as a fallback.",
      });
    } else {
      toast.success("Edit published", { duration: 1500 });
    }
  }, []);

  const value = useMemo(() => ({ get, set, ready }), [get, set, ready]);
  return <SiteContentCtx.Provider value={value}>{children}</SiteContentCtx.Provider>;
}

export function useSiteContent() {
  const v = useContext(SiteContentCtx);
  if (!v) return { get: (_k: string, f: string) => f, set: async () => {}, ready: false };
  return v;
}
