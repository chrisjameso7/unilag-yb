export function formatNaira(kobo: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
    currencyDisplay: "narrowSymbol",
  }).format(kobo / 100);
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "UY";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function academicRange(admissionYear: number, graduationYear: number): string {
  return `${admissionYear}–${graduationYear}`;
}

/** Deterministic plate palette so a person's card looks the same on every visit. */
export function platePalette(seed: string): { from: string; via: string; to: string; ink: string } {
  // Campus Colour plates: flat, bright, ink lettering.
  const palettes = [
    { from: "#ffd23f", via: "#ffd23f", to: "#ffc61a", ink: "#121212" },
    { from: "#ff8fb1", via: "#ff8fb1", to: "#ff7aa3", ink: "#121212" },
    { from: "#9fc3ff", via: "#9fc3ff", to: "#8ab6ff", ink: "#121212" },
    { from: "#9be0bf", via: "#9be0bf", to: "#86d8b1", ink: "#121212" },
    { from: "#ffb38a", via: "#ffb38a", to: "#ffa476", ink: "#121212" },
    { from: "#c9b6ff", via: "#c9b6ff", to: "#bba4ff", ink: "#121212" },
  ];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
  return palettes[hash % palettes.length];
}

export function pluralise(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : (plural ?? `${singular}s`);
}

export function classLabel(year: number): string {
  return `Class of ${year}`;
}
