---
name: Obsidian Kinetic
colors:
  surface: '#111318'
  surface-dim: '#111318'
  surface-bright: '#37393f'
  surface-container-lowest: '#0c0e13'
  surface-container-low: '#1a1b21'
  surface-container: '#1e1f25'
  surface-container-high: '#282a2f'
  surface-container-highest: '#33353a'
  on-surface: '#e2e2e9'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e2e2e9'
  inverse-on-surface: '#2e3036'
  outline: '#8c909f'
  outline-variant: '#424753'
  surface-tint: '#aec6ff'
  primary: '#aec6ff'
  on-primary: '#002e6a'
  primary-container: '#4e8eff'
  on-primary-container: '#00275d'
  inverse-primary: '#005ac4'
  secondary: '#4fd8eb'
  on-secondary: '#00363d'
  secondary-container: '#00b1c3'
  on-secondary-container: '#003e45'
  tertiary: '#ffb77c'
  on-tertiary: '#4d2700'
  tertiary-container: '#d97801'
  on-tertiary-container: '#432100'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#aec6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004396'
  secondary-fixed: '#97f0ff'
  secondary-fixed-dim: '#4fd8eb'
  on-secondary-fixed: '#001f24'
  on-secondary-fixed-variant: '#004f58'
  tertiary-fixed: '#ffdcc2'
  tertiary-fixed-dim: '#ffb77c'
  on-tertiary-fixed: '#2e1500'
  on-tertiary-fixed-variant: '#6d3900'
  background: '#111318'
  on-background: '#e2e2e9'
  surface-variant: '#33353a'
typography:
  display:
    fontFamily: Geist
    fontSize: 3.5rem
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Geist
    fontSize: 2.25rem
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 2.5rem
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: '1.25'
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.45'
    letterSpacing: '0'
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 0.8125rem
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
  label-tag:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 2.5rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system targets an elite, high-performance portfolio presence for an experienced React Native and React.js engineer. It merges high-precision technical minimalism with controlled, luminescent accents.

- **Personality:** Authoritative, razor-sharp, technically sophisticated, fluid.
- **Target Audience:** Engineering managers, tech leads, recruiters, and product founders seeking top-tier mobile and frontend talent.
- **Emotional Response:** Confidence in architectural excellence, speed, modern craft, and immaculate attention to detail.
- **Design Movement:** Dark Technical Minimalism infused with subtle Glassmorphism and precision HUD accents. Surfaces are deeply rooted in dark charcoal layers with crystalline borders and crisp electric-spectrum glows.

## Colors

The palette establishes extreme depth and low visual fatigue, optimized for displaying dense code architectures, benchmark metrics, and mobile preview viewports.

- **Canvas Base (`#0B0D12`):** Primary viewport floor; deep obsidian canvas.
- **Surface Level 1 (`#11151D`):** Section shells, nested code panels, and navigation bars.
- **Surface Level 2 (`#151A24`):** Interactive cards, project showcases, modal dialogs, and drawer menus.
- **Brand Primary (`#4D8DFF`):** Electric blue for call-to-action triggers, active tab states, and key commit/build highlights.
- **Secondary Accent (`#35C6D9`):** Subtle cyan for performance metrics, live status pings, and tag counters.
- **Primary Text (`#F5F7FA`):** Crisp high-contrast foreground text for headlines, project titles, and values.
- **Secondary Text (`#A0A8B5`):** Muted slate for metadata, supporting body copy, commit timestamps, and structural labels.
- **Glass Trim:** `rgba(255, 255, 255, 0.08)` hairline dividers and structural boundaries.

## Typography

Typography pairs `Geist` for mechanical headlines, `Inter` for neutral body copy, and `JetBrains Mono` for developer metrics, code fragments, and architecture tags.

- Headlines must always use tight tracking (`-0.01em` to `-0.03em`) to anchor authority.
- Body copy adheres strictly to readable line-height ratios between `1.45` and `1.6`.
- `JetBrains Mono` is reserved for tech stacks, benchmark stats, package versions, and code terminal callouts.

## Layout & Spacing

A strictly orchestrated 12-column responsive fluid grid with fixed outer gutters sets the layout hierarchy.

- **Breakpoints:** Mobile (`< 768px`), Tablet (`768px - 1024px`), Desktop (`> 1024px`).
- **Mobile Grid:** 4 columns, `gutter-sm` (1rem / 16px), and `margin-mobile` (1.25rem / 20px).
- **Tablet Grid:** 8 columns, `gutter` (1.5rem / 24px), and `margin` (2rem / 32px).
- **Desktop Grid:** 12 columns, max-width constrained to `1280px`, `gutter` (1.5rem / 24px), and `margin` (2.5rem / 40px).
- **Section Rhythm:** Major portfolio sections maintain `space-xl` internally and double `space-xl` between sections to enforce deliberate breathing room.

## Elevation & Depth

Visual hierarchy does not use heavy drop shadows. Instead, it relies on structured surface-container tiers, hairline glass borders, and subtle tinted radial glows behind featured UI elements.

- **Layer 0 (Canvas):** `#0B0D12`, completely unbordered.
- **Layer 1 (Containers/Nav):** `#11151D` with border `1px solid rgba(255, 255, 255, 0.06)`.
- **Layer 2 (Interactive Cards):** `#151A24` with border `1px solid rgba(255, 255, 255, 0.08)`.
- **Layer 3 (Hover & Active Overlays):** `#151A24` highlighted by border `1px solid rgba(77, 141, 255, 0.4)` and a focused ambient glow: `box-shadow: 0 0 24px -4px rgba(77, 141, 255, 0.15)`.
- **Backdrop Filters:** Fixed navigation bars and overlay modals employ `backdrop-filter: blur(12px)` over 80% opacity dark backgrounds.

## Shapes

The shape system adopts a refined, technical profile with low-radius corners (`roundedness: 1`), keeping elements crisp and surgical.

- **Base Radius (0.25rem / 4px):** Applied to badges, tech tags, metric chips, and inline code pills.
- **Medium Radius (0.5rem / 8px):** Applied to buttons, input fields, and mobile device frames.
- **Large Radius (0.75rem / 12px):** Applied to project cards, terminal windows, and code preview containers.
- **Circular (9999px):** Strictly reserved for status pulses and avatar indicators.

## Components

### Buttons
- **Primary:** Background `#4D8DFF`, text `#0B0D12` (bold), radius 8px, height 40px. On hover: background `#35C6D9`, transition 150ms ease.
- **Secondary / Ghost:** Background `transparent`, border `1px solid rgba(255, 255, 255, 0.1)`, text `#F5F7FA`, radius 8px. Hover: background `rgba(255, 255, 255, 0.04)`, border `rgba(77, 141, 255, 0.4)`.

### Chips & Tech Badges
- Background `#11151D`, text `#A0A8B5`, border `1px solid rgba(255, 255, 255, 0.08)`, font family `JetBrains Mono`, font size `0.75rem`.
- **Active / Filter Chip:** Text `#35C6D9`, border `1px solid rgba(53, 198, 217, 0.4)`, background `rgba(53, 198, 217, 0.06)`.

### Status Badges
- Inline flex container with a 6px pulsing dot.
- Example: "Available for Q3 Mobile Architecture" -> Green pulse (`#10B981`) or Cyan pulse (`#35C6D9`), text `#F5F7FA`, border `1px solid rgba(255, 255, 255, 0.08)`, background `#11151D`.

### Technical Cards
- Background `#151A24`, border `1px solid rgba(255, 255, 255, 0.08)`, radius 12px, padding `1.5rem`.
- Header houses project title, architecture badges (React Native / Redux / Reanimated), and repository/live links.
- Bottom metadata line displays FPS performance, bundle size reductions, or test coverage stats using `JetBrains Mono`.

### Metric Counters
- Big number display (`Geist` 2.5rem bold, `#F5F7FA`), secondary label below in `#A0A8B5`.
- Top edge features a 1px colored accent line gradient from `#4D8DFF` to `transparent`.

### Inputs & Terminal Console
- Input background `#0B0D12`, border `1px solid rgba(255, 255, 255, 0.1)`, text `#F5F7FA`, placeholder `#A0A8B5`. Focus state triggers border `#4D8DFF`.
- Interactive interactive code terminal mockup includes 3 window dots (`#FF5F56`, `#FFBD2E`, `#27C93F`), dark obsidian body, and highlighted syntax text.