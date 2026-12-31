#!/usr/bin/env node
/**
 * Generates the hand-crafted SVG assets used by README.md.
 *
 * Usage:  node scripts/build-assets.mjs
 * Output: assets/banner.svg, assets/footer.svg, assets/projects/*.svg
 *
 * Edit the projects below, re-run, commit. No dependencies, no network.
 * NOTE: Placeholders are intentional where project details were not provided.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const projectsDir = path.join(root, 'assets', 'projects');
fs.mkdirSync(projectsDir, { recursive: true });

const MONO = `'JetBrains Mono','Fira Code','SFMono-Regular',Consolas,monospace`;
const SANS = `'Inter','Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function wrap(text, max) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if (!line) line = w;
    else if ((line + ' ' + w).length <= max) line += ' ' + w;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  return lines;
}

/* ------------------------------------------------------------------ */
/* Projects (single source of truth for cards)                         */
/* ------------------------------------------------------------------ */
const projects = [
  {
    file: 'tuck.svg',
    title: 'Tuck',
    kicker: 'FEATURED PROJECT',
    status: 'ACTIVE · v0.8.4',
    statusColor: '#34D399',
    accent: ['#8B5CF6', '#22D3EE'],
    description: 'A 4-agent coded-session hub for OpenCode, Claude Code, Codex & Antigravity. Lives in your screen notch and mirrors live sessions to Android.',
    stack: ['Rust', 'Tauri', 'TypeScript', 'Kotlin', 'Android'],
    link: 'github.com/Pathan623/tuck',
  },
  {
    file: 'nidms.svg',
    title: 'Network Intrusion Detection & Monitoring System',
    kicker: 'SECURITY DASHBOARD',
    status: 'IN DEVELOPMENT',
    statusColor: '#FBBF24',
    accent: ['#8B5CF6', '#A855F7'],
    description: 'Web-based dashboard for monitoring network traffic, suspicious activity and security alerts. First working implementation — live capture is still to be verified.',
    stack: ['Web dashboard', 'Stack: add details'],
    link: 'repo not published yet',
  },
  {
    file: 'qr-menu-app.svg',
    title: 'QR Menu App',
    kicker: 'FULL-STACK · LIVE',
    status: 'LIVE DEMO',
    statusColor: '#22D3EE',
    accent: ['#22D3EE', '#3B82F6'],
    description: 'QR-powered restaurant menu with customer ordering, kitchen dashboard and billing — built with a Supabase backend and Razorpay payment hooks.',
    stack: ['React', 'Vite', 'JavaScript', 'Supabase', 'Razorpay'],
    link: 'qr-menu-app-plum.vercel.app',
  },
  {
    file: 'aura-salon.svg',
    title: 'Aura Salon & Studio',
    kicker: 'MANAGEMENT DASHBOARD',
    status: 'LIVE DEMO',
    statusColor: '#22D3EE',
    accent: ['#22D3EE', '#8B5CF6'],
    description: 'Salon management software for billing, customers, inventory, staff, payroll and reports — interactive frontend demo using mock data.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Recharts'],
    link: 'blonde-omega.vercel.app',
  },
  {
    file: 'voice-control.svg',
    title: 'Voice Control Assistant',
    kicker: 'AI · PYTHON',
    status: 'STUDENT PROJECT',
    statusColor: '#A78BFA',
    accent: ['#8B5CF6', '#22D3EE'],
    description: 'Flask-powered desktop voice assistant with a "Jarvis" wake word, speech recognition, spoken replies, Gemini responses and Windows controls.',
    stack: ['Python', 'Flask', 'Gemini API', 'gTTS'],
    link: 'github.com/Pathan623/voice-control-saad-',
  },
  {
    file: 'ai-chatbot.svg',
    title: 'AI Chatbot',
    kicker: 'MORE PROJECT',
    status: 'DETAILS SOON',
    statusColor: '#94A3B8',
    accent: ['#64748B', '#8B5CF6'],
    description: 'An AI chatbot project. Full write-up, technology stack, repository link and demo are to be added.',
    stack: ['Stack: add details'],
    link: 'links coming soon',
  },
  {
    file: 'smart-energy.svg',
    title: 'Smart Energy Monitoring System',
    kicker: 'MORE PROJECT',
    status: 'DETAILS SOON',
    statusColor: '#94A3B8',
    accent: ['#64748B', '#22D3EE'],
    description: 'A smart energy monitoring project. Full write-up, technology stack, repository link and demo are to be added.',
    stack: ['Stack: add details'],
    link: 'links coming soon',
  },
];

/* ------------------------------------------------------------------ */
/* Project cards                                                       */
/* ------------------------------------------------------------------ */
function chip(text, x, y) {
  const w = Math.round(text.length * 7.7 + 26);
  return {
    w,
    svg:
      `<rect x="${x}" y="${y}" width="${w}" height="30" rx="8" fill="#0B1220" stroke="#1F2937"/>` +
      `<text x="${x + 13}" y="${y + 20}" font-family="${MONO}" font-size="13" fill="#CBD5E1">${esc(text)}</text>`,
  };
}

function cardSvg(p, i) {
  const num = String(i + 1).padStart(2, '0');
  const W = 1200, H = 282;
  const lines = wrap(p.description, 96);
  if (lines.length > 2) throw new Error(`${p.file}: description wraps to ${lines.length} lines (max 2): ${JSON.stringify(lines)}`);

  const titleSize = p.title.length > 34 ? 32 : p.title.length > 26 ? 36 : 40;
  const statusW = Math.ceil(p.status.length * 7.4 + 46);
  const statusX = W - 52 - statusW;

  let chipsSvg = '';
  let cx = 52;
  for (const s of p.stack.slice(0, 5)) {
    const c = chip(s, cx, 208);
    chipsSvg += c.svg;
    cx += c.w + 8;
  }

  const descSvg = lines.map((line, idx) => `<text x="52" y="${150 + idx * 26}" font-family="${SANS}" font-size="18" fill="#94A3B8">${esc(line)}</text>`).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" role="img" aria-labelledby="title-${i} desc-${i}">
  <title id="title-${i}">${esc(p.title)} — ${esc(p.status)}</title>
  <desc id="desc-${i}">${esc(p.description)} Stack: ${esc(p.stack.join(', '))}. ${esc(p.link)}</desc>
  <defs>
    <linearGradient id="bg-${i}" x1="0" y1="0" x2="${W}" y2="${H}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#0D1117"/>
      <stop offset="1" stop-color="#0A0E16"/>
    </linearGradient>
    <radialGradient id="glow-${i}" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1120 10) rotate(140) scale(430 320)">
      <stop offset="0" stop-color="${p.accent[0]}" stop-opacity="0.16"/>
      <stop offset="1" stop-color="${p.accent[0]}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent-${i}" x1="0" y1="34" x2="0" y2="248" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${p.accent[0]}"/>
      <stop offset="1" stop-color="${p.accent[1]}"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="22" fill="url(#bg-${i})"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="22" fill="url(#glow-${i})"/>
  <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="22" stroke="#1F2937" stroke-width="1.5"/>
  <rect x="6" y="34" width="4" height="214" rx="2" fill="url(#accent-${i})"/>
  <text x="52" y="52" font-family="${MONO}" font-size="12" letter-spacing="2.2" fill="${p.accent[0]}">${num} / ${esc(p.kicker)}</text>
  <rect x="${statusX}" y="29" width="${statusW}" height="28" rx="14" fill="${p.statusColor}" fill-opacity="0.10" stroke="${p.statusColor}" stroke-opacity="0.35"/>
  <circle cx="${statusX + 16}" cy="43" r="3.5" fill="${p.statusColor}"/>
  <text x="${statusX + 27}" y="47.5" font-family="${MONO}" font-size="11.5" letter-spacing="1" fill="${p.statusColor}">${esc(p.status)}</text>
  <text x="52" y="112" font-family="${SANS}" font-size="${titleSize}" font-weight="800" letter-spacing="-0.8" fill="#F8FAFC">${esc(p.title)}</text>
  ${descSvg}
  ${chipsSvg}
  <text x="1148" y="228" text-anchor="end" font-family="${MONO}" font-size="13" fill="${p.link.includes('soon') || p.link.includes('not published') ? '#64748B' : '#A5B4FC'}">${esc(p.link)} →</text>
</svg>
`;
}

/* ------------------------------------------------------------------ */
/* Banner                                                              */
/* ------------------------------------------------------------------ */
const bannerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="320" viewBox="0 0 1280 320" fill="none" role="img" aria-labelledby="banner-title banner-desc">
  <title id="banner-title">Mohammad Saad Khan Pathan — Full-Stack Developer</title>
  <desc id="banner-desc">Profile banner for Mohammad Saad Khan Pathan, a full-stack developer from Chandrapur, India, focused on AI, security and web projects.</desc>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1280" y2="320" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#0A0D14"/>
      <stop offset="0.55" stop-color="#0D1117"/>
      <stop offset="1" stop-color="#0B0F1A"/>
    </linearGradient>
    <radialGradient id="glowA" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1160 20) rotate(130) scale(430 330)">
      <stop offset="0" stop-color="#8B5CF6" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#8B5CF6" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(720 330) rotate(-55) scale(420 300)">
      <stop offset="0" stop-color="#22D3EE" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#22D3EE" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="nameGrad" x1="64" y1="80" x2="640" y2="210" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="0.65" stop-color="#E9E3FF"/>
      <stop offset="1" stop-color="#A5B4FC"/>
    </linearGradient>
    <linearGradient id="edge" x1="0" y1="0" x2="0" y2="320" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#8B5CF6"/>
      <stop offset="1" stop-color="#22D3EE"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" stroke="#1E293B" stroke-opacity="0.4" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1280" height="320" rx="26" fill="url(#bg)"/>
  <rect width="1280" height="320" rx="26" fill="url(#grid)"/>
  <rect width="1280" height="320" rx="26" fill="url(#glowA)"/>
  <rect width="1280" height="320" rx="26" fill="url(#glowB)"/>
  <rect x="1" y="1" width="1278" height="318" rx="25" stroke="#1F2937" stroke-width="1.5"/>
  <rect x="8" y="56" width="4" height="210" rx="2" fill="url(#edge)"/>
  <g opacity="0.5">
    <path d="M18 18H38M18 18V38" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round"/>
    <path d="M1262 302H1242M1262 302V282" stroke="#22D3EE" stroke-width="2" stroke-linecap="round"/>
  </g>

  <!-- left: identity -->
  <rect x="64" y="46" width="306" height="32" rx="16" fill="#0B1220" stroke="#243044"/>
  <circle cx="83" cy="62" r="4" fill="#22D3EE"/>
  <text x="97" y="66.5" font-family="${MONO}" font-size="11.5" letter-spacing="1.6" fill="#94A3B8">STUDENT · DEVELOPER · BUILDER</text>

  <text x="64" y="136" font-family="${SANS}" font-size="62" font-weight="800" letter-spacing="-1.8" fill="url(#nameGrad)">MOHAMMAD SAAD</text>
  <text x="64" y="202" font-family="${SANS}" font-size="62" font-weight="800" letter-spacing="-1.8" fill="url(#nameGrad)">KHAN PATHAN</text>
  <text x="66" y="242" font-family="${SANS}" font-size="19" font-weight="500" fill="#CBD5E1">Full-Stack Developer  ·  AI &amp; Security Projects</text>
  <text x="66" y="280" font-family="${MONO}" font-size="13.5" fill="#64748B">@Pathan623   /   Chandrapur, India   /   github.com/Pathan623</text>

  <!-- right: terminal card -->
  <rect x="800" y="44" width="420" height="232" rx="16" fill="#080B12" stroke="#1F2937" stroke-width="1.5"/>
  <circle cx="826" cy="67" r="5" fill="#FF5F56"/>
  <circle cx="845" cy="67" r="5" fill="#FFBD2E"/>
  <circle cx="864" cy="67" r="5" fill="#27C93F"/>
  <text x="890" y="71.5" font-family="${MONO}" font-size="12" fill="#64748B">profile.ts</text>
  <path d="M800 86H1220" stroke="#1F2937"/>
  <g font-family="${MONO}" font-size="14.5">
    <text x="824" y="112" fill="#C084FC">const <tspan fill="#22D3EE">saad</tspan><tspan fill="#94A3B8"> = {</tspan></text>
    <text x="824" y="135"><tspan fill="#94A3B8">  role: </tspan><tspan fill="#86EFAC">"Full-Stack Developer"</tspan><tspan fill="#94A3B8">,</tspan></text>
    <text x="824" y="158"><tspan fill="#94A3B8">  stack: </tspan><tspan fill="#FDE68A">["Python", "React", "Rust"]</tspan><tspan fill="#94A3B8">,</tspan></text>
    <text x="824" y="181"><tspan fill="#94A3B8">  focus: </tspan><tspan fill="#86EFAC">["AI", "Security", "Web"]</tspan><tspan fill="#94A3B8">,</tspan></text>
    <text x="824" y="204"><tspan fill="#94A3B8">  building: </tspan><tspan fill="#86EFAC">"Tuck"</tspan><tspan fill="#94A3B8">,</tspan></text>
    <text x="824" y="227"><tspan fill="#94A3B8">  location: </tspan><tspan fill="#86EFAC">"Chandrapur, India"</tspan></text>
    <text x="824" y="250" fill="#94A3B8">};</text>
    <rect x="850" y="240" width="8" height="13" rx="1" fill="#22D3EE">
      <animate attributeName="opacity" values="1;1;0;0;1" dur="1.4s" repeatCount="indefinite"/>
    </rect>
  </g>
</svg>
`;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */
const footerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="160" viewBox="0 0 1280 160" fill="none" role="img" aria-labelledby="footer-title">
  <title id="footer-title">Let's build something meaningful — Mohammad Saad Khan Pathan</title>
  <defs>
    <linearGradient id="fbg" x1="0" y1="0" x2="1280" y2="160" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#0D1117"/>
      <stop offset="1" stop-color="#0A0D14"/>
    </linearGradient>
    <linearGradient id="fline" x1="0" y1="0" x2="1280" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#8B5CF6" stop-opacity="0"/>
      <stop offset="0.3" stop-color="#8B5CF6"/>
      <stop offset="0.7" stop-color="#22D3EE"/>
      <stop offset="1" stop-color="#22D3EE" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="fglow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1180 20) rotate(140) scale(360 240)">
      <stop offset="0" stop-color="#8B5CF6" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#8B5CF6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="160" rx="22" fill="url(#fbg)"/>
  <rect width="1280" height="160" rx="22" fill="url(#fglow)"/>
  <rect x="1" y="1" width="1278" height="158" rx="21" stroke="#1F2937" stroke-width="1.5"/>
  <rect x="40" y="0" width="1200" height="2" fill="url(#fline)"/>
  <text x="64" y="52" font-family="${MONO}" font-size="12" letter-spacing="2.2" fill="#8B5CF6">// LET'S CONNECT</text>
  <text x="64" y="96" font-family="${SANS}" font-size="30" font-weight="700" letter-spacing="-0.5" fill="#F8FAFC">Let's build something meaningful.</text>
  <text x="64" y="130" font-family="${MONO}" font-size="12" fill="#475569">Designed &amp; built by Mohammad Saad Khan Pathan</text>
  <text x="1216" y="78" text-anchor="end" font-family="${MONO}" font-size="13.5" fill="#94A3B8">msaadkhanpathan0786@gmail.com</text>
  <text x="1216" y="104" text-anchor="end" font-family="${MONO}" font-size="13.5" fill="#A5B4FC">github.com/Pathan623</text>
</svg>
`;

/* ------------------------------------------------------------------ */
/* Write files                                                         */
/* ------------------------------------------------------------------ */
fs.writeFileSync(path.join(root, 'assets', 'banner.svg'), bannerSvg);
fs.writeFileSync(path.join(root, 'assets', 'footer.svg'), footerSvg);
for (let i = 0; i < projects.length; i++) {
  fs.writeFileSync(path.join(projectsDir, projects[i].file), cardSvg(projects[i], i));
}
console.log(`Wrote banner.svg, footer.svg and ${projects.length} project cards.`);
