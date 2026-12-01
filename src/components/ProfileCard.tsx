import Link from "next/link";
import { Portrait } from "./Portrait";
import type { PublicProfile } from "@/lib/queries";

/** Student card (plan §4.2): portrait, name, faculty, department, years. No metrics. */
export function ProfileCard({ profile, priority = false }: { profile: PublicProfile; priority?: boolean }) {
  return (
    <Link
      href={`/student/${profile.slug}`}
      className="group block rounded-[1.25rem] border-2 border-navy bg-paper p-2 pb-3 transition-transform duration-200 hover:-translate-y-1 hover:-rotate-1 hover:shadow-[4px_4px_0_var(--color-navy)]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[0.85rem] bg-ivory-deep">
        <Portrait
          name={profile.fullName}
          src={profile.portraitPath}
          seed={profile.slug}
          year={profile.graduationYear}
          priority={priority}
          className="transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-2 top-2 rounded-full border-2 border-navy bg-sun px-2 py-0.5 font-display text-[0.7rem] font-bold text-navy">
          ’{String(profile.graduationYear).slice(-2)}
        </span>
        {profile.isDemo && (
          <span className="eyebrow absolute right-2 top-2 rounded-full bg-paper px-2 py-1 text-[0.55rem] text-navy">Demo</span>
        )}
      </div>
      <div className="px-1.5">
        <p className="mt-3 font-display text-[1.1rem] font-bold leading-tight tracking-[-0.02em] text-navy sm:text-[1.2rem]">{profile.fullName}</p>
        <p className="mt-1 line-clamp-1 text-[0.78rem] text-charcoal/70">{profile.departmentName}</p>
        <p className="text-[0.72rem] text-charcoal/55">
          {profile.facultyName} · {profile.admissionYear}–{profile.graduationYear}
        </p>
      </div>
    </Link>
  );
}

export function ProfileGrid({ profiles }: { profiles: PublicProfile[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {profiles.map((profile, i) => (
        <li key={profile.id} className="rise" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
          <ProfileCard profile={profile} priority={i < 4} />
        </li>
      ))}
    </ul>
  );
}
