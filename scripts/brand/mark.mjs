// Production mark: an isometric tile with a bold D, raised on a two-tone edge, over its dotted twin.
// Colours come in as names so one geometry serves the site (CSS variables) and static files.
export const DEPTH = 3;
const M = (y) => `matrix(0.883 0.51 -0.883 0.51 32 ${y})`;
const TOP = 11, TWIN = 28;
const TILE = `<rect width="24" height="24" rx="4.5"/>`;
const D = `M5.2 5h6.6a7 7 0 0 1 0 14H5.2z M8.9 8.5h2.8a3.5 3.5 0 0 1 0 7H8.9z`;

/** c: { ink, fg, left, right, dash } (any CSS colour); twin: draw the dotted twin. */
export function mark(c, { twin = true, id = "m" } = {}) {
  const steps = DEPTH * 2;
  const edge = [...Array(steps)].map((_, i) => `<g transform="translate(0 ${(((steps - i) * DEPTH) / steps).toFixed(2)}) ${M(TOP)}" fill="url(#${id}e)">${TILE}</g>`).join("");
  const dots = twin
    ? `<g transform="${M(TWIN)}"><rect x="0.6" y="0.6" width="22.8" height="22.8" rx="4.2" fill="none" stroke="${c.dash}" stroke-width="1.3" stroke-dasharray="1.6 2.2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></g>`
    : "";
  return (
    `<defs><linearGradient id="${id}e" x1="10" x2="54" gradientUnits="userSpaceOnUse">` +
    `<stop offset=".5" stop-color="${c.left}"/><stop offset=".5" stop-color="${c.right}"/></linearGradient></defs>` +
    dots + edge +
    `<g transform="${M(TOP)}"><rect width="24" height="24" rx="4.5" fill="${c.ink}"/><path fill-rule="evenodd" fill="${c.fg}" d="${D}"/></g>`
  );
}
export const light = { ink: "#1b1b1a", fg: "#f5f5f3", left: "#3d3d3a", right: "#6c6c66", dash: "#8f8f8a" };
export const dark = { ink: "#efefeb", fg: "#141415", left: "#8e8e89", right: "#c3c3be", dash: "#74747a" };
export const svg = (inner, viewBox = "0 0 64 64") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${inner}</svg>`;
