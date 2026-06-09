import { createFileRoute } from "@tanstack/react-router";
import { PageChrome } from "@/components/PageChrome";
import { CaseStudiesIndustriesFAQ } from "@/components/CaseStudiesIndustriesFAQ";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Trendora Studios" },
      {
        name: "description",
        content:
          "Answers about Trendora Studios services, studio booking, pricing, editing, and social media packages.",
      },
    ],
  }),
  component: () => (
    <PageChrome>
      <div className="pt-20">
        <CaseStudiesIndustriesFAQ />
      </div>
    </PageChrome>
  ),
});
