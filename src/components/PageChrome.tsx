import { type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { AdminBar } from "./AdminBar";
import { SiteContentProvider } from "@/lib/siteContent";
import { useAdmin } from "@/lib/useAdmin";
import { AuthAccessWatcher } from "./AuthAccessWatcher";

export function PageChrome({ children }: { children: ReactNode }) {
  useAdmin();
  return (
    <SiteContentProvider>
      <AuthAccessWatcher />
      <Navbar />
      <main>{children}</main>
      <AdminBar />
    </SiteContentProvider>
  );
}
