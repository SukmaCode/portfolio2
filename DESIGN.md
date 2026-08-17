# DESIGN.md

## Design Overview

This portfolio uses a dark, high-contrast theme with a mint-green accent color. The layout is bold and minimal, featuring a distinctive rotating "paper background" image element in the Hero section. The design relies on three locally-loaded font families to distinguish between body text, headings, and accent text.

## Typography

All fonts are loaded locally via `next/font/local` in `fonts/index.ts`.

| Font | CSS Variable | Weights | Usage |
|---|---|---|---|
| Plus Jakarta Sans | `--font-jakarta` | Regular (400), SemiBold (600), Bold (700) | Default body font (set on `body` in `globals.css`) |
| Manrope | `--font-manrope` | Regular (400), SemiBold (600), Bold (700) | Alternate/accent font |
| Poppins | `--font-poppins` | Regular (400), SemiBold (600), Bold (700) | Alternate/accent font |

## Colors

Defined as CSS variables in `:root` within `app/globals.css`, exposed via Tailwind v4 `@theme inline` tokens.

| Token | Hex | Usage |
|---|---|---|
| `--background` / `--color-background` | `#ffffff` | White — text color on the dark background |
| `--foreground` / `--color-foreground` | `#0a101a` | Near-black navy — main page background (`body` background) |
| `--navbar` / `--color-navbar` | `#0f1726` | Dark navy — navbar background |
| `--button` / `--color-button` | `#55e6a5` | Mint green — accent/CTA buttons, decorative elements |

### Ad-hoc colors (hardcoded, not tokens)

| Color | Where Used |
|---|---|
| `#131c2b` | Decorative rotated square in Hero (`Hero.tsx`) |
| `gray-400` | Paragraph description text in Hero (`Hero.tsx`) |
| `#55e6a5` (as `bg-button`) | Navbar background and Hero image border (`Navbar.tsx`, `Hero.tsx`) |

## Tailwind v4 Notes

- Colors are exposed as Tailwind utilities via `@theme inline` in `globals.css` (e.g. `bg-button`, `text-foreground`).
- A dark-mode media query is present but currently commented out — the site is light/dark configured in `:root` only.