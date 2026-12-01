import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { Portrait } from "@/components/Portrait";
import { ProfileGrid } from "@/components/ProfileCard";
import { getArchiveStats, getCohorts, listPublicProfiles } from "@/lib/queries";
import { listPublishedEditions } from "@/lib/faces";
import { getEntryFeeKobo } from "@/lib/content";
import { formatNaira } from "@/lib/format";

// Rendered per request: the archive reads live data (and the header knows who is signed in).
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [recent, stats, cohorts, editions, fee] = await Promise.all([
    listPublicProfiles({ pageSize: 8, sort: "recent" }),
    getArchiveStats(),
    getCohorts(),
    listPublishedEditions(),
    getEntryFeeKobo(),
  ]);
  const mosaic = recent.items.slice(0, 3);
  const latestFaces = editions[0] ?? null;
  const classes = cohorts.graduation.slice(0, 4);
  const tickerItems =
    recent.items.length >= 3
      ? recent.items.map((p) => p.fullName)
      : ["Your years", "Your people", "Your story", "Every generation", "Akoka forever"];

  return (
    <SiteShell>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="container-page grid gap-10 pb-12 pt-8 md:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-20">
          <div className="rise">
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-navy bg-paper px-3 py-1 font-display text-[0.8rem] font-bold text-navy">
              <span className="h-2 w-2 rounded-full bg-green-bright" aria-hidden="true" />
              The UNILAG Yearbook
            </p>
            <h1 className="display mt-5 text-[clamp(3rem,13vw,6.4rem)] text-navy">
              Your years. Your people. <em>Your story.</em>
            </h1>
            <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-charcoal/75">
              The yearbook for everyone who made UNILAG theirs. Make your page in minutes, then find your whole class.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/join" className="btn btn-primary min-h-14 px-7 text-[1.05rem]">Make my page →</Link>
              <Link href="/students" className="btn btn-ghost min-h-14 text-navy">Explore the yearbook</Link>
            </div>
            <dl className="mt-8 flex flex-wrap gap-2">
              {[
                [stats.published.toLocaleString("en-NG"), stats.published === 1 ? "page" : "pages", "bg-sun"],
                [stats.classes.toLocaleString("en-NG"), stats.classes === 1 ? "class" : "classes", "bg-sky"],
                [stats.faculties.toLocaleString("en-NG"), stats.faculties === 1 ? "faculty" : "faculties", "bg-mint"],
              ].map(([value, label, bg]) => (
                <div key={label} className={`flex items-baseline gap-1.5 rounded-full border-2 border-navy px-3 py-1 ${bg}`}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-display text-[1.05rem] font-extrabold text-navy">{value}</dd>
                  <dd aria-hidden="true" className="text-[0.78rem] font-medium text-navy/80">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Polaroid stack: the latest pages, or empty frames waiting for the first ones. */}
          <div className="relative mx-auto h-[19rem] w-full max-w-[26rem] sm:h-[24rem]">
            {[0, 1, 2].map((i) => {
              const p = mosaic.length >= 3 ? mosaic[i] : null;
              const pos = [
                "left-0 top-4 -rotate-6",
                "left-1/2 top-12 z-10 -translate-x-1/2 rotate-3",
                "right-0 top-0 -rotate-2",
              ][i];
              const empty = ["bg-sun", "bg-bubblegum", "bg-sky"][i];
              return (
                <div key={i} className={`polaroid rise absolute w-[44%] ${pos}`} style={{ animationDelay: `${150 + i * 100}ms` }}>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    {p ? (
                      <Link href={`/student/${p.slug}`} aria-label={p.fullName}>
                        <Portrait name={p.fullName} src={p.portraitPath} seed={p.slug} year={p.graduationYear} sizes="(max-width: 1024px) 45vw, 20vw" priority />
                      </Link>
                    ) : (
                      <div className={`flex h-full items-center justify-center ${empty}`}>
                        <span className="px-3 text-center font-display text-[0.95rem] font-bold leading-tight text-navy">Your photo here</span>
                      </div>
                    )}
                  </div>
                  <p className="absolute bottom-2 left-3 right-3 truncate font-display text-[0.8rem] font-bold text-navy">
                    {p ? `${p.fullName.split(/\s+/)[0]} · ’${String(p.graduationYear).slice(-2)}` : ["You · ’26", "Your coursemate", "Your bestie"][i]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Name ticker */}
      <div className="overflow-hidden border-y-2 border-navy bg-navy py-3 text-sun" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <p key={copy} className="flex shrink-0 items-center whitespace-nowrap font-display text-[1rem] font-bold">
              {tickerItems.map((name, i) => (
                <span key={`${copy}-${i}`} className="flex items-center">
                  <span className="px-4">{name}</span>
                  <span className="text-bubblegum">✦</span>
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>

      {/* Find your class */}
      {classes.length > 0 && (
        <section className="container-page pt-14 md:pt-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display text-[clamp(2rem,7vw,3.2rem)] text-navy">Find your class</h2>
            <Link href="/classes" className="link shrink-0 text-[0.9rem]">All classes</Link>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {classes.map((c, i) => {
              const tone = ["bg-sun text-navy", "bg-bubblegum text-navy", "bg-sky text-navy", "bg-mint text-navy"][i % 4];
              return (
                <li key={c.year}>
                  <Link
                    href={`/classes/graduation/${c.year}`}
                    className={`flex h-32 flex-col justify-between rounded-[1.25rem] border-2 border-navy p-4 transition-transform hover:-translate-y-1 hover:shadow-[4px_4px_0_var(--color-navy)] md:h-40 ${tone}`}
                  >
                    <span className="display text-[2.6rem] md:text-[3.2rem]">’{String(c.year).slice(-2)}</span>
                    <span className="text-[0.8rem] font-semibold">
                      Class of {c.year} · {c.count} {c.count === 1 ? "page" : "pages"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Fresh pages */}
      <section className="container-page py-14 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="display text-[clamp(2rem,7vw,3.2rem)] text-navy">Fresh pages</h2>
          <Link href="/students" className="link shrink-0 text-[0.9rem]">See all</Link>
        </div>
        <div className="mt-6">
          {recent.items.length > 0 ? (
            <ProfileGrid profiles={recent.items} />
          ) : (
            <div className="card-pop bg-paper p-6">
              <p className="font-display text-[1.3rem] font-bold text-navy">The first pages are on their way.</p>
              <p className="mt-1 text-charcoal/70">Yours could be one of them.</p>
              <Link href="/join" className="btn btn-pop mt-4">Be first →</Link>
            </div>
          )}
        </div>
      </section>

      {/* Faces of the Year */}
      <section className="container-page pb-16 md:pb-24">
        <div className="card-pop grid gap-6 bg-bubblegum p-6 md:grid-cols-2 md:items-end md:p-10">
          <div>
            <p className="font-display text-[0.8rem] font-bold uppercase tracking-[0.14em] text-navy">Faces of the Year</p>
            <h2 className="display mt-3 text-[clamp(2.2rem,8vw,4.2rem)] text-navy">Be part of the frame.</h2>
          </div>
          <div>
            <p className="text-[1rem] leading-relaxed text-navy/85">
              Every year has its faces. Our annual editorial collection is curated — never voted on, never paid for.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href={latestFaces ? `/faces-of-the-year/${latestFaces.year}` : "/faces-of-the-year"} className="btn btn-dark">
                {latestFaces ? `See ${latestFaces.title}` : "About Faces of the Year"}
              </Link>
              <Link href="/portrait-guide" className="btn btn-ghost text-navy">Portrait guide</Link>
            </div>
          </div>
        </div>
      </section>

      {/* The story + join */}
      <section className="border-t-2 border-navy bg-navy text-ivory">
        <div className="container-page grid gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="font-display text-[0.8rem] font-bold uppercase tracking-[0.14em] text-sun">The story</p>
            <p className="display mt-4 text-[clamp(1.9rem,5.5vw,3.2rem)] leading-[1.02]">
              Make a page in 2026. Come back in 2046 and find it — and <em>everyone you shared those years with.</em>
            </p>
          </div>
          <div className="md:pt-12">
            <ul className="space-y-3 text-[0.98rem] text-ivory/85">
              {[
                "Verified UNILAG students only",
                `One payment of ${formatNaira(fee)} — no subscriptions, no hidden charges`,
                "Edit your page for life, free",
                "No likes, followers or rankings. Just the record.",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sun text-[0.7rem] font-black text-navy">✓</span>
                  {line}
                </li>
              ))}
            </ul>
            <Link href="/join" className="btn btn-pop mt-8 w-full sm:w-auto">Make my page →</Link>
            <p className="mt-4 text-[0.82rem] text-ivory/55">Everyone gets a page. Some get a feature. Every generation leaves something behind.</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
