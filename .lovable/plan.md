## Trendora — Roadmap for the full backlog

Your list is long and several items conflict with each other (e.g. "login wall on every visit" vs. a public marketing site). To avoid more half-done work ("bakchodi"), I'll ship in chunks and check in after each. Order is by impact + dependency.

---

### Chunk A — Critical fixes (ship first, this turn after you approve)
1. **"My edits aren't showing on the live site"** — debug the `site_content` write path (admin RLS, realtime sync, cache). This is the foundation; nothing else matters until this works.
2. **Hamburger menu visibility** — solid background, stronger border, no transparency on mobile.
3. **Portfolio on mobile** — replace the sticky-scroll-hijack with a native swipeable carousel (snap, drag, momentum, more items visible).
4. **Journey "5 stages of an ascent" on mobile** — vertical animated path 1→5 that draws as you scroll, confetti + pop sound + scale-in "Win" dialog at Success.
5. **Selected Work sliding transitions** — left→right, then right→left alternating slide-ins.
6. **Marquee** — faster on mobile.
7. **About card** — fix mobile text overflow.
8. **Services on mobile** — current card pops up slightly + glow border as you scroll.
9. **Footer** — privacy + terms on one line, founded-by on its own line.
10. **Map** — set to your new Google Maps link.
11. **Footer socials** — add Facebook / YouTube / LinkedIn with "Follow us / Show your love / Visit" labels.

### Chunk B — Auth, profiles, team gating
12. **Split Team Login → two buttons**: "Admin Login" (only your email) and "Team Login" (the 5 of you, read-only — no edit mode).
13. **Profile page** (`/me`) — back to home, my bookings, my details, edit my details, logout. Different option sets for admin vs team vs public visitor.
14. **Hide Team/Admin buttons from the public** — proposed: click the Trendora logo 5× to reveal them. (Confirm.)
15. **Team login audit log** — every sign-in stored in `team_logins` table.
16. **Google login already wired** — verify end-to-end + force same-email rule.

### Chunk C — Visitor login & lead capture
17. **Soft visitor gate** — friendly dialog on first visit asking name/email/phone; stored in `visitors` table; cookie + Supabase session means they don't see it again. **NOT a hard wall** (that would tank conversions — see Q2 below).

### Chunk D — New pages
18. **`/pricing`** — package cards with discount/offer banners (e-commerce style), "Book this package" → prefilled WhatsApp message. Every price/feature/banner editable in admin mode.
19. **`/studio`** — booking page for reel shoot / audio / green screen, with gear (yours vs ours +cost), edit add-ons, calculated total. Saves to `studio_bookings`.
20. **`/about`** — full entity-clarity content (business name, founders, year, services, location, industries, all socials) — for SEO + AI models.
21. **`/faq`** — FAQ section + dedicated page.
22. **Case Studies + Industries Served** sections on home.

### Chunk E — Admin dashboard
23. **`/admin`** (your email only) — tabs: Bookings, Studio Bookings, Visitors, Team Login Log, Testimonials, Team Members, Site Content. Search, filter, CSV export.

### Chunk F — Full editability + assets
24. Wrap **every remaining** heading/paragraph/button/card/dialog text in `EditableText`. Wrap every image (hero slides, portfolio, council, logo, WhatsApp link, CTAs, footer contacts) in `EditableImage` / editable URL fields.
25. Use your **bg-removed Trendora logo** in navbar + hero + loader (you upload it).
26. **Council**: your 4 colleagues + you, with bg-removed photos when you upload them. Styled animated cards, Insta/email/role/name/designation.

---

### Two things I need before starting

**Q1 — Pace:**
- (a) Ship Chunk A right now, then B, then C… one chunk per turn (faster review, safer).
- (b) Smash A+B in this same turn (bigger patch, slower review).
*Recommend (a).*

**Q2 — Visitor login wall (you said "login every time someone visits"):**
- (a) Hard wall — can't see anything without signing up. Will kill ~70–90% of traffic. **Bad for a marketing site.**
- (b) Soft dialog — site is browsable, popup after ~10s or on first CTA click asks for name/email/phone. Captures most interested visitors without scaring off casuals.
*Strongly recommend (b).*

Reply with "A1=a, A2=b" (or your choice) and I start immediately.
