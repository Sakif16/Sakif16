// SVG templates. Each function returns one complete panel for a theme.

import { readFileSync } from "node:fs";
import { ABOUT, MOTTO, NAME, RECORD, STACK, TAGLINE } from "./profile.mjs";
import { calendar, months, summarise } from "./github.mjs";

export const THEMES = {
  dark: {
    bg: "#0c0709", line: "#3d161b", grid: "#1a0c0f", ink: "#f0d9dc", dim: "#a58a8f",
    fill: "#9b111e", text: "#e0525c", ramp: ["#1e1114", "#4d0e15", "#7d101a", "#b01c28", "#e65a63"],
  },
  light: {
    bg: "#fffbfb", line: "#e5c8cb", grid: "#f8eeef", ink: "#22090d", dim: "#7a565b",
    fill: "#8b0000", text: "#8b0000", ramp: ["#f4e8e9", "#e2a9ad", "#c4565d", "#9a1720", "#5e0000"],
  },
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FONT = readFileSync(new URL("./chakra-petch-700.woff2", import.meta.url)).toString("base64");
const MONO = "ui-monospace,SFMono-Regular,'Cascadia Mono',Menlo,Consolas,'Liberation Mono',monospace";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const num = (n) => n.toLocaleString("en-US");
const shortDate = (d) => (d ? `${MONTHS[+d.slice(5, 7) - 1]} ${+d.slice(8)}` : "");

function text(x, y, size, fill, content, attrs = "") {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${attrs}>${esc(content)}</text>`;
}

// Flat at the baseline, rounded at the data end.
const barUp = (x, y, w, h, fill) => {
  const r = Math.min(3, h);
  return `<path d="M${x} ${y + h}V${y + r}q0 -${r} ${r} -${r}h${w - 2 * r}q${r} 0 ${r} ${r}V${y + h}z" fill="${fill}"/>`;
};
const barRight = (x, y, w, h, fill) => {
  const r = Math.min(3, w);
  return `<path d="M${x} ${y}h${w - r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} -${r} ${r}h-${w - r}z" fill="${fill}"/>`;
};

function svg(w, h, label, body, { display = false, frame = "" } = {}) {
  const face = display
    ? `@font-face{font-family:Chakra;font-weight:700;src:url(data:font/woff2;base64,${FONT}) format("woff2")}
.d{font-family:Chakra,${MONO};font-weight:700}` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${MONO}" role="img" aria-label="${esc(label).replace(/"/g, "&quot;")}">
<style>${face}
.blink{animation:b 1.1s steps(2,start) infinite}@keyframes b{50%{opacity:0}}
.grow{transform-box:fill-box;transform-origin:left;animation:g 1.2s ease both}@keyframes g{from{transform:scaleX(0)}}
.sweep{animation:s 5s linear infinite}@keyframes s{to{transform:rotate(360deg)}}
.blip{animation:p 5s linear infinite}@keyframes p{0%{opacity:1}70%,100%{opacity:.15}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
${frame}
${body}
</svg>
`;
}

// A bordered window with a shell prompt for a title.
function panel(c, h, path, label, body, { note = "", ...opts } = {}) {
  const frame = `<rect x=".5" y=".5" width="879" height="${h - 1}" rx="8" fill="${c.bg}" stroke="${c.line}"/>
<path d="M.5 36.5h879" stroke="${c.line}"/>
<rect x="18" y="14" width="9" height="9" fill="${c.fill}"/>
<text x="38" y="23" font-size="12" fill="${c.dim}">sakib@github:<tspan fill="${c.text}" font-weight="600">~/${path}</tspan></text>
${note ? text(862, 23, 11, c.dim, note, 'text-anchor="end"') : ""}`;
  return svg(880, h, label, body, { ...opts, frame });
}

export function header(c) {
  const cx = 752, cy = 110;
  const grid = [];
  for (let x = 44; x < 880; x += 44) grid.push(`M${x} 1V219`);
  for (let y = 44; y < 220; y += 44) grid.push(`M1 ${y}H879`);
  const blip = (x, y, delay) =>
    `<circle class="blip" style="animation-delay:${delay}s" cx="${cx + x}" cy="${cy + y}" r="3.5" fill="${c.text}"/>`;
  return svg(880, 220, `${NAME}. ${TAGLINE}`, `
<rect x=".5" y=".5" width="879" height="219" rx="8" fill="${c.bg}" stroke="${c.line}"/>
<path d="${grid.join("")}" stroke="${c.grid}"/>
<rect x="1" y="30" width="5" height="160" fill="${c.fill}"/>
${text(40, 62, 13, c.dim, "sakib@github:~$ whoami")}
<text class="d" x="38" y="116" font-size="50" fill="${c.ink}">${esc(NAME)}</text>
<rect class="grow" x="40" y="132" width="120" height="4" fill="${c.fill}"/>
${text(40, 163, 14, c.ink, TAGLINE)}
${text(40, 187, 12, c.dim, MOTTO)}
<g fill="none" stroke="${c.fill}">
<circle cx="${cx}" cy="${cy}" r="78" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="52" opacity=".6"/><circle cx="${cx}" cy="${cy}" r="26" opacity=".6"/>
<path d="M${cx - 88} ${cy}h176M${cx} ${cy - 88}v176" opacity=".6"/></g>
<g class="sweep" style="transform-origin:${cx}px ${cy}px"><path d="M${cx} ${cy}V${cy - 78}A78 78 0 0 0 ${cx - 55.2} ${cy - 55.2}z" fill="${c.fill}" opacity=".35"/><path d="M${cx} ${cy}v-78" stroke="${c.text}" stroke-width="1.5"/></g>
${blip(34, -30, 0.6)}${blip(20, 48, 2.2)}${blip(-44, 14, 3.6)}`, { display: true });
}

export function link(c, label) {
  const w = Math.round(label.length * 8.6 + 34);
  return svg(w, 30, label, `<rect x=".5" y=".5" width="${w - 1}" height="29" rx="4" fill="${c.fill}"/>
${text(w / 2, 19.5, 12, "#ffffff", label, 'text-anchor="middle" font-weight="600" letter-spacing="1"')}`);
}

export function about(c) {
  let y = 66;
  const rows = [];
  for (const [command, lines] of ABOUT) {
    rows.push(`<text x="28" y="${y}" font-size="13" fill="${c.text}">$ <tspan fill="${c.ink}" font-weight="600">${esc(command)}</tspan></text>`);
    for (const line of lines) rows.push(text(28, (y += 23), 13, c.dim, line));
    y += 33;
  }
  rows.push(text(28, y, 13, c.text, "$"), `<rect class="blink" x="44" y="${y - 12}" width="8" height="15" fill="${c.fill}"/>`);
  return panel(c, y + 22, "about", ABOUT.flatMap(([, l]) => l).join(" "), rows.join("\n"));
}

export function stats(c, data) {
  const s = summarise(data);
  const since = new Date(data.since);
  const days = (n) => `${num(n)} ${n === 1 ? "day" : "days"}`;
  const tiles = [
    ["contributions", num(s.total), `since ${MONTHS[since.getUTCMonth()]} ${since.getUTCFullYear()}`],
    ["last 365 days", num(s.lastYear), `${s.activeDays} active days`],
    ["current streak", days(s.current), "in a row"],
    ["longest streak", days(s.longest), "all time"],
    ["stars earned", num(data.stars), "across my repos"],
    ["public repos", num(data.publicRepos), "and counting"],
    ["followers", num(data.followers), "on GitHub"],
    ["busiest day", num(s.best.n), s.best.date ? `contributions, ${shortDate(s.best.date)}` : "contributions"],
  ];
  const body = tiles.map(([label, value, note], i) => {
    const x = 28 + (i % 4) * 212, y = 62 + Math.floor(i / 4) * 104;
    return `<rect x="${x - 10}" y="${y - 4}" width="3" height="76" fill="${c.fill}"/>
${text(x + 4, y + 8, 12, c.dim, label)}
<text class="d" x="${x + 4}" y="${y + 45}" font-size="34" fill="${c.ink}">${value}</text>
${text(x + 4, y + 68, 11, c.dim, note)}`;
  }).join("\n");
  return panel(c, 258, "stats", tiles.map((t) => t.join(" ")).join(", "), body,
    { display: true, note: `updated ${data.today}` });
}

export function activity(c, data) {
  const cells = calendar(data);
  const active = cells.map((d) => d.n).filter(Boolean).sort((a, b) => a - b);
  const cuts = [0.25, 0.5, 0.75].map((q) => active[Math.floor(q * active.length)] ?? 1);
  const level = (n) => (n ? 1 + cuts.filter((v) => n > v).length : 0);
  const X = 60, Y = 74, P = 15;

  const squares = cells.map((d) =>
    `<rect x="${X + d.col * P}" y="${Y + d.row * P}" width="12" height="12" rx="2" fill="${c.ramp[level(d.n)]}"/>`).join("");
  const labels = [];
  let lastCol = -9;
  for (const d of cells)
    if (d.row === 0 && +d.date.slice(8) <= 7 && d.col - lastCol > 2) {
      labels.push(text(X + d.col * P, Y - 10, 11, c.dim, MONTHS[+d.date.slice(5, 7) - 1]));
      lastCol = d.col;
    }
  ["Mon", "Wed", "Fri"].forEach((name, i) => labels.push(text(26, Y + (2 * i + 1) * P + 10, 11, c.dim, name)));

  const ly = Y + 7 * P + 10;
  const key = c.ramp.map((fill, i) => `<rect x="${742 + i * P}" y="${ly}" width="12" height="12" rx="2" fill="${fill}"/>`).join("");
  const total = cells.reduce((sum, d) => sum + d.n, 0);
  return panel(c, 214, "activity", `${total} contributions over the last 53 weeks`,
    `${labels.join("\n")}\n${squares}\n${key}
${text(734, ly + 10, 11, c.dim, "less", 'text-anchor="end"')}${text(825, ly + 10, 11, c.dim, "more")}`,
    { note: `${num(total)} contributions in 53 weeks` });
}

export function breakdown(c, data) {
  const sorted = Object.entries(data.languages).sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((s, [, v]) => s + v, 0) || 1;
  const top = sorted.slice(0, 6);
  const other = sorted.slice(6).reduce((s, [, v]) => s + v, 0);
  if (other) top.push(["Other", other]);
  const max = Math.max(1, ...top.map(([, v]) => v));
  const pct = (v) => (v / total < 0.001 ? "<0.1%" : `${((100 * v) / total).toFixed(1)}%`);
  const langs = top.map(([name, v], i) => {
    const y = 90 + i * 24;
    return `${text(28, y + 10, 12, c.ink, name.length > 12 ? `${name.slice(0, 11)}…` : name)}
${barRight(124, y, Math.max(2, (v / max) * 220), 12, name === "Other" ? c.dim : c.fill)}
${text(124 + Math.max(2, (v / max) * 220) + 8, y + 10, 11, c.dim, pct(v))}`;
  }).join("\n");

  const list = months(data);
  const peak = Math.max(1, ...list.map((m) => m.n));
  const X = 470, base = 232, step = 32;
  const bars = list.map((m, i) => {
    const h = m.n ? Math.max(2, (m.n / peak) * 122) : 0;
    const x = X + i * step, mid = x + 11;
    const labelled = m.n === peak || i === list.length - 1;
    return `${h ? barUp(x, base - h, 22, h, c.fill) : ""}
${labelled ? text(mid, base - h - 7, 11, c.ink, num(m.n), 'text-anchor="middle"') : ""}
${text(mid, base + 17, 11, c.dim, MONTHS[+m.key.slice(5) - 1], 'text-anchor="middle"')}`;
  }).join("\n");

  return panel(c, 268, "breakdown",
    `Languages: ${top.map(([n, v]) => `${n} ${pct(v)}`).join(", ")}. Contributions per month: ${list.map((m) => `${m.key} ${m.n}`).join(", ")}`,
    `${text(28, 66, 12, c.text, "languages, by bytes of code", 'font-weight="600"')}
${langs}
<path d="M438.5 54V250" stroke="${c.line}"/>
${text(X, 66, 12, c.text, "contributions per month", 'font-weight="600"')}
<path d="M${X - 6} ${base + 0.5}H858" stroke="${c.line}"/>
${bars}`);
}

export function project(c, p, live) {
  const meta = [live?.language, live?.stars ? `★ ${live.stars}` : ""].filter(Boolean).join("  ");
  return svg(434, 104, `${p.title}. ${p.lines.join(" ")} ${meta}`, `
<rect x=".5" y=".5" width="433" height="103" rx="8" fill="${c.bg}" stroke="${c.line}"/>
<rect x="1" y="20" width="4" height="64" fill="${c.fill}"/>
${text(22, 34, 15, c.ink, p.title, 'font-weight="700"')}
${text(416, 34, 11, c.text, meta, 'text-anchor="end"')}
${text(22, 62, 12, c.dim, p.lines[0])}
${text(22, 81, 12, c.dim, p.lines[1])}`);
}

export function record(c) {
  const y0 = 66, step = 48;
  const rows = RECORD.map(([when, what, detail], i) => {
    const y = y0 + i * step;
    return `${text(28, y, 12, c.text, when)}
<circle cx="150" cy="${y - 4}" r="4.5" fill="${i ? c.bg : c.fill}" stroke="${c.fill}" stroke-width="2"/>
${text(174, y, 13, c.ink, what, 'font-weight="600"')}
${text(174, y + 19, 12, c.dim, detail)}`;
  }).join("\n");
  return panel(c, y0 + RECORD.length * step - 6, "record", RECORD.map((r) => r.join(": ")).join(". "),
    `<path d="M150 ${y0 - 4}V${y0 - 4 + (RECORD.length - 1) * step}" stroke="${c.line}" stroke-width="2"/>\n${rows}`);
}

export function stack(c) {
  const rows = STACK.map(([group, items], i) => {
    const y = 54 + i * 34;
    let x = 136;
    const chips = items.map((item) => {
      const w = Math.round(item.length * 7.3 + 22);
      const chip = `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w}" height="23" rx="4" fill="none" stroke="${c.line}"/>
${text(x + w / 2, y + 16, 12, c.ink, item, 'text-anchor="middle"')}`;
      x += w + 8;
      return chip;
    }).join("\n");
    return `${text(28, y + 16, 12, c.text, group)}\n${chips}`;
  }).join("\n");
  return panel(c, 54 + STACK.length * 34 + 8, "stack", STACK.map(([g, l]) => `${g}: ${l.join(", ")}`).join(". "), rows);
}
