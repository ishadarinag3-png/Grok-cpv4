# Media Asset & Artwork Provenance Registry (P02.09, P02.12–P02.15)

Programmatic registry source: `/lib/design/media-registry.ts` (live visual table at `/design-system#media-registry`).

## Registered Assets

| Asset ID | Filename | Source / Generation Method | Creator & Licence | Dimensions & Format | Classification | SHA-256 Checksum | Provenance & Disclosure |
|---|---|---|---|---|---|---|---|
| `CLPA-ART-001` | `src/assets/images/lady_justice_roman_1797246784503.jpg` | AI image generation (`generate_image`, Phase 02, 4:3 classical oil painting prompt) | Criminal Law Practice Academy — Developed by Shergill (Proprietary Academy Educational Licence) | 1200×900 (4:3) JPEG | Informative | `32607ab71e1dc1d62261885762d4405f620eefc3b2a8255ae3d8bd37272977e1` | Original Academy Artwork (black judicial robe, black blindfold, bronze scales, Roman colonnade). No court/government emblem implied. |
| `CLPA-ART-002` | `src/assets/images/julius_caesar_forum_1797246786439.jpg` | AI image generation (`generate_image`, Phase 02, 16:9 Roman civic discourse prompt) | Criminal Law Practice Academy — Developed by Shergill (Proprietary Academy Educational Licence) | 1408×768 (16:9) JPEG | Informative (Secondary Cultural Visual) | `e7ed8a7b3750b31a2a17c0c2735856079ab269499ac9d475b32d14560e802650` | **Imagined Historical Illustration**: Not documentary evidence, not an authenticated historical record, and not implying modern Indian criminal procedure derives from the depicted scene. |
| `CLPA-ART-003` | `src/assets/images/hero_lady_justice_1797235430174.jpg` | AI image generation (Phase 01 preserved asset) | Criminal Law Practice Academy — Developed by Shergill (Proprietary Academy Educational Licence) | 1200×800 (3:2) JPEG | Informative | `5352553cc4d3bd3ff562cf8d429e4296ace63335339d59c7e2b30c11320ce156` | Preserved Phase 01 classical marble artwork used in curriculum cards. |
| `CLPA-IND-001` | `src/assets/images/punjab_court_complex_1797235431344.jpg` | AI image generation (Phase 01 preserved Indian setting) | Criminal Law Practice Academy — Developed by Shergill (Proprietary Academy Educational Licence) | 1200×800 (3:2) JPEG | Informative | `ab412c4b07a8c7ef42127ec7dd82e4450d88571053b2d670e937fceaf49352a4` | Contemporary Indian court complex illustration; fictional/anonymised setting, no real litigants. |
| `CLPA-IND-002` | `src/assets/images/advocate_chamber_desk_1797235433206.jpg` | AI image generation (Phase 01 preserved Indian setting) | Criminal Law Practice Academy — Developed by Shergill (Proprietary Academy Educational Licence) | 1200×800 (3:2) JPEG | Informative | `fa03520226b8304b1febdcffdce06432fe40de05c5153f0b075863c9316e8f6f` | Contemporary Indian advocate chamber desk; anonymised bare acts & briefs only. |
| `CLPA-IND-003` | `src/assets/images/forensic_evidence_lab_1797235433043.jpg` | AI image generation (Phase 01 preserved Indian setting) | Criminal Law Practice Academy — Developed by Shergill (Proprietary Academy Educational Licence) | 1200×800 (3:2) JPEG | Informative | `f66ce1e548c0f6162b6b0f81781309ba682589d15844d1bafea40e3a72da00eb` | Contemporary Indian forensic practice workbench; anonymised containers, zero real case exhibits. |

## Policy Compliance
- Zero stock photos scraped from search engines or unverified external hosts (`unsplash`, `picsum`, etc.).
- Every `<Image>` renders via Next.js responsive image optimisation with `referrerPolicy="no-referrer"`, descriptive `alt` text, and an inline styled fallback container if an image ever fails to load.
- Future Indian practical illustrations (`P02.15`) must depict fictional persons and anonymised documents only.
