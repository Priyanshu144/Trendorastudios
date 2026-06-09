import { useRef, useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { useAdminMode } from "@/lib/adminMode";
import { useSiteContent } from "@/lib/siteContent";
import { supabase } from "@/integrations/supabase/client";
import { getErrorMessage } from "@/lib/errors";

type Props = {
  id: string; // storage key in site_content (saves the URL)
  fallbackSrc: string; // shown when nothing uploaded yet
  alt: string;
  className?: string;
  /** Optional folder inside the site-assets bucket (e.g. "team", "hero") */
  folder?: string;
};

export function EditableImage({ id, fallbackSrc, alt, className = "", folder = "uploads" }: Props) {
  const admin = useAdminMode();
  const { get, set } = useSiteContent();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const url = get(id, "") || fallbackSrc;

  const upload = async (f: File) => {
    setBusy(true);
    try {
      const ext = (f.name.split(".").pop() || "jpg").toLowerCase();
      const path = `${folder}/${id}-${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("site-assets").upload(path, f, {
        cacheControl: "3600",
        upsert: true,
      });
      if (error) throw error;
      const { data: pub } = supabase.storage.from("site-assets").getPublicUrl(path);
      await set(id, pub.publicUrl);
    } catch (error: unknown) {
      alert("Upload failed: " + getErrorMessage(error, "unknown error"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={"relative group " + className}>
      <img src={url} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      {admin && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="absolute inset-0 flex items-center justify-center gap-2 bg-foreground/0 text-background opacity-0 transition-all group-hover:bg-foreground/60 group-hover:opacity-100"
          >
            {busy ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
            <span className="text-sm font-medium">{busy ? "Uploading…" : "Click to upload"}</span>
          </button>
        </>
      )}
    </div>
  );
}
