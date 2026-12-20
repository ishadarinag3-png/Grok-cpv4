/**
 * Criminal Law Practice Academy (CLPA) — Central Roman Design Token System
 * Covers P02.01 (Official Colour Architecture), P02.02 (Semantic Design Tokens),
 * and P02.03 (Accessibility & Contrast Verification).
 */

export const ROMAN_PALETTE = {
  imperialBurgundy: '#782C3C',
  marbleIvory: '#F8F4EA',
  biscuit: '#EFE0C9',
  travertine: '#DAD1C1',
  romanCharcoal: '#241B20',
  imperialNavy: '#17263D',
  antiqueGold: '#D6B477',
  darkInk: '#202124',
  white: '#FFFFFF',
} as const;

export type RomanColorKey = keyof typeof ROMAN_PALETTE;

export interface PaletteTokenMeta {
  id: RomanColorKey;
  name: string;
  hex: string;
  role: string;
  contrastNote: string;
}

export const ROMAN_PALETTE_SPEC: PaletteTokenMeta[] = [
  {
    id: 'imperialBurgundy',
    name: 'Imperial Burgundy',
    hex: ROMAN_PALETTE.imperialBurgundy,
    role: 'Primary actions, selected navigation states, institutional branding',
    contrastNote: '8.7:1 contrast with White (#FFFFFF) text (WCAG AAA)',
  },
  {
    id: 'marbleIvory',
    name: 'Marble Ivory',
    hex: ROMAN_PALETTE.marbleIvory,
    role: 'Primary public-facing canvas background (Classical Light)',
    contrastNote: '14.5:1 contrast with Dark Ink (#202124) body text',
  },
  {
    id: 'biscuit',
    name: 'Biscuit',
    hex: ROMAN_PALETTE.biscuit,
    role: 'Secondary structural surface, editorial callouts, subtle bands',
    contrastNote: '12.2:1 contrast with Dark Ink (#202124) text',
  },
  {
    id: 'travertine',
    name: 'Travertine',
    hex: ROMAN_PALETTE.travertine,
    role: 'Hairline borders, architectural dividers, subtle rules',
    contrastNote: 'Structural boundary token; never used for body copy',
  },
  {
    id: 'romanCharcoal',
    name: 'Roman Charcoal',
    hex: ROMAN_PALETTE.romanCharcoal,
    role: 'Elevated dark surfaces and secondary dark canvas (Imperial Dark)',
    contrastNote: '15.2:1 contrast with Marble Ivory (#F8F4EA) text',
  },
  {
    id: 'imperialNavy',
    name: 'Imperial Navy',
    hex: ROMAN_PALETTE.imperialNavy,
    role: 'Secondary institutional actions, primary Imperial Dark canvas',
    contrastNote: '13.8:1 contrast with Marble Ivory (#F8F4EA) text',
  },
  {
    id: 'antiqueGold',
    name: 'Antique Gold',
    hex: ROMAN_PALETTE.antiqueGold,
    role: 'Ornamental borders, classical accents, restrained Imperial Dark accents',
    contrastNote: 'Ornamental / dark-surface only; never used as low-contrast text on light backgrounds',
  },
  {
    id: 'darkInk',
    name: 'Dark Ink',
    hex: ROMAN_PALETTE.darkInk,
    role: 'Primary body typography and headings on light surfaces',
    contrastNote: '16.0:1 on White (#FFFFFF), 14.5:1 on Marble Ivory (#F8F4EA)',
  },
  {
    id: 'white',
    name: 'White',
    hex: ROMAN_PALETTE.white,
    role: 'Elevated cards, editorial surfaces, high-contrast button text',
    contrastNote: 'Base elevated surface in Classical Light',
  },
];

export const SEMANTIC_DESIGN_TOKENS = {
  surfaces: {
    bgPrimary: 'var(--bg-canvas)',
    bgSecondary: 'var(--bg-subtle)',
    bgElevated: 'var(--bg-surface)',
    border: 'var(--border-hairline)',
    borderOrnamental: 'var(--border-ornamental)',
  },
  text: {
    primary: 'var(--ink-primary)',
    secondary: 'var(--ink-secondary)',
    muted: 'var(--ink-muted)',
    link: 'var(--link-color)',
    linkHover: 'var(--link-hover)',
  },
  interactive: {
    primaryBg: 'var(--accent-burgundy)',
    primaryHover: 'var(--accent-burgundy-hover)',
    primaryActive: 'var(--accent-burgundy-active)',
    secondaryBg: 'var(--accent-navy)',
    disabledBg: 'var(--state-disabled-bg)',
    disabledText: 'var(--state-disabled-text)',
    focusRing: 'var(--focus-ring)',
  },
  semanticStates: {
    success: { fg: 'var(--status-success-fg)', bg: 'var(--status-success-bg)', border: 'var(--status-success-border)' },
    warning: { fg: 'var(--status-warning-fg)', bg: 'var(--status-warning-bg)', border: 'var(--status-warning-border)' },
    error: { fg: 'var(--status-error-fg)', bg: 'var(--status-error-bg)', border: 'var(--status-error-border)' },
    info: { fg: 'var(--status-info-fg)', bg: 'var(--status-info-bg)', border: 'var(--status-info-border)' },
    progress: { fg: 'var(--status-progress-fg)', bg: 'var(--status-progress-bg)', border: 'var(--status-progress-border)' },
    verified: { fg: 'var(--status-verified-fg)', bg: 'var(--status-verified-bg)', border: 'var(--status-verified-border)' },
    unverified: { fg: 'var(--status-unverified-fg)', bg: 'var(--status-unverified-bg)', border: 'var(--status-unverified-border)' },
    superseded: { fg: 'var(--status-superseded-fg)', bg: 'var(--status-superseded-bg)', border: 'var(--status-superseded-border)' },
    pending: { fg: 'var(--status-pending-fg)', bg: 'var(--status-pending-bg)', border: 'var(--status-pending-border)' },
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    sectionY: '4rem',
  },
  radii: {
    none: '0px',
    subtle: '2px',
    control: '4px',
  },
  shadows: {
    none: 'none',
    elevated: '0 2px 10px rgba(36, 27, 32, 0.06)',
    dialog: '0 16px 40px rgba(23, 38, 61, 0.22)',
  },
  motion: {
    fast: '140ms',
    standard: '200ms',
    scalesCycle: '7s',
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  dimensions: {
    headerHeight: '4rem',
    sidebarExpanded: '16rem',
    sidebarCollapsed: '4.5rem',
    mobileNavHeight: '4rem',
    minTouchTarget: '44px',
  },
} as const;

export const TYPOGRAPHY_ROLES = [
  {
    id: 'chapter-heading',
    name: 'Chapter & Section Headings',
    className: 'type-chapter-heading',
    fontStack: 'Cinzel, Georgia, serif',
    sample: 'Chapter 01 — Bail & Remand Practice in Sangrur Courts',
  },
  {
    id: 'statute',
    name: 'Statutory Provisions',
    className: 'type-statute',
    fontStack: 'Source Serif 4, Georgia, serif',
    sample: 'Section 187(3), Bharatiya Nagarik Suraksha Sanhita, 2023 (Corresponding to Section 167(2) CrPC, 1973)',
  },
  {
    id: 'judicial-quote',
    name: 'Judicial Quotations',
    className: 'type-judicial-quote',
    fontStack: 'Source Serif 4 (Italic), Georgia, serif',
    sample: '“Bail is the rule and jail is an exception; discretion must be exercised judiciously upon the record.”',
  },
  {
    id: 'citation',
    name: 'Case Citations & Neutral Identifiers',
    className: 'type-citation',
    fontStack: 'IBM Plex Mono (tabular-nums)',
    sample: '[Sample Citation - Replace via Admin] · BNSS s. 531 · NDPS s. 52A',
  },
  {
    id: 'punjabi-term',
    name: 'Punjabi Court Terminology (Gurmukhi)',
    className: 'type-punjabi-term',
    fontStack: 'Noto Sans Gurmukhi, sans-serif (normal tracking)',
    sample: 'ਤੱਕੜੀ (Scales of Justice) · ਅਹਲਮਦ (Ahlmad) · ਚਲਾਨ (Challan)',
  },
  {
    id: 'hindi-term',
    name: 'Hindi Terminology (Devanagari)',
    className: 'type-hindi-term',
    fontStack: 'Noto Sans Devanagari, sans-serif (normal tracking)',
    sample: 'भारतीय नागरिक सुरक्षा संहिता, 2023 · ज़मानत अर्ज़ी',
  },
  {
    id: 'definition',
    name: 'Legal Definitions',
    className: 'type-definition',
    fontStack: 'Source Serif 4, Georgia, serif',
    sample: 'Malkhana (ਮਾਲਖ਼ਾਨਾ): The police station or court property room storing sealed case exhibits under daily register control.',
  },
  {
    id: 'explanation',
    name: 'Educational Explanations',
    className: 'type-explanation',
    fontStack: 'Source Serif 4 / Plus Jakarta Sans, 65–72ch measure',
    sample: 'Before moving a Superdari application, inspect the seizure memo and obtain the police report verifying whether the vehicle is required for trial.',
  },
  {
    id: 'reading-note',
    name: 'Chamber Reading Notes',
    className: 'type-reading-note',
    fontStack: 'Plus Jakarta Sans, 0.875rem',
    sample: 'Chamber Note: Verify original FIR date against 01 July 2024 before drafting procedural references.',
  },
] as const;
