import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { getCurrentUser } from "@/lib/auth";
import { getEntryFeeKobo } from "@/lib/content";
import { loadJourney, STEP_HREF } from "@/lib/journey";
import { formatNaira } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Join the Yearbook",
  description: "Create your permanent page in the UNILAG Yearbook. Verified students, one payment, lifetime edits.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/join" },
};

const STEPS = [
  ["Create an account", "Your email and a password. Two minutes."],
  ["Verify you're a UNILAG student", "Upload a photo of your student ID. A reviewer confirms it — usually within two days."],
  ["Write your page", "Your portrait, faculty, department, years and a line about you. Preview it before anything goes public."],
  ["Pay once", "A single payment for permanent inclusion. No subscriptions, no hidden charges, free edits for life."],
  ["You're in the yearbook", "A permanent page you can share — and find again in twenty years."],
];

export default async function JoinPage() {
  const [user, fee] = await Promise.all([getCurrentUser(), getEntryFeeKobo()]);
  const journey = user ? await loadJourney(user.id) : null;
  const cta = !user
    ? { href: "/signup?next=%2Fjoin%2Fverify", label: "Start my page" }
    : journey!.next === "live" && journey!.profile?.publicationStatus === "published"
      ? { href: `/student/${journey!.profile.slug}`, label: "View my page" }
      : { href: STEP_HREF[journey!.next], label: "Continue where I left off" };

  const tones = ["bg-sun", "bg-bubblegum", "bg-sky", "bg-mint", "bg-peach"];

  return (
    <SiteShell>
      <section className="overflow-hidden border-b-2 border-navy">
        <div className="container-page grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-20">
          <div>
            <p className="inline-flex rounded-full border-2 border-navy bg-paper px-3 py-1 font-display text-[0.8rem] font-bold text-navy">Join the Yearbook</p>
            <h1 className="display mt-5 max-w-[13ch] text-[clamp(2.8rem,11vw,6rem)] text-navy">
              Your years. Your people. <em>Your story.</em>
            </h1>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-charcoal/75">
              Everyone gets a page. It stays in the yearbook after you graduate, and you can edit it whenever you like.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={cta.href} className="btn btn-primary min-h-14 px-7 text-[1.05rem]">{cta.label} →</Link>
              {!user && <Link href="/login?next=%2Fjoin" className="btn btn-ghost min-h-14 text-navy">I already have an account</Link>}
            </div>
          </div>

          {/* Price ticket */}
          <div className="card-pop relative mx-auto w-full max-w-xs -rotate-2 bg-sun p-6 text-navy">
            <p className="font-display text-[0.8rem] font-bold uppercase tracking-[0.14em]">One payment</p>
            <p className="display mt-2 text-[3.6rem]">{formatNaira(fee)}</p>
            <ul className="mt-3 space-y-1.5 text-[0.9rem] font-medium">
              <li>✓ Your page, for good</li>
              <li>✓ Free edits for life</li>
              <li>✓ No subscriptions</li>
            </ul>
            <span aria-hidden="true" className="absolute -right-3 -top-3 rotate-12 rounded-full border-2 border-navy bg-bubblegum px-3 py-1 font-display text-[0.75rem] font-extrabold">
              Class of ’{String(new Date().getFullYear()).slice(-2)}
            </span>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="display text-[clamp(2rem,7vw,3.2rem)] text-navy">How it works</h2>
        <ol className="mt-8 grid gap-3 md:grid-cols-5">
          {STEPS.map(([title, body], i) => (
            <li key={title} className={`card-pop flex gap-4 p-5 md:flex-col ${tones[i]}`}>
              <span className="display flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-navy bg-paper text-[1.3rem] text-navy">{i + 1}</span>
              <div>
                <p className="font-display text-[1.1rem] font-bold leading-tight text-navy">{title}</p>
                <p className="mt-1.5 text-[0.88rem] leading-relaxed text-navy/80">{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            ["What's public", "Your name, portrait, faculty, department, years and your line. Nothing else."],
            ["What stays private", "Your email, student ID, matric number and payment details. Always."],
            ["Faces of the Year", "Optional and free. Being considered never affects your page."],
          ].map(([t, b]) => (
            <div key={t} className="card p-5">
              <p className="font-display text-[1.1rem] font-bold text-navy">{t}</p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-charcoal/70">{b}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
