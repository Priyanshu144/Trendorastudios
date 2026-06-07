import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Loader } from "@/components/Loader";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Journey } from "@/components/Journey";
import { Council } from "@/components/Council";
import { Testimonials } from "@/components/Testimonials";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { AdminBar } from "@/components/AdminBar";
import { StrategyCallDialog } from "@/components/StrategyCallDialog";
import { VisitorGate } from "@/components/VisitorGate";
import { CaseStudiesIndustriesFAQ } from "@/components/CaseStudiesIndustriesFAQ";
import { AuthAccessWatcher } from "@/components/AuthAccessWatcher";
import { onStrategyCall } from "@/lib/dialogBus";
import { SiteContentProvider } from "@/lib/siteContent";
import { useAdmin } from "@/lib/useAdmin";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Trendora Studios — Cinematic Creative Agency for Premium Brands" },
      {
        name: "description",
        content:
          "We turn brands into trends. Cinematic content, modern branding, and social media systems that take businesses from startup to industry-leading authority.",
      },
      { property: "og:title", content: "Trendora Studios — Turning Brands Into Trends" },
      {
        property: "og:description",
        content:
          "A luxury creative social media agency for ambitious founders. Storytelling, branding, and content systems engineered for ascent.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [callOpen, setCallOpen] = useState(false);
  useEffect(() => onStrategyCall(() => setCallOpen(true)), []);
  // Activates admin mode automatically when a verified admin signs in
  useAdmin();

  return (
    <SiteContentProvider>
      <Loader />
      <AuthAccessWatcher />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Portfolio />
        <Journey />
        <Council />
        <Testimonials />
        <CaseStudiesIndustriesFAQ />
        <Process />
        <Contact />
      </main>
      <AdminBar />
      <VisitorGate />
      <StrategyCallDialog open={callOpen} onClose={() => setCallOpen(false)} />
    </SiteContentProvider>
  );
}
