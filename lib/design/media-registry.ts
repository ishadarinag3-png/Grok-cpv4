/**
 * Criminal Law Practice Academy (CLPA) — Media Asset & Artwork Provenance Registry
 * Covers P02.09, P02.12, P02.13, P02.14, and P02.15.
 */

export type AssetClassification = 'informative' | 'decorative';
export type AssetProvenanceType =
  | 'ai-generated-original'
  | 'imagined-historical-illustration'
  | 'contemporary-indian-illustration';

export interface MediaAssetEntry {
  assetId: string;
  title: string;
  filename: string;
  publicPath: string;
  source: string;
  creator: string;
  licence: string;
  usagePermissions: string;
  attribution: string;
  generationMethod: string;
  provenanceType: AssetProvenanceType;
  isImaginedHistorical: boolean;
  width: number;
  height: number;
  aspectRatio: string;
  format: 'JPEG' | 'SVG';
  altText: string;
  classification: AssetClassification;
  optimisedVariants: string;
  disclaimerNote?: string;
}

export const MEDIA_ASSET_REGISTRY: MediaAssetEntry[] = [
  {
    assetId: 'CLPA-ART-001',
    title: 'Lady Justice in Roman Colonnade (Black Judicial Robe & Bronze Scales)',
    filename: 'lady_justice_roman_1797246784503.jpg',
    publicPath: '/src/assets/images/lady_justice_roman_1797246784503.jpg',
    source: 'Commissioned Original Academy Artwork (Phase 02)',
    creator: 'Criminal Law Practice Academy — Developed by Shergill (Generated via Imagen tool)',
    licence: 'Proprietary Academy Educational Licence (Owned by CLPA / Shergill)',
    usagePermissions: 'Internal and public-facing Criminal Law Practice Academy interfaces only; no government/court emblem implication.',
    attribution: 'Original Academy Artwork — Criminal Law Practice Academy (Developed by Shergill).',
    generationMethod: 'AI image generation (generate_image tool, Phase 02, 4:3 classical oil painting prompt)',
    provenanceType: 'ai-generated-original',
    isImaginedHistorical: false,
    width: 1200,
    height: 900,
    aspectRatio: '4:3',
    format: 'JPEG',
    altText:
      'Classical oil painting of Lady Justice in a black judicial robe and black cloth blindfold holding suspended bronze scales inside a quiet Roman travertine colonnade hall.',
    classification: 'informative',
    optimisedVariants: 'Next.js responsive <Image> optimization (WebP/AVIF automatic responsive sizes)',
  },
  {
    assetId: 'CLPA-ART-002',
    title: 'Julius Caesar Addressing a Roman Civic Audience (Imagined Historical Illustration)',
    filename: 'julius_caesar_forum_1797246786439.jpg',
    publicPath: '/src/assets/images/julius_caesar_forum_1797246786439.jpg',
    source: 'Commissioned Secondary Cultural Illustration (Phase 02)',
    creator: 'Criminal Law Practice Academy — Developed by Shergill (Generated via Imagen tool)',
    licence: 'Proprietary Academy Educational Licence (Owned by CLPA / Shergill)',
    usagePermissions: 'Secondary cultural and educational visual element; must always display imagined-historical disclosure.',
    attribution: 'Imagined Historical Illustration — AI-generated artwork for Criminal Law Practice Academy (Developed by Shergill).',
    generationMethod: 'AI image generation (generate_image tool, Phase 02, 16:9 Roman civic discourse prompt)',
    provenanceType: 'imagined-historical-illustration',
    isImaginedHistorical: true,
    width: 1408,
    height: 768,
    aspectRatio: '16:9',
    format: 'JPEG',
    altText:
      'Imagined historical oil painting depicting Julius Caesar in Roman attire addressing citizens and scribes holding open bound wooden wax tablets on the marble steps of a Roman forum.',
    classification: 'informative',
    optimisedVariants: 'Next.js responsive <Image> optimization (lazy-loaded secondary visual)',
    disclaimerNote:
      'Imagined historical illustration for cultural context only — not documentary evidence, not an authenticated historical record, and not implying that modern Indian criminal procedure derives from the depicted scene.',
  },
  {
    assetId: 'CLPA-ART-003',
    title: 'Classical Marble Lady Justice (Phase 01 Legacy Hero Asset)',
    filename: 'hero_lady_justice_1797235430174.jpg',
    publicPath: '/src/assets/images/hero_lady_justice_1797235430174.jpg',
    source: 'Phase 01 Preserved Academy Asset',
    creator: 'Criminal Law Practice Academy — Developed by Shergill (Generated via Imagen tool)',
    licence: 'Proprietary Academy Educational Licence',
    usagePermissions: 'Preserved course card visual & archive asset.',
    attribution: 'Original Academy Artwork (Phase 01) — Developed by Shergill.',
    generationMethod: 'AI image generation (Phase 01)',
    provenanceType: 'ai-generated-original',
    isImaginedHistorical: false,
    width: 1200,
    height: 800,
    aspectRatio: '3:2',
    format: 'JPEG',
    altText: 'Classical marble composition of Lady Justice holding bronze scales in an architectural gallery.',
    classification: 'informative',
    optimisedVariants: 'Next.js responsive <Image> optimization',
  },
  {
    assetId: 'CLPA-IND-001',
    title: 'Contemporary Punjab District Court Complex Illustration',
    filename: 'punjab_court_complex_1797235431344.jpg',
    publicPath: '/src/assets/images/punjab_court_complex_1797235431344.jpg',
    source: 'Phase 01 Preserved Indian Practical Illustration',
    creator: 'Criminal Law Practice Academy — Developed by Shergill',
    licence: 'Proprietary Academy Educational Licence',
    usagePermissions: 'Contemporary Indian educational illustration depicting fictional anonymised court architecture.',
    attribution: 'Original Educational Illustration — Criminal Law Practice Academy (Developed by Shergill).',
    generationMethod: 'AI image generation (Phase 01)',
    provenanceType: 'contemporary-indian-illustration',
    isImaginedHistorical: false,
    width: 1200,
    height: 800,
    aspectRatio: '3:2',
    format: 'JPEG',
    altText: 'Contemporary Indian district court complex architecture representing Punjab district court learning context with no real litigants depicted.',
    classification: 'informative',
    optimisedVariants: 'Next.js responsive <Image> optimization',
  },
  {
    assetId: 'CLPA-IND-002',
    title: 'Indian Junior Advocate Chamber Desk Illustration',
    filename: 'advocate_chamber_desk_1797235433206.jpg',
    publicPath: '/src/assets/images/advocate_chamber_desk_1797235433206.jpg',
    source: 'Phase 01 Preserved Indian Practical Illustration',
    creator: 'Criminal Law Practice Academy — Developed by Shergill',
    licence: 'Proprietary Academy Educational Licence',
    usagePermissions: 'Contemporary Indian practical illustration; all briefs and documents are fictional/anonymised.',
    attribution: 'Original Educational Illustration — Criminal Law Practice Academy (Developed by Shergill).',
    generationMethod: 'AI image generation (Phase 01)',
    provenanceType: 'contemporary-indian-illustration',
    isImaginedHistorical: false,
    width: 1200,
    height: 800,
    aspectRatio: '3:2',
    format: 'JPEG',
    altText: 'An Indian criminal advocate chamber desk with bound bare acts, anonymised case briefs, and writing instruments.',
    classification: 'informative',
    optimisedVariants: 'Next.js responsive <Image> optimization',
  },
  {
    assetId: 'CLPA-IND-003',
    title: 'Forensic & Medico-Legal Evidence Practice Illustration',
    filename: 'forensic_evidence_lab_1797235433043.jpg',
    publicPath: '/src/assets/images/forensic_evidence_lab_1797235433043.jpg',
    source: 'Phase 01 Preserved Indian Practical Illustration',
    creator: 'Criminal Law Practice Academy — Developed by Shergill',
    licence: 'Proprietary Academy Educational Licence',
    usagePermissions: 'Contemporary Indian practical illustration for forensic and NDPS/evidence modules; no real case exhibits.',
    attribution: 'Original Educational Illustration — Criminal Law Practice Academy (Developed by Shergill).',
    generationMethod: 'AI image generation (Phase 01)',
    provenanceType: 'contemporary-indian-illustration',
    isImaginedHistorical: false,
    width: 1200,
    height: 800,
    aspectRatio: '3:2',
    format: 'JPEG',
    altText: 'Educational illustration of a forensic science workbench with anonymised evidence containers and seal verification notes.',
    classification: 'informative',
    optimisedVariants: 'Next.js responsive <Image> optimization',
  },
];

export function getMediaAssetById(assetId: string): MediaAssetEntry | undefined {
  return MEDIA_ASSET_REGISTRY.find((entry) => entry.assetId === assetId);
}
