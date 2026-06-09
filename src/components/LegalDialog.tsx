import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { EditableText } from "./EditableText";

export type LegalKind = "privacy" | "terms" | null;

const PRIVACY = `At Trendora Studios, your privacy is sacred to us.

1. Information we collect
We collect only the information you voluntarily share with us — your name, email, phone number, brand details, and any project briefs you send through our forms or WhatsApp. We may also log basic, anonymized analytics about how visitors use our site to improve the experience.

2. How we use it
Your details are used strictly to respond to your inquiry, schedule strategy calls, deliver creative work you've commissioned, and send occasional studio updates if you've opted in. We never sell, rent, or trade your information to third parties.

3. Storage & security
All client information is stored on secured systems and accessed only by authorized members of our team. Active projects are kept for the duration of our engagement and a reasonable archive period thereafter.

4. Your control
You can request a copy, correction, or deletion of your data at any time by emailing studiostrendora18@gmail.com. We'll act on every reasonable request within 7 working days.

5. Third-party tools
We use trusted providers (email, scheduling, analytics) that comply with industry-standard privacy practices. Their use is limited to what's required to serve you.

6. Updates to this policy
We may update this policy as our studio grows. The latest version will always live on this page.

Questions? Reach out anytime — we're real people, and we'll write back personally.

— Team Trendora Studios, Jaipur, India`;

const TERMS = `Welcome to Trendora Studios. By engaging us or using this website, you agree to the following terms.

1. About us
Trendora Studios is a cinematic creative agency based in Jaipur, Rajasthan, India. The studio is founded and led by Priyanshu Singhal.

2. Scope of work
Every engagement is defined in a written proposal, brief, or invoice that covers deliverables, timelines, revisions, and fees. Anything outside that scope is treated as a separate request.

3. Payments
Most projects begin with an advance to lock in your slot. Final assets are released after full payment is received. All fees quoted are exclusive of applicable taxes unless stated otherwise.

4. Revisions & approvals
Revision rounds are spelled out in your proposal. Additional rounds beyond that are billed at our standard hourly rate. Your written approval on a draft is treated as final sign-off.

5. Intellectual property
Concepts, drafts, and behind-the-scenes work remain Trendora Studios' property until full payment is received. On final payment, ownership of the final, delivered creative passes to you, while we retain the right to showcase the work in our portfolio and marketing.

6. Confidentiality
We treat every brief, asset, and conversation as confidential and will sign a separate NDA on request.

7. Limitations of liability
Our liability for any claim relating to a project is capped at the fees paid by you for that specific project. We are not responsible for indirect losses, lost profits, or third-party platform changes.

8. Cancellations
Either party may end an engagement in writing. Work delivered and time invested up to the cancellation date is billable.

9. Governing law
These terms are governed by the laws of India, with jurisdiction in Jaipur, Rajasthan.

For anything not covered above, talk to us — most things can be solved with a quick call.

— Team Trendora Studios`;

export function LegalDialog({ kind, onClose }: { kind: LegalKind; onClose: () => void }) {
  const content = kind === "privacy" ? PRIVACY : kind === "terms" ? TERMS : "";
  const title = kind === "privacy" ? "Privacy Policy" : kind === "terms" ? "Terms of Service" : "";

  return (
    <AnimatePresence>
      {kind && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-foreground/10 bg-background shadow-elevated"
          >
            <div className="flex items-center justify-between border-b border-foreground/10 px-6 py-5">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-accent">
                  <EditableText id="legal.eyebrow">Legal</EditableText>
                </div>
                <h2 className="mt-1 font-display text-2xl tracking-tight">
                  <EditableText id={`legal.${kind}.title`}>{title}</EditableText>
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="rounded-full p-2 text-foreground/60 hover:bg-foreground/5 hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              <pre className="whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-foreground/80">
                <EditableText id={`legal.${kind}.content`} multiline>
                  {content}
                </EditableText>
              </pre>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
