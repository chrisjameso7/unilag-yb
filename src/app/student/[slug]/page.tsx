import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site/SiteShell";
import { Portrait } from "@/components/Portrait";
import { ShareButtons } from "@/components/ShareButtons";
import { getPublicProfileBySlug, getPublishedNeighbours } from "@/lib/queries";
import { getFacesFeaturesForProfile } from "@/lib/faces";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const profile = await getPublicProfileBySlug((await params).slug);
  if (!profile) return { title: "Page not found", robots: { index: false } };
  const description = `A member of the UNILAG Class of ${profile.graduationYear}. Explore their yearbook profile.`;
  return {
    title: profile.fullName,
    description,
    alternates: { canonical: `/student/${profile.slug}` },
    openGraph: { title: `${profile.fullName} | UNILAG Yearbook`, description, type: "profile", url: `/student/${profile.slug}` },
    // Students choose whether search engines may index their page (plan §14).
    robots: profile.searchIndexing && !profile.isDemo ? undefined : { index: false, follow: true },
  };
}

export default async function StudentPage({ params }: { params: Params }) {
  const profile = await getPublicProfileBySlug((await params).slug);
  if (!profile) notFound();
  const [neighbours, facesYears] = await Promise.all([getPublishedNeighbours(profile), getFacesFeaturesForProfile(profile.id)]);

  const facts = [
    ["Faculty", profile.facultyName, "bg-sun"],
    ["Department", profile.departmentName, "bg-sky"],
    ["Admitted", String(profile.admissionYear), "bg-mint"],
    [profile.graduationStatus === "graduated" ? "Graduated" : "Graduating", String(profile.graduationYear), "bg-bubblegum"],
  ];
  const shortYear = String(profile.graduationYear).slice(-2);

  return (
    <SiteShell>
      <article className="container-page grid gap-10 py-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14 md:py-16">
        {/* Polaroid portrait */}
        <div className="rise relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="polaroid relative -rotate-2 border-2 border-navy">
            <div className="relative aspect-[4/5] overflow-hidden bg-ivory-deep">
              <Portrait name={profile.fullName} src={profile.portraitPath} seed={profile.slug} year={profile.graduationYear} sizes="(max-width: 768px) 100vw, 40vw" priority />
            </div>
            <p className="absolute bottom-2.5 left-4 right-4 flex items-baseline justify-between gap-3 font-display text-navy">
              <span className="truncate text-[1.05rem] font-bold">{profile.fullName.split(/\s+/)[0]} · ’{shortYear}</span>
              <span className="shrink-0 text-[0.7rem] font-medium text-navy/55">{profile.publicIdentifier}</span>
            </p>
          </div>
          <span aria-hidden="true" className="absolute -right-2 -top-3 rotate-6 rounded-full border-2 border-navy bg-sun px-3 py-1 font-display text-[0.85rem] font-extrabold text-navy shadow-[2px_2px_0_var(--color-navy)]">
            Class of ’{shortYear}
          </span>
        </div>

        <div className="rise md:pt-4" style={{ animationDelay: "90ms" }}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[0.8rem]">
            <Link href="/students" className="rounded-full border-2 border-navy/15 px-2.5 py-0.5 text-charcoal/70 hover:border-navy hover:text-navy">Students</Link>
            <span aria-hidden="true" className="text-navy/30">/</span>
            <Link href={`/classes/graduation/${profile.graduationYear}`} className="rounded-full border-2 border-navy/15 px-2.5 py-0.5 text-charcoal/70 hover:border-navy hover:text-navy">
              Class of {profile.graduationYear}
            </Link>
          </nav>
          <h1 className="display mt-5 text-[clamp(2.8rem,11vw,5.6rem)] text-navy">{profile.fullName}</h1>

          {facesYears.length > 0 && (
            <p className="mt-4 flex flex-wrap gap-2">
              {facesYears.map((y) => (
                <Link
                  key={y}
                  href={`/faces-of-the-year/${y}#${profile.slug}`}
                  className="rounded-full border-2 border-navy bg-bubblegum px-3 py-1 font-display text-[0.85rem] font-bold text-navy"
                >
                  ★ Faces of {y}
                </Link>
              ))}
            </p>
          )}

          {profile.biography && (
            <blockquote className="card-pop relative mt-8 bg-paper p-6">
              <span aria-hidden="true" className="absolute -top-5 left-5 font-display text-[4rem] font-extrabold leading-none text-green-bright">“</span>
              <p className="font-display text-[clamp(1.3rem,4.2vw,1.8rem)] font-bold leading-[1.2] tracking-[-0.02em] text-navy">{profile.biography}</p>
            </blockquote>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-3">
            {facts.map(([label, value, tone]) => (
              <div key={label} className={`rounded-2xl border-2 border-navy p-4 ${tone}`}>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-navy/70">{label}</dt>
                <dd className="mt-1 font-display text-[1.05rem] font-bold leading-tight text-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[0.75rem] text-charcoal/55">Added {formatDate(profile.createdAt)}</p>

          {profile.isDemo && (
            <p className="mt-6 rounded-2xl border-2 border-dashed border-navy/40 bg-paper p-4 text-[0.85rem] leading-relaxed text-charcoal/70">
              A fictional demonstration entry showing how a yearbook page looks. Not a real student.
            </p>
          )}

          <div className="mt-8">
            <ShareButtons title={`${profile.fullName} — UNILAG Yearbook`} path={`/student/${profile.slug}`} />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/classes/graduation/${profile.graduationYear}`} className="btn btn-dark">See the Class of {profile.graduationYear}</Link>
            <Link href="/join" className="btn btn-pop">Make your own page →</Link>
          </div>

          {(neighbours.previous || neighbours.next) && (
            <nav aria-label="More from this class" className="mt-10 grid grid-cols-2 gap-3 text-[0.9rem]">
              {neighbours.previous ? (
                <Link href={`/student/${neighbours.previous.slug}`} className="card p-4 transition-transform hover:-translate-y-0.5">
                  <span className="block text-[0.72rem] text-charcoal/55">← Previous</span>
                  <span className="mt-1 block truncate font-display font-bold text-navy">{neighbours.previous.fullName}</span>
                </Link>
              ) : <span />}
              {neighbours.next && (
                <Link href={`/student/${neighbours.next.slug}`} className="card p-4 text-right transition-transform hover:-translate-y-0.5">
                  <span className="block text-[0.72rem] text-charcoal/55">Next →</span>
                  <span className="mt-1 block truncate font-display font-bold text-navy">{neighbours.next.fullName}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </article>
    </SiteShell>
  );
}
