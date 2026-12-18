// Crisp local brand marks & authentic inline SVGs for the 2026 AI Studio Stack

const IMG = (src, alt, bg = "transparent", pad = "0") =>
  `<span class="tool-logo" style="background:${bg};padding:${pad}"><img src="${src}" alt="${alt}" loading="lazy"/></span>`;

const SVG = (paths, color = "#ffffff", bg = "rgba(255,255,255,0.1)", vb = "0 0 24 24") =>
  `<span class="tool-logo" style="background:${bg};color:${color}"><svg viewBox="${vb}" width="14" height="14" fill="currentColor" aria-hidden="true">${paths}</svg></span>`;

const ICONS = {
  // Coding & Autonomous Agents
  codex: SVG(
    `<path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.86-5.84-3.39 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.67zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.4.68zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z"/>`,
    "#ffffff",
    "#10a37f"
  ),
  claude: SVG(
    `<path d="M12 2.2 13.7 8.4l4.8-4.3-2.2 6 6.2-1.1-5.2 3.8 5.8 2.6-6.3.6 3.4 5.4-5.4-3.4-.6 6.3-2.6-5.8-3.8 5.2 1.1-6.2-6 2.2 4.3-4.8L2.2 12l6.2-1.7-4.3-4.8 6 2.2-1.1-6.2 3.8 5.2z"/>`,
    "#fff6ee",
    "#d97757"
  ),
  cursor: SVG(
    `<path d="M12 2 3.5 6.8v10.4L12 22l8.5-4.8V6.8L12 2zm0 2.3 6.2 3.5-6.2 3.6-6.2-3.6L12 4.3zm-6.5 5.4 5.5 3.2v6.4l-5.5-3.1V9.7zm13 0v6.5L13 19.3v-6.4l5.5-3.2z"/>`,
    "#ffffff",
    "#1e293b"
  ),
  antigravity: SVG(
    `<path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z"/>`,
    "#ffffff",
    "linear-gradient(135deg,#4285f4,#9b72cb,#d96570)"
  ),
  openclaw: SVG(
    `<path d="M6.5 4.5C4 7.5 3.5 11.5 5 15c1 2.2 3.2 4 6 4.5-1.6-2-2.2-4.4-1.6-7 .6-2.7 2.2-4.7 4-6.2-1.8-.3-4.5-1-6.9-1.8zm11 0c-2.4.8-5.1 1.5-6.9 1.8 1.8 1.5 3.4 3.5 4 6.2.6 2.6 0 5-1.6 7 2.8-.5 5-2.3 6-4.5 1.5-3.5 1-7.5-1.5-10.5z"/>`,
    "#fff",
    "#ef4444"
  ),
  grok: SVG(
    `<path d="M18.9 4.5 5.1 19.5h2.7L21.6 4.5h-2.7zM6.2 7.2a5.8 5.8 0 1 0 9.6 6.4l-1.9-1.1a3.6 3.6 0 1 1-4.8-4.7l-1.9-1.1a5.7 5.7 0 0 0-1 .5z"/>`,
    "#fff",
    "#18181b"
  ),

  // Browser, QA & Device
  browser: SVG(
    `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 9.5h17M3.5 14.5h17M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
    "#fff",
    "#d97757"
  ),
  qa: SVG(
    `<rect x="3" y="4" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8.5 11 2.3 2.3 4.7-4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    "#042f2e",
    "#45ffac"
  ),
  computeruse: SVG(
    `<rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="m10 8 4.5 2.6-1.8.6-.6 1.8L10 8z"/>`,
    "#fff",
    "#0284c7"
  ),
  ios: SVG(
    `<path d="M16.4 12.6c0-2.1 1.7-3.2 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.7-2.7-.7-1.4 0-2.7.8-3.4 2-1.4 2.5-.4 6.2 1 8.2.7 1 1.5 2.1 2.6 2 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.6 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.2-.8-2.2-3zm-2.1-6.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2z"/>`,
    "#fff",
    "#334155"
  ),
  chrome: SVG(
    `<circle cx="12" cy="12" r="4" fill="#4285f4"/><path d="M12 2a10 10 0 0 1 8.66 5H12a5 5 0 0 0-4.33 2.5L4.7 4.3A10 10 0 0 1 12 2z" fill="#ea4335"/><path d="M3.34 7A10 10 0 0 0 12 22l4.33-7.5A5 5 0 0 1 7.67 14.5L3.34 7z" fill="#34a853"/><path d="M20.66 7H12a5 5 0 0 1 4.33 7.5L12 22a10 10 0 0 0 8.66-15z" fill="#fbbc05"/>`,
    "#fff",
    "#ffffff"
  ),
  agentbrowser: SVG(
    `<rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="7" cy="8" r="1"/><circle cx="10.5" cy="8" r="1"/><path d="M7 14.5h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    "#062235",
    "#38e8ff"
  ),

  // Design, Video & Audio
  hyperframes: SVG(
    `<rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 4v16M16 4v16M3 9h5M16 9h5M3 15h5M16 15h5" stroke="currentColor" stroke-width="1.6"/><polygon points="10.5,9.2 14.5,12 10.5,14.8"/>`,
    "#0b0b0f",
    "#d8ff3e"
  ),
  figma: SVG(
    `<path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5z" fill="#f24e1e"/><path d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2z" fill="#ff7262"/><path d="M12 8.5h3.5a3.25 3.25 0 1 1 0 6.5H12V8.5z" fill="#1abcfe"/><path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5z" fill="#a259ff"/><path d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25z" fill="#0acf83"/>`,
    "#fff",
    "#1e1e24"
  ),
  flora: SVG(
    `<circle cx="12" cy="7" r="3.2"/><circle cx="16.8" cy="10.5" r="3.2"/><circle cx="15" cy="16.2" r="3.2"/><circle cx="9" cy="16.2" r="3.2"/><circle cx="7.2" cy="10.5" r="3.2"/><circle cx="12" cy="12" r="2.2" fill="#0b0b0f"/>`,
    "#f0abfc",
    "#4a044e"
  ),
  riverside: SVG(
    `<path d="M4 10c2-3 4-3 6 0s4 3 6 0 4-3 4 0v6c-2 3-4 3-6 0s-4-3-6 0-4 3-4 0v-6z"/>`,
    "#fff",
    "#7c3aed"
  ),
  elevenlabs: SVG(
    `<rect x="7" y="4" width="3.5" height="16" rx="1"/><rect x="13.5" y="4" width="3.5" height="16" rx="1"/>`,
    "#0b0b0f",
    "#ffffff"
  ),
  suno: SVG(
    `<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M7.5 12c1.5-3 3-3 4.5 0s3 3 4.5 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
    "#fff",
    "#f97316"
  ),
  mobbin: SVG(
    `<path d="M3 17V7l4.5 5L12 7v10M15.5 7h2.8a2.7 2.7 0 0 1 0 5.4h-2.8V7zm0 5.4h3.2a2.3 2.3 0 0 1 0 4.6h-3.2v-4.6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
    "#fff",
    "#18181b"
  ),
  screenstudio: SVG(
    `<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="3.2" fill="#ff4d6d"/>`,
    "#fff",
    "#4f46e5"
  ),
  capcut: SVG(
    `<path d="M4 7.5 19.5 16.5M4 16.5 19.5 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="3.5" y="6" width="8" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
    "#0b0b0f",
    "#ffffff"
  ),

  // Engineering, Cloud & Data
  github: SVG(
    `<path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/>`,
    "#ffffff",
    "#18181b"
  ),
  vercel: SVG(
    `<polygon points="12,4 21,19.5 3,19.5"/>`,
    "#ffffff",
    "#000000"
  ),
  neon: SVG(
    `<path d="M5 18V6h2.8l7.4 8.2V6H18v12h-2.8L7.8 9.8V18H5z"/>`,
    "#052e16",
    "#00e599"
  ),
  supabase: SVG(
    `<path d="M13.5 3 5.2 13.4c-.5.6 0 1.6.8 1.6h5.5l-.9 6 8.2-10.4c.5-.6 0-1.6-.8-1.6h-5.5l1-6z"/>`,
    "#052e16",
    "#3ecf8e"
  ),
  sentry: SVG(
    `<path d="M13.3 4.3a1.5 1.5 0 0 0-2.6 0L3.4 17a1.5 1.5 0 0 0 1.3 2.2h3.7v-2H5.6l5.9-10.2 1.8 3.1a8 8 0 0 1 3.9 6.9v2.2h2.1a1.5 1.5 0 0 0 1.3-2.2L13.3 4.3zm-3.1 8.8A4.8 4.8 0 0 1 13.7 17h-2a2.8 2.8 0 0 0-2.1-2.7l.6-1.2z"/>`,
    "#fff",
    "#362d59"
  ),
  sanity: SVG(
    `<path d="M16.5 8.5c-.4-1.8-2.1-2.8-4.5-2.8-2.6 0-4.4 1.2-4.4 3 0 1.6 1.2 2.4 3.5 2.9l2.1.4c2.8.6 4.4 1.8 4.4 4 0 2.6-2.3 4.3-5.6 4.3-3.5 0-5.7-1.6-6.2-4.2l2.6-.5c.4 1.6 1.6 2.5 3.6 2.5 1.8 0 3-.8 3-2 0-1.1-.8-1.7-2.6-2.1l-2.2-.5c-2.7-.6-4.1-1.9-4.1-4.1 0-2.7 2.3-4.5 5.8-4.5 3.3 0 5.4 1.4 5.9 3.6l-1.3.4z"/>`,
    "#fff",
    "#f03e2f"
  ),
  clerk: SVG(
    `<circle cx="12" cy="12" r="4.2"/><path d="M12 3a9 9 0 1 0 6.4 15.4l-2.1-2.1A6 6 0 1 1 12 6V3z"/>`,
    "#fff",
    "#6c47ff"
  ),
  stripe: SVG(
    `<path d="M11.3 9.2c0-.8.7-1.1 1.7-1.1 1.5 0 3.3.5 4.8 1.3V5.1C16.2 4.4 14.6 4 13 4c-3.9 0-6.5 2-6.5 5.4 0 5.2 7.2 4.4 7.2 6.6 0 .9-.8 1.2-1.9 1.2-1.7 0-3.8-.7-5.5-1.7v4.4c1.9.8 3.8 1.2 5.5 1.2 4 0 6.7-2 6.7-5.4 0-5.6-7.2-4.6-7.2-6.5z"/>`,
    "#fff",
    "#635bff"
  ),
  launchdarkly: SVG(
    `<path d="M6 17.5 17.5 6M10 6h7.5v7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="17" r="2.2"/>`,
    "#fff",
    "#3b82f6"
  ),
  jam: SVG(
    `<path d="M8 6h8v7a4 4 0 0 1-8 0V6z"/><rect x="7" y="4" width="10" height="2.4" rx="1"/>`,
    "#fff",
    "#ec4899"
  ),
  railway: SVG(
    `<path d="M4.5 14.5h15v2.2h-15zM6 12c.8-4 4-6.5 8.5-6.5 2.4 0 4.3.7 5.2 1.8-.8 2.8-3 4.7-6.2 4.7H6z"/>`,
    "#fff",
    "#18181b"
  ),
  metabase: SVG(
    `<circle cx="7" cy="16" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="17" cy="8" r="1.8"/><circle cx="7" cy="11" r="1.4" opacity=".6"/><circle cx="12" cy="16.5" r="1.4" opacity=".6"/><circle cx="17" cy="13" r="1.4" opacity=".6"/>`,
    "#fff",
    "#509ee3"
  ),

  // Product, Comms & Life
  chatprd: IMG("./assets/logos/chatprd.svg", "ChatPRD", "linear-gradient(135deg,#7c3aed,#ec4899)", "3px"),
  cxo: IMG("./assets/logos/cxo.svg", "CXO.dev", "transparent"),
  linear: IMG("./assets/logos/linear.svg", "Linear", "#1e1b4b"),
  notion: IMG("./assets/logos/notion.png", "Notion", "#ffffff"),
  slack: SVG(
    `<path d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5z" fill="#e01e5a"/><path d="M9 6a2 2 0 1 1 2-2v2H9zm0 1a2 2 0 1 1 0 4H4a2 2 0 1 1 0-4h5z" fill="#36c5f0"/><path d="M18 9a2 2 0 1 1 2 2h-2V9zm-1 0a2 2 0 1 1-4 0V4a2 2 0 1 1 4 0v5z" fill="#2eb67d"/><path d="M15 18a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5z" fill="#ecb22e"/>`,
    "#fff",
    "#23192d"
  ),
  relay: SVG(
    `<path d="M5 12h11M12 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    "#042f2e",
    "#2dd4bf"
  ),
  granola: IMG("./assets/logos/granola.png", "Granola", "#ffffff"),
  heymarvin: SVG(
    `<path d="M4.5 17.5V6.5l4 5.5 3.5-5.5 3.5 5.5 4-5.5v11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`,
    "#fff",
    "#f59e0b"
  ),
  attio: SVG(
    `<path d="M12 4.5 4.8 19h3.4l1.5-3.2h4.6l1.5 3.2h3.4L12 4.5zm-1.1 8.6L12 10.6l1.1 2.5h-2.2z"/>`,
    "#0b0b0f",
    "#ffffff"
  ),
  kit: SVG(
    `<path d="M6.5 5v14M17 5l-7 7 7.5 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    "#fff",
    "#fb6970"
  ),
  x: SVG(
    `<path d="M17.5 4h2.8l-6.1 7 7.2 9h-5.6l-4.4-5.7L6.4 20H3.6l6.5-7.4L3.2 4H9l4 5.2L17.5 4zm-1 14.3h1.5L8.2 5.6H6.6l9.9 12.7z"/>`,
    "#ffffff",
    "#000000"
  ),
  gdrive: SVG(
    `<path d="M8.5 3.5h7l5.8 10h-7L8.5 3.5z" fill="#fbbc05"/><path d="M2.7 13.5 8.5 3.5 12 9.5l-5.8 10-3.5-6z" fill="#34a853"/><path d="M6.2 19.5h11.6l3.5-6H9.7l-3.5 6z" fill="#4285f4"/>`,
    "#fff",
    "#ffffff"
  ),
  family: SVG(
    `<path d="M3.5 11.5 12 4.5l8.5 7M6 10v9h12v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 19v-5h4v5" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
    "#fff",
    "#e11d48"
  ),
};

const TOOL_TO_ICONS = {
  "Codex": ["codex"],
  "Claude Code": ["claude"],
  "Cursor": ["cursor"],
  "Antigravity": ["antigravity"],
  "OpenClaw": ["openclaw"],
  "Grokbot": ["grok"],
  "Claude Browser": ["browser"],
  "QA Harness": ["qa"],
  "Computer Use": ["computeruse"],
  "iOS Simulator": ["ios"],
  "Chrome DevTools": ["chrome"],
  "Agent Browser": ["agentbrowser"],
  "HyperFrames": ["hyperframes"],
  "Figma": ["figma"],
  "Flora": ["flora"],
  "Riverside": ["riverside"],
  "ElevenLabs": ["elevenlabs"],
  "Suno": ["suno"],
  "Mobbin": ["mobbin"],
  "Screen Studio": ["screenstudio"],
  "CapCut": ["capcut"],
  "GitHub": ["github"],
  "Vercel": ["vercel"],
  "Neon": ["neon"],
  "Supabase": ["supabase"],
  "Sentry": ["sentry"],
  "Sanity": ["sanity"],
  "Clerk": ["clerk"],
  "Stripe": ["stripe"],
  "LaunchDarkly": ["launchdarkly"],
  "Jam": ["jam"],
  "Railway": ["railway"],
  "Metabase": ["metabase"],
  "ChatPRD": ["chatprd"],
  "CXO.dev": ["cxo"],
  "Linear": ["linear"],
  "Notion": ["notion"],
  "Slack": ["slack"],
  "Relay": ["relay"],
  "Granola": ["granola"],
  "HeyMarvin": ["heymarvin"],
  "Attio": ["attio"],
  "Kit": ["kit"],
  "X": ["x"],
  "Google Drive": ["gdrive"],
  "Family Library": ["family"],
};

export function renderToolLogos(toolName) {
  const keys = TOOL_TO_ICONS[toolName] || [];
  if (!keys.length) return "";
  return `<span class="tool-logo-group">${keys.map((k) => ICONS[k] || "").join("")}</span>`;
}

export function renderProviderLogo(provider) {
  const p = (provider || "").toLowerCase();
  if (p.includes("openai")) return ICONS.codex;
  if (p.includes("anthropic")) return ICONS.claude;
  if (p.includes("google")) return ICONS.antigravity;
  return "";
}
