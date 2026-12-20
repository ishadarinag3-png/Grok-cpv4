# Roman Design System Specification — Criminal Law Practice Academy (P02.01–P02.05)

**Brand**: Criminal Law Practice Academy  
**Tagline**: *Learn the Law. Understand the Courts. Practise Independently.*  
**Credit**: Developed by Shergill  
**Showcase Route**: `/design-system` (Private Preview, `noindex, nofollow`)  
**Source Tokens**: `/lib/design/tokens.ts` and `/app/globals.css`

## 1. Official Colour Architecture (P02.01)

| Design Token | Hexadecimal | Institutional Role | Contrast Verification |
|---|---|---|---|
| Imperial Burgundy | `#782C3C` | Major actions, active navigation states, institutional branding | 8.7:1 with White (`#FFFFFF`); 7.9:1 on Marble Ivory (`#F8F4EA`) |
| Marble Ivory | `#F8F4EA` | Principal public-facing background canvas (Classical Light) | 14.5:1 with Dark Ink (`#202124`) |
| Biscuit | `#EFE0C9` | Secondary structural bands, statutory callouts, subtle containers | 12.2:1 with Dark Ink (`#202124`) |
| Travertine | `#DAD1C1` | Hairline architectural borders and table dividers | Structural boundary token only |
| Roman Charcoal | `#241B20` | Elevated surfaces in Imperial Dark mode | 15.2:1 with Marble Ivory (`#F8F4EA`) |
| Imperial Navy | `#17263D` | Secondary actions; primary canvas in Imperial Dark mode | 13.8:1 with Marble Ivory (`#F8F4EA`) |
| Antique Gold | `#D6B477` | Selective ornamental borders, classical accents, restrained Imperial Dark accents | 8.9:1 on Roman Charcoal; **never used as low-contrast text on light backgrounds** |
| Dark Ink | `#202124` | Primary body text and headings on light surfaces | 16.0:1 on White (`#FFFFFF`) |
| White | `#FFFFFF` | Elevated editorial cards and high-contrast CTA text | Base light card surface |

### Anti-Slop & Institutional Restraint Rules
- No generic purple AI themes, neon glows, excessive gradients, or unnecessary glassmorphism.
- No court insignia, government emblems, or Bar Council seals; uses an original geometric scales crest inside Imperial Burgundy + Antique Gold framing.

## 2. Semantic Token Architecture (P02.02)
Centralised in `/app/globals.css` and `/lib/design/tokens.ts` covering:
- **Surfaces**: `--bg-canvas`, `--bg-surface`, `--bg-subtle`, `--border-hairline`, `--border-ornamental`
- **Typography**: `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--link-color`, `--link-hover`
- **Interactive & Focus**: `--accent-burgundy`, `--accent-burgundy-hover`, `--accent-burgundy-active`, `--accent-navy`, `--state-disabled-bg`, `--state-disabled-text`, `--focus-ring`
- **Legal & Semantic States** (each pairing foreground, background, and border tokens, always paired with an explicit icon and label):
  - `success`, `warning`, `error`, `info`, `progress`, `verified`, `unverified`, `superseded`, `pending`
- **Scale & Ergonomics**: spacing, radii, shadows, motion durations (`140ms`, `200ms`, `7s` scales cycle), `--reading-measure`, `--reading-font-size`, and layout dimensions.

## 3. Multilingual Typography System (P02.04)
Loaded via `next/font/google` (`display: 'swap'`, SIL Open Font License / Apache 2.0):
- **English Headings**: `Cinzel` (`--font-display`)
- **Long-Form Legal Prose**: `Source Serif 4` (`--font-serif`)
- **Interface Controls**: `Plus Jakarta Sans` (`--font-sans`)
- **Citations & Tabular Numerals**: `IBM Plex Mono` (`--font-mono`, `font-variant-numeric: tabular-nums`)
- **Punjabi (Gurmukhi)**: `Noto Sans Gurmukhi` (`--font-gurmukhi`, `letter-spacing: 0 !important`, `line-height: 1.75` to preserve vowel matras and conjuncts)
- **Hindi (Devanagari)**: `Noto Sans Devanagari` (`--font-devanagari`, `letter-spacing: 0 !important`, `line-height: 1.75`)

### Dedicated Legal Typography Utility Classes
`.type-chapter-heading`, `.type-statute`, `.type-judicial-quote`, `.type-citation`, `.type-punjabi-term`, `.type-hindi-term`, `.type-definition`, `.type-explanation`, `.type-reading-note`, `.legal-prose`.

## 4. Three Persistent Display Modes (P02.05)
1. **Classical Light (`classical`)**: Marble Ivory (`#F8F4EA`) canvas, White (`#FFFFFF`) elevated cards, Biscuit (`#EFE0C9`) structural bands, Imperial Burgundy accents.
2. **Imperial Dark (`imperial`)**: Imperial Navy (`#17263D`) canvas, Roman Charcoal (`#241B20`) elevated surfaces, Marble Ivory text, restrained Antique Gold accents (`@custom-variant dark` enabled).
3. **Focused Reading (`reading`)**: Minimal distractions, softened ornamental rules, adjustable reading width (`narrow` 58ch / `standard` 70ch / `wide` 84ch) and font size (`normal` / `large` / `xlarge`).

- **Persistence**: Saved via `localStorage` (`clpa_theme`, `clpa_reading_width`, `clpa_reading_size`) and synced to Firestore for authenticated users.
- **No-Flash Initialisation**: Synchronous inline `<script>` in `app/layout.tsx` applies `.dark` or `.reading-mode` before first paint.
- **Zero State Reset**: Switching themes updates `document.documentElement` classes only without resetting lesson progress, filters, or scroll position.
