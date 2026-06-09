import { type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { AdminBar } from "./AdminBar";

export function PageChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <AdminBar />
    </>
  );
}
