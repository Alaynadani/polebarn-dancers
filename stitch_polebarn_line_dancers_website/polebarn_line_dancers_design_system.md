---
name: "Polebarn Line Dancers Design System"
description: "A warm, welcoming country-western design system blending modern farmhouse charm with energetic dance hall community."
---

## Overview

Polebarn Line Dancers is an authentic, friendly country-western dance community. The design captures the spirit of a welcoming dance hall: rustic timber charm, glowing amber lights, boot-scuffing cedar floors, and people connecting through line dance. It marries a modern farmhouse aesthetic—clean typography, crisp content hierarchy, and breathable negative space—with timeless western character: warm woods, turquoise and burnt-orange accents, and rope or star motifs. Complete beginners and seasoned dancers alike feel instantly at home.

## Colors

The palette is rooted in warm earth tones and dance-hall textures:
- **Warm Cream (#F7F0E6):** The primary light background surface, evocative of weathered canvas and aged cream pine.
- **Rich Chocolate Brown (#493326):** Deep, grounding tone for primary text, major headers, and structural elements.
- **Dusty Turquoise (#4C9294):** Action-oriented accent for primary buttons, highlighted badges, and active tabs.
- **Burnt Orange (#C46C42):** Warm highlight for high-energy callouts, event badges, and vibrant accents.
- **Denim Blue (#426782):** Secondary classic western accent for filters, secondary tags, and steady framing.

```yaml
colors:
  warm-cream: "#F7F0E6"
  chocolate-brown: "#493326"
  dusty-turquoise: "#4C9294"
  burnt-orange: "#C46C42"
  denim-blue: "#426782"
  sand-light: "#F0E7D8"
  sand-border: "#E2D3BE"
  light:
    primary: "#493326"
    on-primary: "#FFFFFF"
    secondary: "#4C9294"
    on-secondary: "#202020"
    tertiary: "#C46C42"
    on-tertiary: "#1C1C1C"
    surface: "#F7F0E6"
    on-surface: "#493326"
    surface-variant: "#EFE5D5"
    on-surface-variant: "#6B5344"
    outline: "#D8C7B0"
  dark:
    primary: "#E2D3BE"
    on-primary: "#2C1E16"
    secondary: "#79B3B5"
    on-secondary: "#103435"
    tertiary: "#E5906A"
    on-tertiary: "#3F1B0B"
    surface: "#241812"
    on-surface: "#F7F0E6"
    surface-variant: "#36261E"
    on-surface-variant: "#D8C7B0"
    outline: "#5E4638"
```

## Typography

Western-inspired character in display and headlines paired with modern geometric legibility for navigation and body copy. **Rye** provides the authentic western wooden-type flair for hero banners and section titles without feeling cartoonish. **Plus Jakarta Sans** delivers crisp, contemporary readability across mobile and desktop.

```yaml
typography:
  display-lg:
    fontFamily: "Rye"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Rye"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Rye"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Rye"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

A balanced fluid grid on mobile transitioning to a structured 12-column fixed-max-width layout (max-w-7xl / 1280px) on desktop. Consistent 8px grid cadence with generous vertical rhythm between hall sections.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section-lg: 64px
  section-xl: 96px
```

## Elevation & Depth

Visual hierarchy uses tactile warm layered surfaces (`surface` to `surface-variant`) framed by soft warm-brown outlines (`outline`) and gentle warm-tinted ambient drop shadows (`shadow-sm`, `shadow-md`). Card surfaces convey rustic craftsmanship without heavy cartoonish bevels.

## Shapes

Soft, friendly rounded corners reflecting crafted wood signage and comfortable hospitality. Buttons and chips use generous radii or soft pill caps (`rounded-full`), while content cards use relaxed rounded corners (`rounded-xl` or `rounded-2xl`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Micro-interactions feel smooth and lively, like a confident two-step. Hover states subtly lift cards and shift accent tones; accordion triggers and tab switches animate smoothly with tactile response.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, inviting, upbeat, and encouraging. Never snooty, intimidating, or clinical.
- **Key Concepts:** Community, Line Dancing, Beginner-Friendly, Boot Scootin', Dance Family, Good Times.
- **Action Labels:** Explicit and welcoming ("Find Your Next Dance", "Join Our Facebook Group", "RSVP for Class", "Get Directions").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html`: `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html`: `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html`: `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html`: `tabs-horizontal`, `tabs-with-icon`
