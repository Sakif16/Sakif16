// Live data. With GITHUB_TOKEN it uses the GraphQL contribution calendar;
// without one it reads the public contributions page, so it also runs locally.

const TOKEN = process.env.GITHUB_TOKEN;
const DAY = 864e5;
const iso = (d) => new Date(d).toISOString().slice(0, 10);

async function request(url, init = {}, attempt = 1) {
  const headers = { "User-Agent": "profile-readme", ...init.headers };
  if (TOKEN && url.startsWith("https://api.github.com")) headers.Authorization = `Bearer ${TOKEN}`;
  let failure;
  let retryable = true;
  try {
    const r = await fetch(url, { ...init, headers, signal: AbortSignal.timeout(30_000) });
    if (r.ok) return await r.text();
    failure = new Error(`${url} -> ${r.status}`);
    retryable = r.status >= 500 || r.status === 429;
  } catch (e) {
    failure = e;
  }
  if (!retryable || attempt >= 5) throw failure;
  await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
  return request(url, init, attempt + 1);
}

const rest = async (path) => JSON.parse(await request(`https://api.github.com${path}`));

async function yearFromGraphql(user, year) {
  const query = `query($u:String!,$f:DateTime!,$t:DateTime!){user(login:$u){contributionsCollection(from:$f,to:$t){
    contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`;
  const variables = { u: user, f: `${year}-01-01T00:00:00Z`, t: `${year}-12-31T23:59:59Z` };
  const body = JSON.parse(await request("https://api.github.com/graphql", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query, variables }),
  }));
  if (body.errors) throw new Error(`graphql: ${JSON.stringify(body.errors)}`);
  return body.data.user.contributionsCollection.contributionCalendar.weeks
    .flatMap((w) => w.contributionDays)
    .map((d) => [d.date, d.contributionCount]);
}

async function yearFromPage(user, year) {
  const html = await request(`https://github.com/users/${user}/contributions?from=${year}-01-01&to=${year}-12-31`);
  const counts = {};
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g))
    counts[id] = Number(text.match(/^([\d,]+) contribution/)?.[1].replace(/,/g, "") ?? 0);
  const days = [...html.matchAll(/data-date="([^"]+)" id="([^"]+)"/g)].map(([, date, id]) => [date, counts[id] ?? 0]);
  if (!days.length) throw new Error("contributions page layout changed; set GITHUB_TOKEN instead");
  return days;
}

export async function collect(user) {
  const profile = await rest(`/users/${user}`);
  const repos = [];
  for (let page = 1; ; page++) {
    const batch = await rest(`/users/${user}/repos?per_page=100&page=${page}`);
    repos.push(...batch);
    if (batch.length < 100) break;
  }

  const languages = {};
  for (const repo of repos.filter((r) => !r.fork))
    for (const [name, bytes] of Object.entries(await rest(`/repos/${repo.full_name}/languages`)))
      languages[name] = (languages[name] ?? 0) + bytes;

  const today = iso(Date.now());
  const byDate = {};
  const firstYear = new Date(profile.created_at).getUTCFullYear();
  for (let y = firstYear; y <= new Date().getUTCFullYear(); y++)
    for (const [date, n] of await (TOKEN ? yearFromGraphql : yearFromPage)(user, y))
      if (date <= today) byDate[date] = n;

  return {
    today,
    since: profile.created_at,
    followers: profile.followers,
    publicRepos: profile.public_repos,
    stars: repos.reduce((s, r) => s + r.stargazers_count, 0),
    repos: Object.fromEntries(repos.map((r) => [r.name, { stars: r.stargazers_count, language: r.language }])),
    languages,
    days: Object.entries(byDate).sort(([a], [b]) => (a < b ? -1 : 1)).map(([date, n]) => ({ date, n })),
  };
}

export function summarise({ days }) {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.n ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // A zero today does not break the streak: the day is not over yet.
  let current = 0;
  for (let i = days.length - (days.at(-1)?.n ? 1 : 2); i >= 0 && days[i].n; i--) current++;

  const year = days.slice(-365);
  const sum = (list) => list.reduce((s, d) => s + d.n, 0);
  return {
    total: sum(days),
    lastYear: sum(year),
    activeDays: year.filter((d) => d.n).length,
    best: year.reduce((a, b) => (b.n > a.n ? b : a), { n: 0, date: "" }),
    current,
    longest,
  };
}

// 53 Sunday-first columns ending with the current week.
export function calendar({ days, today }) {
  const counts = Object.fromEntries(days.map((d) => [d.date, d.n]));
  const end = Date.parse(today);
  const start = end - (new Date(end).getUTCDay() + 52 * 7) * DAY;
  const cells = [];
  for (let t = start, i = 0; t <= end; t += DAY, i++)
    cells.push({ date: iso(t), n: counts[iso(t)] ?? 0, col: Math.floor(i / 7), row: i % 7 });
  return cells;
}

// The current month and the 11 before it.
export function months({ days, today }) {
  const [y, m] = today.split("-").map(Number);
  return Array.from({ length: 12 }, (_, i) => {
    const key = iso(Date.UTC(y, m - 12 + i, 1)).slice(0, 7);
    return { key, n: days.filter((d) => d.date.startsWith(key)).reduce((s, d) => s + d.n, 0) };
  });
}
