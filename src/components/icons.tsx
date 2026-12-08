export const MOON_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor" /></svg>
);
export const STAR_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z" fill="currentColor" /></svg>
);

export function hue(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}
export const initials = (name: string) => name.replace(/".*?"\s*/g, "").split(" ").map((w) => w[0]).slice(0, 2).join("");

export function Avatar({ id, name, large }: { id: string; name: string; large?: boolean }) {
  return (
    <span className={`avatar${large ? " avatar--lg" : ""}`} style={{ ["--h" as string]: hue(id) }}>{initials(name)}</span>
  );
}
