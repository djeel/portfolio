export interface Decision { title: string; detail: string }
export interface Project {
  slug: string; number: string; title: string; tagline: string
  category: string; year: string; role: string; color: string
  textColor: string; description: string; context: string
  challenge: string; decisions?: Decision[]; stack: string[]
  results: string; learnings: string[]; coverImage?: string; url?: string
  archived?: boolean
}

export const projects: Project[] = [
  {
    slug: 'murmur', coverImage: '/work/murmur-cover.png', number: '01', title: 'Murmur',
    tagline: 'A voice-first communication platform, built from scratch.',
    category: 'App · Product · Infrastructure', year: '2024–2026',
    role: 'Design · Development · Architecture',
    color: '#111111', textColor: '#F7F6F3',
    description: 'A full-featured communication platform: voice channels with screen sharing, text chat, DMs with end-to-end encryption, a bot API, and a complete production infrastructure.',
    context: 'Discord is the reference for community communication. But building something similar — from scratch, alone — is the best way to understand what makes a real-time platform actually work. Murmur started as an experiment and became a production-ready product.',
    challenge: 'Real-time voice is hard. WebRTC signaling needs to be fast and reliable. Managing concurrent WebSocket connections for chat while handling voice routing is a different problem than building a typical web app. Add auth, file storage, friends, multilingual UI, and E2EE for DMs — and the scope becomes significant.',
    decisions: [
      { title: 'Rust for the backend', detail: 'Axum + Tokio handles WebSocket signaling and the HTTP API. Performance-critical, memory-safe. The compiler forces you to think through failure modes before they reach production.' },
      { title: 'SolidJS for the frontend', detail: 'Fine-grained reactivity means the UI updates surgically — no virtual DOM overhead. Better for real-time dashboards, voice status, and live channel lists.' },
      { title: 'PostgreSQL + Redis', detail: 'Relational data for persistence, Redis for pub/sub and real-time event routing across instances.' },
      { title: 'WebRTC for voice', detail: 'Browser-native peer-to-peer mesh. Screen sharing included. No relay server needed for small rooms.' },
      { title: 'E2EE for direct messages', detail: 'Web Crypto API + TweetNaCl. Privacy by default. The server never sees plaintext DM content.' },
    ],
    stack: ['SolidJS', 'TypeScript', 'UnoCSS', 'Vite', 'Rust', 'Axum', 'Tokio', 'SQLx', 'PostgreSQL', 'Redis', 'WebRTC', 'Docker', 'Nginx', 'Prometheus', 'Grafana'],
    results: 'Production-ready: deployable in one command via Docker Compose, monitored with Prometheus + Grafana + Uptime Kuma, load-tested with autocannon and k6. CI/CD via GitHub Actions → GHCR → self-hosted runner → VPS.',
    learnings: [
      'Real-time systems force you to think about failure modes you would never consider in a CRUD app.',
      "Observability is not optional for production. If you can't measure it, you can't improve it.",
      "Rust's strict compiler is the point — it catches a class of bugs before they reach production.",
      'Building at this scope solo requires ruthless scope management and the discipline to ship something imperfect.',
    ],
    url: 'https://murmur.pm',
  },
  {
    slug: 'loud', number: '02', title: 'Loud',
    tagline: 'Live streaming with sub-second delay, built as a Murmur offshoot.',
    category: 'Live · Streaming · Real-time', year: '2026',
    role: 'Design · Development · Architecture',
    color: '#851BFF', textColor: '#F7F6F3',
    description: 'A Twitch-style live platform run as a Murmur sub-brand: go live in one click, reach viewers in under a second from lens to screen, save the best moment as a clip with one tap, and restream to several platforms at once.',
    context: 'I built Murmur around voice rooms and kept wondering what live video would look like with the same obsession for latency and fairness. Loud is that answer: an SFU-based streaming product where small channels get a fair shot at discovery and moderators carry their tools with them instead of staying chained to a dashboard.',
    challenge: 'Sub-second live video plays by different rules than voice chat. Each extra hop adds delay, transcoding burns money, and discovery usually rewards whoever is already big. I kept the path short with WebRTC through a LiveKit SFU and no HLS detour, set the creator split at 95/5, and designed moderation to work from a phone in a pocket.',
    decisions: [
      { title: 'LiveKit SFU for sub-second video', detail: 'WebRTC from end to end through a selective forwarding unit. No transmuxing to HLS, no ten-second buffer. What the camera captures lands on screens in under a second.' },
      { title: 'Discovery that ignores size', detail: 'Ranking mixes watch time, chat life, and novelty instead of raw follower counts, so a first stream can surface next to an established one. New channels get a real slot instead of a footnote.' },
      { title: 'Moderation that travels', detail: 'Timeouts, bans, and slow mode run from a compact mobile view with the same audit trail as desktop. A mod at an event can act in seconds without finding a laptop.' },
      { title: 'One-tap clips and multistream', detail: 'Viewers freeze a moment into a shareable clip with one tap, while creators push the same feed to several platforms at once. Both ride the same pipeline, so neither adds delay to the main room.' },
    ],
    stack: ['Rust', 'Axum', 'SQLx', 'PostgreSQL', 'Redis', 'LiveKit', 'WebRTC', 'React', 'TypeScript', 'Vite'],
    results: 'Working build in 2026: sub-second playback on real networks, one-tap clipping, multistream out, and the 95/5 split enforced where payouts happen rather than promised in a blog post.',
    learnings: [
      'Latency is a feature list of its own: every proxy and buffer you remove matters more than any player skin.',
      'Fairness needs mechanics, not slogans. Discovery only changes when the ranking formula does.',
    ],
  },

  {
    slug: 'gangui', coverImage: '/work/gangui-cover.png', number: '03', title: 'Gangui Network',
    tagline: 'The website of a Minecraft community, rebuilt as a modern product.',
    category: 'Community · Web', year: '2023–2026',
    role: 'Design · Development', color: '#1B3D2A', textColor: '#F7F6F3',
    description: 'I rebuilt the Gangui Network site from scratch with Next.js 16 and React 19: bilingual FR/EN pages, member login, animated sections, and a 3D skin viewer that renders player skins directly in the browser.',
    context: 'Gangui Network is a live Minecraft community with its own identity and real players checking the site every week. The old pages no longer matched that energy, so I started over on a clean base: App Router, Tailwind v4 design tokens, and two languages from the first commit.',
    challenge: 'A community site speaks to two crowds at once. Newcomers need to grasp the server in under a minute, while regulars come back for news, rules, and events. I had to serve both without slowing first paint or falling back on generic gaming tropes.',
    decisions: [
      { title: 'Next.js 16 App Router', detail: 'Server components carry the static pages while interactive parts stay in client islands. Auth runs through next-auth, data access hides behind server actions, and vitest covers the logic that tends to break quietly.' },
      { title: 'Bilingual FR/EN with next-intl', detail: 'Every route exists in French and English with shared layouts and locale-aware metadata. Translating as I built kept both versions honest instead of letting one rot.' },
      { title: '3D skin viewer with skinview3d', detail: 'Players can inspect skins in the browser with rotate and zoom, rendered on canvas at a smooth frame rate. It gives the site a toy-like moment that fits a Minecraft audience.' },
      { title: 'Motion with GSAP and Lenis', detail: 'Scroll-driven reveals run on GSAP, smooth scrolling on Lenis, both disabled when the user prefers reduced motion. Animation stays decorative so nothing important hides behind it.' },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'next-intl', 'next-auth', 'GSAP', 'Lenis', 'skinview3d', 'Vitest'],
    results: 'Live at gangui.eu. Both languages indexed, member login working, the viewer steady at 60 fps on desktop, and tests green in CI.',
    learnings: [
      'Rebuilding beat patching: a clean base with current conventions moved faster than dragging the old pages forward.',
      'A small interactive moment, like the skin viewer, does more for identity than a full page of generic art.',
    ],
    url: 'https://gangui.eu',
  },
  {
    slug: 'mcsounds', coverImage: '/work/mcsounds-cover.png', number: '04', title: 'MC Sounds',
    tagline: 'Every Minecraft Java Edition sound, searchable and playable in the browser.',
    category: 'Tool · Frontend', year: '2025',
    role: 'Design · Development', color: '#1BD96A', textColor: '#0A0A0A',
    description: 'A static web app that plays every Minecraft Java Edition sound straight from Mojang’s servers. Type a few letters and the match starts playing, filter by category, pin favorites, and queue tracks in a floating player. No account, no backend, no audio files stored anywhere.',
    context: 'Minecraft ships hundreds of sounds, yet outside the game there was no decent way to browse them. I wanted the fastest possible answer to a simple question: what does this sound like. Instant search with relevance ranking, category filters, and a queue-based player cover the rest.',
    challenge: 'Mojang’s audio stays Mojang’s property, so redistributing files was out. The app resolves each sound name to a SHA-1 hash at build time, then streams the matching file from Mojang’s content-addressed CDN at click time. Staying fast with hundreds of entries meant virtualizing the grid and keeping every filter client-side.',
    decisions: [
      { title: 'Zero backend, 100% static', detail: 'The entire app is a static build — no server, no database. Sound metadata is a pre-generated manifest mapping names to SHA-1 hashes, resolved at runtime to Mojang’s CDN URLs.' },
      { title: 'Mojang’s asset system', detail: 'Instead of committing copyrighted audio, the app uses Mojang’s official content-addressed storage. Each sound hash maps to a URL on resources.download.minecraft.net, streamed through an <audio> element.' },
      { title: 'Virtualized grid + instant search', detail: 'react-window powers a virtualized grid for smooth scrolling through hundreds of sounds. Client-side filtering with relevance ranking keeps search instant.' },
      { title: 'Floating player with queue', detail: 'A persistent player bar with play/pause, next/previous, loop, seek, and minimize. Users can build queues, reorder by selecting, or “Play all” from any context.' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'TailwindCSS', 'react-window', 'Vitest'],
    results: 'Live on Vercel with instant search, a queue-based floating player, persistent favorites, light and dark themes, and per-sound downloads. Deploys through GitHub Actions with zero servers to babysit.',
    learnings: [
      'A legal constraint shaped the architecture: streaming from the official CDN removed storage, bandwidth, and hosting costs in one move.',
      'Virtualized rendering is what makes hundreds of rows feel instant. Without it the grid stumbles on first paint.',
    ],
    url: 'https://mcsounds.vercel.app/',
  },
  {
    slug: 'undercover', coverImage: '/work/undercover-cover.png', number: '05', title: 'Undercover',
    tagline: 'A real-time multiplayer social deduction game for the browser.',
    category: 'Game · Full-stack', year: '2024',
    role: 'Design · Development', color: '#1A3FFF', textColor: '#F7F6F3',
    description: 'A browser-based implementation of the Undercover party game, with real-time multiplayer, multiple game modes, and persistent state.',
    context: 'Undercover is a party game where players deduce who holds a different secret word. The web has no great version of it. I built one.',
    challenge: 'Real-time game state synchronization across multiple players, graceful handling of disconnects, and a UI that feels fast on any device.',
    decisions: [
      { title: 'FastAPI + Socket.IO', detail: 'Python FastAPI for game logic and HTTP, Socket.IO for real-time bidirectional events. SQLite persists state across disconnections.' },
      { title: 'React + Framer Motion', detail: 'Clean component structure with smooth phase transitions. TailwindCSS for rapid, consistent styling.' },
    ],
    stack: ['React', 'Vite', 'TypeScript', 'TailwindCSS', 'Framer Motion', 'Python', 'FastAPI', 'Socket.IO', 'SQLite'],
    results: '88 commits. Online multiplayer and local pass-and-play. Multiple word themes. Persistent state via SQLite.',
    learnings: [
      'Game state machines are a useful mental model for any complex UI with multiple modes.',
      'WebSocket-based UX requires careful thought about latency and reconnection states.',
    ],
    url: 'https://djeel.github.io/undercover',
  },

  {
    slug: 'polyagent', coverImage: '/work/polyagent-cover.png', number: '06', title: 'PolyAgent',
    tagline: 'Conversational AI agent that searches LeBonCoin via Claude.',
    category: 'AI · Tool · Full-stack', year: '2025',
    role: 'Design · Development · Architecture', color: '#1A1A2E', textColor: '#F7F6F3',
    description: 'A conversational agent that understands natural language, asks clarifying questions with clickable choices, then searches LeBonCoin listings and presents results as cards — all through SSE streaming.',
    context: 'LeBonCoin has no good conversational search. You type keywords, scroll through noise, and miss deals. PolyAgent lets you chat naturally — "I\'m looking for a 3-room apartment in Lyon under 800€" — and the agent refines, searches, and shows you exactly what matches.',
    challenge: 'Connecting an LLM agent to a real search backend via MCP stdio, handling streaming responses with tool calls, and making the conversational flow feel natural while the agent toggles between asking questions and fetching results.',
    decisions: [
      { title: 'FastAPI + SSE streaming', detail: 'Server-Sent Events keep the conversation flowing in real time. The backend streams LLM tokens and tool results as they arrive — no polling, no WebSocket complexity.' },
      { title: 'MCP stdio for LeBonCoin', detail: 'The agent talks to leboncoin-mcp via JSON-RPC over stdio — a clean separation between the agent logic and the search backend. Easy to swap for other platforms.' },
      { title: 'OpenAI-compatible API', detail: 'Works with any OpenAI-compatible endpoint (9router, Gemini, Claude). Tool calling is handled at the API level — the agent just defines tools and the LLM decides when to call them.' },
      { title: 'Vanilla frontend + i18n', detail: 'No framework overhead. HTML/CSS/JS with marked.js for Markdown rendering. Trilingual (FR/EN/ES) from day one with a simple locale object.' },
    ],
    stack: ['Python', 'FastAPI', 'SSE', 'OpenAI API', 'MCP', 'HTML', 'CSS', 'JavaScript', 'marked.js'],
    results: 'Working conversational agent with real-time search, clickable choices, favorite saves (localStorage), persistent sessions, and trilingual support. Deployed locally, extensible to any OpenAI-compatible API.',
    learnings: [
      'MCP stdio is a clean abstraction for connecting LLMs to external tools — the protocol is simple and the separation of concerns is real.',
      'SSE streaming makes conversational AI feel instant — the user sees tokens appear as the model generates them, not after a full response.',
    ],
    url: 'https://github.com/wydii/polyagent',
  },
  {
    slug: 'whisp', number: '07', title: 'Whisp',
    tagline: 'Local voice dictation for Linux, in the spirit of Superwhisper.',
    category: 'Tool · Desktop · Local AI', year: '2026',
    role: 'Design · Development', color: '#0C3B36', textColor: '#F7F6F3',
    description: 'Press Alt+Space, speak, and clean French text lands in the focused app. Recording, transcription with faster-whisper, and a French rewrite through a local Ollama model all stay on the machine, stitched together with a one-run install script.',
    context: 'On macOS, Superwhisper made push-to-talk dictation feel instant. On my Hyprland and Wayland setup on Linux, nothing came close, so I built the tool I wanted: a global hotkey, a small overlay, and a pipeline that never sends audio to a cloud.',
    challenge: 'Wayland hands out neither global hotkeys nor free keystrokes. I had to catch Alt+Space at the compositor level, hand text to the focused window without wrecking its input state, and keep the full loop (record, transcribe, rewrite, paste) quick enough to use ten times a day.',
    decisions: [
      { title: 'Alt+Space on Wayland and Hyprland', detail: 'A compositor-level binding grabs the hotkey everywhere, then a minimal overlay shows recording state. Releasing the keys sends the audio down the pipeline and types the result where the cursor already sits.' },
      { title: 'faster-whisper on device', detail: 'Speech recognition runs fully offline with a quantized model. No account, no streaming audio to a vendor, and latency that stays flat whether the network is up or not.' },
      { title: 'Ollama rewrite in French', detail: 'A local model cleans the raw transcript in French: agreements fixed, punctuation placed, filler cut. The prompt targets dictation prose rather than chat, so output pastes cleanly into mail or docs.' },
      { title: '12 MCP tools and an install script', detail: 'A dozen MCP tools expose dictation actions to agents and editors, and one script wires the hotkey, services, and models. A fresh machine goes from clone to dictating in minutes.' },
    ],
    stack: ['Rust', 'faster-whisper', 'Ollama', 'MCP', 'Wayland', 'Hyprland'],
    results: 'My daily driver on Linux: dictation in any app, French cleanup that fixes agreements and punctuation, and an install script that sets up hotkey and services in a single run.',
    learnings: [
      'A tool you use ten times a day lives or dies on its last 200 milliseconds. Every hop I removed paid back daily.',
      'Local models are good enough for dictation cleanup once the prompt targets prose instead of conversation.',
    ],
    url: 'https://github.com/djeel/whisp',
  },
  {
    slug: 'kime', coverImage: '/work/kime-cover.png', number: '08', title: 'Kime',
    tagline: 'A gamified sports dashboard that turns training into a daily habit.',
    category: 'Web · Product · Gamification', year: '2024',
    role: 'Design · Development', color: '#5AF1C4', textColor: '#06231A',
    archived: true,
    description: 'A Duolingo-inspired fitness dashboard: daily streaks, XP and levels, exercise tracking with progress stats, and goal reminders — designed to make consistent training feel rewarding.',
    context: 'Fitness apps are good at logging workouts but bad at keeping people coming back. Duolingo cracked daily retention for language learning through streaks, XP, and gentle pressure. Kime applies that same psychology to sport — turning training into a habit loop instead of a chore.',
    challenge: 'Gamification is easy to get wrong: too much and it feels gimmicky, too little and it does nothing. The hard part was designing a progression system — streaks, XP, levels — that genuinely motivates without punishing missed days, while keeping the dashboard readable at a glance.',
    decisions: [
      { title: 'React + TypeScript + Vite', detail: 'A fast SPA foundation: Vite for instant HMR, TypeScript for confidence in the state logic that drives streaks, XP, and level thresholds.' },
      { title: 'Streak, XP & level system', detail: 'The motivation core. Daily streaks reward consistency, XP and levels visualize long-term progress, and missed days soften the streak instead of resetting everything — borrowing Duolingo retention psychology.' },
      { title: 'TailwindCSS design system', detail: 'A utility-driven system keeps the dashboard dense but readable, with clear hierarchy between today goals, progress stats, and reminders.' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'TailwindCSS'],
    results: 'A working gamified dashboard: daily streaks, XP and levels, exercise tracking with progress stats, and goal reminders. Deployed on GitHub Pages.',
    learnings: [
      'Gamification is a design problem before it is a code problem — the reward curve matters more than the implementation.',
      'Borrowing proven retention mechanics is faster and safer than inventing a motivation system from scratch.',
    ],
    url: 'https://djeel.github.io/kime',
  },


  {
    slug: 'nutrai', coverImage: '/work/nutrai-cover.png', number: '09', title: 'NutrAI',
    tagline: 'An AI nutrition coach, shipped as a real SaaS.',
    category: 'SaaS · AI · Full-stack', year: '2026',
    role: 'Design · Development · Architecture', color: '#9e2456', textColor: '#F7F6F3',
    archived: true,
    description: 'A nutrition tracking app with an AI coach: set your goal, get personalized calorie and macro targets, log meals with AI-estimated macros, and follow your day — wrapped in a full SaaS shell with an animated landing, auth, and Stripe billing.',
    context: 'Most calorie trackers make you look up every number by hand. NutrAI flips that: describe a meal in plain language and the AI fills in the calories and macros. But the real exercise was shipping it as a complete product — marketing landing, try-before-signup demo, accounts, subscriptions, and legal pages — not just a dashboard.',
    challenge: 'Building an end-to-end SaaS solo means every layer has to hold: a client-side demo that works with no account, an auth boundary that degrades gracefully when the backend is absent, row-level security so users only ever see their own data, signed Stripe webhooks, and an AI proxy that never leaks its key to the browser.',
    decisions: [
      { title: 'Demo-first onboarding', detail: 'The whole app is usable with no account — plan setup, meal logging and targets run entirely client-side in localStorage. Creating an account is what unlocks cloud sync and the AI coach, which are shown locked with signup CTAs. No dead-end signup wall before value.' },
      { title: 'Supabase Auth + RLS', detail: 'Postgres row-level security binds every row to its owner at the database level, so the API can never accidentally serve another user\'s data. The app also degrades cleanly to demo mode when the Supabase env is absent.' },
      { title: 'Stripe Checkout + webhooks', detail: 'Premium is gated through Stripe Checkout, with a signature-verified webhook as the single source of truth for subscription state — the client is never trusted to declare itself paid.' },
      { title: 'Server-side AI proxy', detail: 'Meal estimation and the coach call an LLM through OpenRouter from a server route. The API key stays server-side and is never exposed to the client — the browser only ever talks to our own endpoint.' },
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase', 'PostgreSQL', 'Stripe', 'OpenRouter', 'Vercel'],
    results: 'Deployed on Vercel with an animated landing, a public try-before-signup demo, and legal pages (terms, privacy). The full SaaS stack — Supabase auth + RLS, Stripe billing, and the OpenRouter-backed AI coach — is built and wired, ready to activate once the production keys are provisioned.',
    learnings: [
      'Shipping a SaaS is mostly the parts that are not the core feature — auth, billing, legal, empty states, graceful degradation. The dashboard was the easy 20%.',
      'A demo that works with zero friction converts better than a signup wall — let people feel the value first, then ask for the account to keep it.',
      'Designing for "the backend might not be there" from day one made both the demo mode and the deploy path far simpler than bolting it on later.',
    ],
    url: 'https://nutrai-tau.vercel.app',
  },
  {
    slug: 'orchidblack', coverImage: '/work/orchidblack-cover.png', number: '10', title: 'ORCHIDBLACK',
    tagline: 'A fictional fashion house flagship, designed as a technical archive.',
    category: 'Brand · Art Direction · Web', year: '2026',
    role: 'Design · Development · Art Direction', color: '#1D1D1D', textColor: '#E5BDDF',
    archived: true,
    description: 'The digital flagship of ORCHIDBLACK, a fictional technical fashion house — lookbook entry, object catalogue with a demo cart, and a house manifesto, all designed as one dense editorial archive.',
    context: 'Fashion sites default to full-bleed heroes floating in empty space. ORCHIDBLACK goes the other way: the site reads like a technical dossier — a fixed frame with hairline rules, a tabular index of every garment, spec-sheet material cards, and a reading-progress bar. Structure before silhouette, on the page as much as on the body.',
    challenge: 'Committing to a strict art direction (one ink, one signal pink, no gradients, no shadows) while keeping the page expressive. The halftone system answers that: print-style dot screens replace every fade, rendered on canvas so the dots can react to the cursor.',
    decisions: [
      { title: 'Editorial archive frame', detail: 'Fixed top and bottom bars turn every page into a numbered dossier: brand, slogan, indexed navigation, series, reading progress. Content lives in a hairline grid — tables and filets instead of cards.' },
      { title: 'Interactive halftone system', detail: 'A Canvas 2D dot screen replaces gradients everywhere: a pink wave band at every page bottom and fine textures behind garments. Dots swell organically around the cursor via a lerped position and gaussian falloff, with the rAF loop sleeping when idle.' },
      { title: 'No animation library', detail: 'CSS transforms/opacity plus one requestAnimationFrame text reveal. prefers-reduced-motion renders everything in its final state instantly — no content is ever gated behind an animation.' },
      { title: 'Variable font over fake family', detail: 'The display face is Archivo with its width axis at 125% via font-stretch — one variable font instead of a nonexistent "Archivo Expanded" webfont request silently falling back to system fonts.' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'CSS Modules', 'Canvas 2D', 'React Router', 'Vercel'],
    results: 'Deployed on Vercel. Three routes (Collection, Objects, House), a scroll-driven metadata state machine, demo cart and immersive product sheets, full keyboard navigation, and a ~83 kB gzipped bundle with zero animation dependencies.',
    learnings: [
      'A strict constraint system (two colors, no gradients) produces a stronger identity than an open palette — the halftone screens exist because fades were forbidden.',
      'Reduced motion is a rendering path, not a patch: designing the static state first makes animated states additive instead of load-bearing.',
    ],
    url: 'https://orchidblack.vercel.app',
  },
]

export const mainProjects = projects.filter((p) => !p.archived)
export const archivedProjects = projects.filter((p) => p.archived)

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
