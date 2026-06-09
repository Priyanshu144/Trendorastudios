import { useRef, useState } from "react";
import { Loader2, Upload, Video } from "lucide-react";
import { useAdminMode } from "@/lib/adminMode";
import { useSiteContent } from "@/lib/siteContent";
import { supabase } from "@/integrations/supabase/client";
import { getErrorMessage } from "@/lib/errors";

type Props = {
  id: string;
  className?: string;
  poster?: string;
  folder?: string;
};

export function EditableVideo({ id, className = "", poster, folder = "portfolio-videos" }: Props) {
  const admin = useAdminMode();
  const { get, set } = useSiteContent();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const url = get(id, "");

  const upload = async (f: File) => {
    setBusy(true);
    try {
      const ext = (f.name.split(".").pop() || "mp4").toLowerCase();
      const path = `${folder}/${id}-${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("site-assets").upload(path, f, {
        cacheControl: "3600",
        upsert: true,
      });
      if (error) throw error;
      const { data } = supabase.storage.from("site-assets").getPublicUrl(path);
      await set(id, data.publicUrl);
    } catch (error: unknown) {
      alert("Video upload failed: " + getErrorMessage(error, "unknown error"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={"relative group " + className + (!url && !admin ? " pointer-events-none" : "")}>
      {url ? (
        <video
          src={url}
          poster={poster}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        />
      ) : null}
      {admin && (
        <div className="pointer-events-auto">
          <input
            ref={inputRef}
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
            disabled={busy}
            className="absolute right-3 top-3 z-20 inline-flex items-center gap-2 rounded-full bg-foreground/85 px-3 py-2 text-xs text-background opacity-0 shadow-soft transition-all group-hover:opacity-100"
          >
            {busy ? (
              <Loader2 className="animate-spin" size={14} />
            ) : url ? (
              <Video size={14} />
            ) : (
              <Upload size={14} />
            )}
            {busy ? "Uploading" : url ? "Replace video" : "Add video"}
          </button>
        </div>
      )}
    </div>
  );
}
