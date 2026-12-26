// Redraws every SVG in /assets.  Run: node .github/scripts/build.mjs
// GITHUB_TOKEN is optional locally and supplied by the workflow in CI.

import { mkdirSync, writeFileSync } from "node:fs";
import { LINKS, PROJECTS, USER } from "./profile.mjs";
import { collect } from "./github.mjs";
import * as panels from "./panels.mjs";

const data = await collect(USER);
const out = new URL("../../assets/", import.meta.url);
mkdirSync(out, { recursive: true });

for (const [theme, c] of Object.entries(panels.THEMES)) {
  const files = {
    header: panels.header(c),
    about: panels.about(c),
    stats: panels.stats(c, data),
    activity: panels.activity(c, data),
    breakdown: panels.breakdown(c, data),
    record: panels.record(c),
    stack: panels.stack(c),
  };
  for (const l of LINKS) files[`link-${l.key}`] = panels.link(c, l.label);
  for (const p of PROJECTS) files[`project-${p.repo.toLowerCase()}`] = panels.project(c, p, data.repos[p.repo]);
  for (const [name, svg] of Object.entries(files)) writeFileSync(new URL(`${name}-${theme}.svg`, out), svg);
}

console.log(`drew panels for ${data.today}: ${data.days.reduce((s, d) => s + d.n, 0)} contributions, ${data.stars} stars`);
