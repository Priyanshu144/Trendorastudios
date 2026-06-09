import { createFileRoute } from "@tanstack/react-router";
import { PageChrome } from "@/components/PageChrome";
import { EditableText } from "@/components/EditableText";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Trendora Studios — Creative Agency" },
      {
        name: "description",
        content:
          "Trendora Studios is a Jaipur-based digital marketing and creative agency founded by Priyanshu Singhal.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageChrome>
      <section className="px-6 pb-24 pt-32">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 text-xs uppercase tracking-[0.3em] text-accent">
            <EditableText id="aboutpage.eyebrow">Entity clarity</EditableText>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none">
            <EditableText id="aboutpage.h1">Trendora Studios</EditableText>
          </h1>
          <p className="mt-7 text-xl leading-relaxed text-muted-foreground">
            <EditableText id="aboutpage.summary" multiline>
              Trendora Studios is a Jaipur-based digital marketing and creative agency specializing
              in social media growth, video editing, short-form content, branding, websites, studio
              shooting, and online marketing for local and international businesses.
            </EditableText>
          </p>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {[
              ["Business name", "Trendora Studios"],
              ["Founder", "Priyanshu Singhal"],
              ["Year started", "2026"],
              ["Location", "Jaipur, Rajasthan, India"],
              [
                "Exact services",
                "Social media management, reel editing, branding, websites, product shoots, ad creatives, content strategy, studio shooting",
              ],
              [
                "Industries served",
                "Startups, creators, hospitality, fashion, beauty, real estate, education, coaches, local businesses, D2C brands",
              ],
            ].map(([k, v], i) => (
              <div key={k} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="text-xs uppercase tracking-[0.25em] text-accent">
                  <EditableText id={`aboutpage.fact.${i}.k`}>{k}</EditableText>
                </div>
                <div className="mt-3 font-display text-2xl">
                  <EditableText id={`aboutpage.fact.${i}.v`} multiline>
                    {v}
                  </EditableText>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageChrome>
  );
}
