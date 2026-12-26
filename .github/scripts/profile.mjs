// Everything on the README that does NOT come from the GitHub API.
// Source: https://sakif16.github.io. Edit here, push, and the panels redraw.

export const USER = "Sakif16";

export const NAME = "Sakib Muhtasim";
export const TAGLINE = "CSE student, BRAC University / Dhaka, Bangladesh";
export const MOTTO = "The missile knows where it is, because it knows where it isn't.";

// Keep lines under ~98 characters so they fit the panel.
export const ABOUT = [
  ["cat about.txt", [
    "Extremely enthusiastic programmer shipping software that solves real world problems.",
    "Active member of BRACU Shikari, BRAC University's Ethical Hacking Division.",
    "Tinkering with robotics and embedded systems to step out into the physical world.",
  ]],
  ["cat focus.txt", ["Agentic A.I."]],
];

export const LINKS = [
  { key: "portfolio", label: "PORTFOLIO" },
  { key: "cv", label: "CV" },
  { key: "linkedin", label: "LINKEDIN" },
  { key: "youtube", label: "YOUTUBE" },
  { key: "x", label: "X" },
];

// Language and star count are fetched live; the two lines are max ~52 characters.
export const PROJECTS = [
  { repo: "Omarchy-Windows-XP-theme", title: "Luna XP for Omarchy",
    lines: ["A Windows XP style desktop for Omarchy Linux:", "Luna taskbar, Start menu, window frames."] },
  { repo: "nobojatra", title: "NoboJatra",
    lines: ["Travel planner: compare routes, estimate fares,", "check live conditions, save repeat journeys."] },
  { repo: "snitch", title: "Snitch",
    lines: ["Verified students review their groupmates, so you", "can pick teammates with your eyes open."] },
  { repo: "Surveillance-UGV-Type-0", title: "Surveillance UGV Type-0",
    lines: ["Low-cost autonomous ground vehicle that patrols,", "detects motion and follows targets."] },
  { repo: "khoroch", title: "Khoroch",
    lines: ["Family expense tracker: join a shared group and", "see everyone's spending month by month."] },
  { repo: "study-buddy", title: "Study Buddy",
    lines: ["Tasks, focus tools and collaboration for", "students, in one study platform."] },
];

// [when, what, detail]; newest first.
export const RECORD = [
  ["ongoing", "Research: intersection control for autonomous vehicles", "Traffic officer gesture recognition and priority rules"],
  ["2025", "1st Runner-up, National Esports SimRacing Championship", "Automobile Association Bangladesh, a member of the FIA"],
  ["2023 - 2024", "UI/UX Analyst, Mindbender's Hub", "Full-time in Dhaka, Apr 2023 to Oct 2024"],
  ["2023", "1st Runner-up, Residential Semester Sports Events RS63", "BRAC University Sports Committee, Savar Campus"],
  ["2023", "11th of 100 drivers, Go-Kart Challenge", "Xtreme Racing"],
];

export const STACK = [
  ["languages", ["Python", "TypeScript", "JavaScript", "C++", "C"]],
  ["web", ["Next.js", "React", "TanStack"]],
  ["data", ["MongoDB", "MySQL", "NeonDB", "Prisma", "Drizzle"]],
  ["ai", ["PyTorch", "TensorFlow", "YOLO26", "Pandas"]],
  ["hardware", ["Arduino", "ESP32", "Unity", "Electron.js"]],
  ["security", ["Burp Suite", "Wireshark", "Nmap", "OSINT", "Pentesting"]],
  ["services", ["Render", "Vercel", "Cloudflare", "Stripe"]],
  ["systems", ["Arch", "Omarchy", "Kali", "Fedora", "Ubuntu", "Windows"]],
];
