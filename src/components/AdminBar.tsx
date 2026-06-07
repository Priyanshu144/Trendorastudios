import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, LogOut } from "lucide-react";
import { useAdminMode, disableAdminMode } from "@/lib/adminMode";
import { supabase } from "@/integrations/supabase/client";

export function AdminBar() {
  const on = useAdminMode();
  const handleExit = async () => {
    disableAdminMode();
    await supabase.auth.signOut();
  };
  return (
    <AnimatePresence>
      {on && (
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-1/2 z-[80] -translate-x-1/2"
        >
          <div className="glass flex items-center gap-3 rounded-full border border-accent/40 px-4 py-2 shadow-elevated">
            <ShieldCheck size={16} className="text-accent" />
            <span className="text-xs uppercase tracking-[0.2em] text-foreground/80">Edit Mode</span>
            <span className="hidden text-xs text-foreground/50 md:inline">
              · click any text or photo to edit
            </span>
            <button
              onClick={handleExit}
              className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-1.5 text-xs text-background transition-colors hover:bg-accent"
            >
              <LogOut size={12} /> Sign out
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
