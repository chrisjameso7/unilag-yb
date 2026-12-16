export function PageHero({
  eyebrow,
  title,
  children,
  dark = true,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <section className={`border-b-2 border-navy ${dark ? "bg-navy text-ivory" : "bg-ivory text-navy"}`}>
      <div className="container-page py-12 md:py-20">
        <p
          className={`inline-flex rounded-full border-2 px-3 py-1 font-display text-[0.8rem] font-bold ${
            dark ? "border-sun bg-sun text-navy" : "border-navy bg-paper text-navy"
          }`}
        >
          {eyebrow}
        </p>
        <h1 className="display mt-5 max-w-[16ch] text-[clamp(2.6rem,9vw,5.5rem)]">{title}</h1>
        {children && <div className={`mt-6 max-w-xl text-[1rem] leading-relaxed ${dark ? "text-ivory/70" : "text-charcoal/70"}`}>{children}</div>}
      </div>
    </section>
  );
}

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="card-pop bg-paper px-6 py-12 text-center">
      <p className="display text-[1.8rem] text-navy">{title}</p>
      {children && <div className="mx-auto mt-3 max-w-sm text-[0.9rem] leading-relaxed text-charcoal/60">{children}</div>}
    </div>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "success" | "error"; children: React.ReactNode }) {
  const styles = {
    info: "border-navy bg-sky/40 text-navy",
    success: "border-navy bg-mint/60 text-navy",
    error: "border-danger bg-danger/[0.06] text-danger",
  }[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-2xl border-2 px-4 py-3 text-[0.875rem] leading-relaxed ${styles}`}>
      {children}
    </div>
  );
}
