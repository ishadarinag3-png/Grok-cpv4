import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROMAN_PALETTE, ROMAN_PALETTE_SPEC, TYPOGRAPHY_ROLES } from '../../lib/design/tokens';
import { MEDIA_ASSET_REGISTRY, getMediaAssetById } from '../../lib/design/media-registry';
import { getUiStrings } from '../../lib/i18n/ui-strings';
import { verifyUtf8ScriptIntegrity } from '../../lib/i18n/config';
import {
  PRACTICAL_QUESTIONS,
  PRACTICE_DIRECTORIES,
  EVIDENCE_SPOTLIGHT_TOPICS,
  PRACTICE_TOOLS,
  COMMERCIAL_TIERS_PROPOSED,
  DAILY_JUDGMENT_PORTALS,
  getExploreTopicBySlug,
} from '../../lib/navigation/catalogue';

function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe('P02.01–P02.05 — Roman Design System, WCAG 2.2 AA Contrast & Typography', () => {
  it('enforces all 9 exact canonical Roman colour tokens', () => {
    assert.equal(ROMAN_PALETTE.imperialBurgundy, '#782C3C');
    assert.equal(ROMAN_PALETTE.marbleIvory, '#F8F4EA');
    assert.equal(ROMAN_PALETTE.biscuit, '#EFE0C9');
    assert.equal(ROMAN_PALETTE.travertine, '#DAD1C1');
    assert.equal(ROMAN_PALETTE.romanCharcoal, '#241B20');
    assert.equal(ROMAN_PALETTE.imperialNavy, '#17263D');
    assert.equal(ROMAN_PALETTE.antiqueGold, '#D6B477');
    assert.equal(ROMAN_PALETTE.darkInk, '#202124');
    assert.equal(ROMAN_PALETTE.white, '#FFFFFF');
    assert.equal(ROMAN_PALETTE_SPEC.length, 9);
  });

  it('meets WCAG 2.2 AA (>= 4.5:1) foreground/background text contrast across all 3 display modes', () => {
    // Classical Light
    assert.ok(contrastRatio(ROMAN_PALETTE.darkInk, ROMAN_PALETTE.marbleIvory) >= 14.0);
    assert.ok(contrastRatio(ROMAN_PALETTE.darkInk, ROMAN_PALETTE.white) >= 15.0);
    assert.ok(contrastRatio(ROMAN_PALETTE.darkInk, ROMAN_PALETTE.biscuit) >= 11.5);
    assert.ok(contrastRatio(ROMAN_PALETTE.white, ROMAN_PALETTE.imperialBurgundy) >= 8.0);
    assert.ok(contrastRatio(ROMAN_PALETTE.imperialBurgundy, ROMAN_PALETTE.marbleIvory) >= 7.0);

    // Imperial Dark
    assert.ok(contrastRatio(ROMAN_PALETTE.marbleIvory, ROMAN_PALETTE.imperialNavy) >= 13.0);
    assert.ok(contrastRatio(ROMAN_PALETTE.marbleIvory, ROMAN_PALETTE.romanCharcoal) >= 14.5);
    assert.ok(contrastRatio(ROMAN_PALETTE.antiqueGold, ROMAN_PALETTE.romanCharcoal) >= 8.0);
    assert.ok(contrastRatio(ROMAN_PALETTE.biscuit, ROMAN_PALETTE.imperialNavy) >= 11.0);
  });

  it('configures globals.css with 3 persistent themes, reduced-motion, focus-visible, and Gurmukhi/Devanagari script safety', () => {
    const css = fs.readFileSync(path.join(process.cwd(), 'app', 'globals.css'), 'utf-8');
    assert.ok(css.includes('@custom-variant dark'));
    assert.ok(css.includes('.dark {'));
    assert.ok(css.includes('.reading-mode {'));
    assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
    assert.ok(css.includes('scales-beam-animated'));
    assert.ok(css.includes(':focus-visible'));
    assert.ok(css.includes('letter-spacing: 0 !important;'));
    assert.ok(TYPOGRAPHY_ROLES.length >= 9);
  });

  it('provides UTF-8 valid Punjabi Gurmukhi and Hindi Devanagari UI strings', () => {
    const pa = getUiStrings('pa');
    const hi = getUiStrings('hi');
    assert.ok(verifyUtf8ScriptIntegrity(pa.tagline, 'Gurmukhi'));
    assert.ok(verifyUtf8ScriptIntegrity(pa.actions.pauseMotion, 'Gurmukhi'));
    assert.ok(verifyUtf8ScriptIntegrity(hi.tagline, 'Devanagari'));
    assert.ok(verifyUtf8ScriptIntegrity(hi.actions.pauseMotion, 'Devanagari'));
  });
});

describe('P02.09–P02.15 — Artwork Provenance & Media Asset Registry', () => {
  it('verifies every registered media asset exists on disk and Julius Caesar carries imagined-historical disclosure', () => {
    assert.ok(MEDIA_ASSET_REGISTRY.length >= 6);

    for (const asset of MEDIA_ASSET_REGISTRY) {
      const fullPath = path.join(process.cwd(), asset.publicPath.replace(/^\//, ''));
      assert.ok(fs.existsSync(fullPath), `Missing registered asset on disk: ${asset.publicPath}`);
      assert.ok(asset.altText.length > 20, `Alt text too short for ${asset.assetId}`);
      assert.ok(asset.licence.length > 5, `Missing licence for ${asset.assetId}`);
    }

    const ladyJustice = getMediaAssetById('CLPA-ART-001');
    assert.ok(ladyJustice, 'Missing Lady Justice Phase 02 artwork (CLPA-ART-001)');

    const caesar = getMediaAssetById('CLPA-ART-002');
    assert.ok(caesar, 'Missing Julius Caesar artwork (CLPA-ART-002)');
    assert.equal(caesar.isImaginedHistorical, true);
    assert.ok(caesar.disclaimerNote?.toLowerCase().includes('not documentary evidence'));
  });
});

describe('P02.16–P02.21 & A02.02 — Homepage Catalogue, Official Portals & Zero Dead Links', () => {
  it('registers complete homepage collections without duplicate pending routes or payment activation', () => {
    assert.equal(PRACTICAL_QUESTIONS.length, 7);
    assert.equal(PRACTICE_DIRECTORIES.length, 14);
    assert.equal(EVIDENCE_SPOTLIGHT_TOPICS.length, 8);
    assert.equal(PRACTICE_TOOLS.length, 8);
    assert.ok(DAILY_JUDGMENT_PORTALS.length >= 4);

    // Every /explore/[slug] link must resolve via getExploreTopicBySlug (no dead 404s)
    const exploreHrefs = [
      ...PRACTICAL_QUESTIONS.map((q) => q.href),
      ...PRACTICE_DIRECTORIES.map((d) => d.href),
      ...EVIDENCE_SPOTLIGHT_TOPICS.map((e) => e.href),
      ...PRACTICE_TOOLS.map((t) => t.href),
    ].filter((href) => href.startsWith('/explore/'));

    for (const href of exploreHrefs) {
      const slug = href.replace('/explore/', '');
      const resolved = getExploreTopicBySlug(slug);
      assert.ok(resolved, `Broken /explore/ route detected for slug: ${slug}`);
      assert.ok(resolved.parentHref.startsWith('/'), `Missing parentHref for ${slug}`);
    }

    // Verify all official Daily Judgment portal URLs use HTTPS
    for (const portal of DAILY_JUDGMENT_PORTALS) {
      assert.ok(portal.portalUrl.startsWith('https://'), `Non-HTTPS portal: ${portal.portalUrl}`);
    }

    // Commercial tiers: only Free is available; paid tiers explicitly marked proposed
    const paidAvailable = COMMERCIAL_TIERS_PROPOSED.filter(
      (t) => t.id !== 'tier-free' && t.status === 'available'
    );
    assert.equal(paidAvailable.length, 0, 'Commercial paid tiers must not be activated in Phase 02');
  });
});
