





# Beacon Design System

A reference for the visual language, components, and patterns used in Beacon V1.

## 1. Design Principles

Beacon is an operational console for the home — closer to a network ops dashboard than to a typical consumer IoT app. The visual language is built around four principles:

**Calm.** Most of the screen is neutral. Status colors earn their place by signaling something operationally meaningful.

**Trustworthy.** Strong typographic hierarchy, generous whitespace, and predictable layout patterns. The interface should feel like infrastructure you can rely on.

**System-oriented.** Components are designed to communicate state — online, unstable, offline, recovering. Status is the first thing the eye should find.

**Action-oriented.** Where the app surfaces problems, it also surfaces a path to resolution. Recovery is a workflow, not a diagnostic.

## 2. Color Palette

### Neutrals (Slate)
The base canvas. Every screen is built on these.

| Token | Hex | Use |
|---|---|---|
| `slate-950` | `#020617` | App background, deepest surface |
| `slate-900` | `#0f172a` | Cards, panels |
| `slate-800` | `#1e293b` | Borders, dividers, hover backgrounds |
| `slate-700` | `#334155` | Subtle borders, control surfaces |
| `slate-500` | `#64748b` | Secondary text, captions |
| `slate-400` | `#94a3b8` | Body text |
| `slate-300` | `#cbd5e1` | Default text |
| `slate-200` | `#e2e8f0` | Emphasized text |
| `slate-100` | `#f1f5f9` | Headings |

### Status Palette
Used sparingly, only to communicate operational state.

| Status | Color | Use |
|---|---|---|
| Healthy / Online | `emerald-400` / `emerald-500` | Connected devices, secure states, success |
| Warning / Unstable | `amber-400` / `amber-500` | Weak signal, attention needed, partial states |
| Critical / Offline | `rose-400` / `rose-500` | Disconnected, active incidents, alarms |
| Informational | `sky-400` / `sky-500` | Logins, neutral events |
| Privileged | `violet-400` / `violet-500` | Member access, internal events |

**Rule:** Color saturation indicates urgency. A `bg-rose-500/10` background with `border-rose-500/20` is a soft signal. Solid `bg-rose-500` is reserved for confirmed alarms and primary actions.

### Accent
`emerald-500` is Beacon's accent. Used for active nav items, primary CTAs, and live status pulses. No purple/indigo — those would push Beacon toward generic SaaS aesthetics.

## 3. Typography

- **Family:** Inter (loaded from Google Fonts)
- **Scale:**
  - `text-2xl` (24px) — page titles
  - `text-lg` (18px) — section headings
  - `text-base` (16px) — body
  - `text-sm` (14px) — UI text
  - `text-xs` (12px) — captions, metadata
  - `text-[10px]` — labels, badges
- **Weight:** `font-medium` (500) for emphasis, `font-semibold` (600) for headings. Bold is rarely used.
- **Tracking:** Section labels use `uppercase tracking-wider` to feel telemetric.
- **Numerics:** Operational data (IP, MAC, time logs) uses `font-mono` to read as system output.

## 4. Layout

- **Max content width:** 1152px (`max-w-6xl`), centered
- **Sidebar:** 256px (`w-64`), persistent on desktop, slide-in drawer below `lg`
- **Page padding:** `p-4` mobile → `p-6` tablet → `p-8` desktop
- **Card radius:** `rounded-xl` (12px) for cards, `rounded-2xl` (16px) for heroes
- **Border:** `1px solid` always — Beacon does not use shadow alone to separate surfaces
- **Vertical rhythm:** `space-y-6` between sibling sections, `space-y-8` between major blocks

## 5. Components

### Cards
`bg-slate-900 border border-slate-800 rounded-xl`. The atomic surface. Padding `p-5` or `p-6`. Hover state only when navigable.

### Status Badges
Pill with icon. `bg-{status}-500/10 text-{status}-400 border border-{status}-500/20`. Used in tables and lists.

### Buttons
- **Primary:** `bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg px-4 py-2`. Used once per screen for the primary action.
- **Secondary:** `bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg`
- **Destructive:** `bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border-rose-500/30`
- **Icon-only:** `p-2 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800`

### Form Inputs
`bg-slate-950 border border-slate-800 rounded-md px-3 py-1.5 text-sm`. Focus: `border-emerald-500/50 ring-1 ring-emerald-500/50`. Inputs sit *darker* than cards to create a tactile inset feel.

### Toggles
Custom-built switches, 40×24px. `bg-emerald-500` on, `bg-slate-700` off.

### Tables
Used only on `lg+` screens. Below `lg`, tables become **card lists** with the same information density rearranged for a single column.

### Tabs
Underline indicator (2px `bg-emerald-500`), animated with Framer Motion's `layoutId`. Inactive labels are `text-slate-500`; active is `text-slate-100`.

### Modals
`bg-slate-900 border border-slate-800 rounded-2xl`. Backdrop is `bg-black/60 backdrop-blur-sm`. Max width varies by content — 512px for forms, 640px for multi-step flows. Mobile-aware: drops to `max-h-[90vh]` and scrolls internally.

## 6. Motion

Built with Framer Motion. Animation should clarify, not decorate.

**Permitted:**
- Step transitions in multi-step flows (`x: 20 → 0`, 150ms)
- Status changes (color/scale transitions on recovery steps)
- Drawer slide-in (`slide-in-from-left`, 200ms)
- Tab indicator animation via `layoutId`
- Pulse on live status dots and live indicators
- Stagger reveal for discovered devices in Add Device flow

**Not permitted:**
- Hover effects on static (non-interactive) cards
- Decorative ambient motion
- Bouncy springs on operational UI
- Page-level fade-in with significant delay

Durations are short (`150–200ms`). Easing defaults to `easeOut`.

## 7. Iconography

- **Library:** `lucide-react` exclusively
- **Sizes:** `w-3 h-3` (in pills), `w-4 h-4` (default), `w-5 h-5` (in cards/headers), `w-6 h-6` (in heroes)
- **Color:** Inherits from `text-{color}` on parent — never hardcoded fills

## 8. States

Every interactive surface defines:
- **Default** — calm neutral
- **Hover** — subtle elevation via `bg-slate-800/30` or border brightening
- **Active/Pressed** — depressed feel via `bg-slate-800/50`
- **Focus** — emerald ring for keyboard users
- **Disabled** — `opacity-50 cursor-not-allowed`

Status-bearing elements (devices, recovery steps, alerts) define operational states:
- **Online / Success** — emerald
- **Unstable / Warning** — amber
- **Offline / Critical** — rose
- **Pending / Idle** — slate

## 9. Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| `< 640px` | Single-column. Sidebar hidden behind hamburger. Search collapses to icon. Devices render as card list. Tables stack. |
| `640–1024px` | Multi-column grids appear. Tables still hidden in favor of cards. Sidebar still drawer. |
| `≥ 1024px` | Persistent sidebar. Tables render. Full search input. |

## 10. Voice & Tone

- **Operational, not playful.** "Mesh Node Upstairs offline" — not "Uh oh, something's wrong!"
- **Specific.** "Reconnected (1.2s)" beats "Done!"
- **Causality-aware.** When dependent failures exist, name the cause: "Hallway Camera unreachable because Mesh Node Upstairs is offline."
- **Confidence-aware.** Use hedged language for predictions: "Likely mesh node failure", "Recovery confidence: High — 94%".

## 11. Accessibility

- Color is never the sole signal of state — icons and labels accompany every status indicator
- Focus rings are emerald and visible
- `aria-label` on icon-only buttons
- Semantic HTML: `<nav>`, `<main>`, `<header>`, `<button>` over `<div>`
- Modals trap focus and close on backdrop click and Escape





