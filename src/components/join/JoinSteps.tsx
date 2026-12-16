const STEPS = [
  { key: "verify", label: "Verify" },
  { key: "profile", label: "Profile" },
  { key: "preview", label: "Preview" },
  { key: "pay", label: "Pay" },
  { key: "live", label: "Live" },
] as const;

export type JoinStepKey = (typeof STEPS)[number]["key"];

/** Compact progress strip for the join flow — fits a phone screen without scrolling. */
export function JoinSteps({ current, done = [] }: { current: JoinStepKey; done?: JoinStepKey[] }) {
  const index = STEPS.findIndex((s) => s.key === current);
  return (
    <nav aria-label="Join progress" className="border-b-2 border-navy bg-paper">
      <ol className="container-page flex items-center gap-1 py-3 sm:gap-2">
        {STEPS.map((step, i) => {
          const complete = done.includes(step.key) || i < index;
          const isCurrent = i === index;
          return (
            <li key={step.key} className="flex flex-1 items-center gap-1 sm:gap-2" aria-current={isCurrent ? "step" : undefined}>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-navy font-display text-[0.8rem] font-extrabold ${
                  complete ? "bg-green-bright text-white" : isCurrent ? "bg-sun text-navy" : "bg-paper text-navy/45"
                }`}
              >
                {complete ? "✓" : i + 1}
                <span className="sr-only">{complete ? " (done)" : ""}</span>
              </span>
              <span className={`hidden text-[0.78rem] sm:inline ${isCurrent ? "font-display font-bold text-navy" : "text-charcoal/55"}`}>{step.label}</span>
              {isCurrent && <span className="font-display text-[0.78rem] font-bold text-navy sm:hidden">{step.label}</span>}
              {i < STEPS.length - 1 && <span aria-hidden="true" className={`h-0.5 flex-1 rounded-full ${complete ? "bg-navy" : "bg-navy/15"}`} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
