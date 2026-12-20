import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { CHAPTERS } from '../../lib/advanced-practice/catalogue';
import { ADVANCED_LESSON_BODIES, ADVANCED_LESSON_STATUS, ADVANCED_LESSON_STATUS_PA } from '../../lib/advanced-practice/lesson-bodies';
import { TERMS } from '../../lib/advanced-practice/glossary';
import { SPECIAL_STATUTE_LESSONS } from '../../lib/practice-lab/special-statute-lessons';
import { PHASE18_PRACTICE_SUPPLEMENT, PHASE18_PRACTICE_SUPPLEMENT_STATUS } from '../../lib/phase18-practice-supplement';
import { ESSENTIAL_BOOK_GROUPS, ESSENTIAL_BOOKS_STATUS } from '../../lib/essential-law-books';

const DEVANAGARI = /[\u0900-\u097F]/;
const root = join(__dirname, '..', '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

const BODY_IDS = [
  'ADV21.01', 'ADV21.03', 'ADV21.04', 'ADV21.05',
  'ADV22.01', 'ADV22.02', 'ADV22.03', 'ADV22.04', 'ADV22.05',
  'ADV22.06', 'ADV22.07', 'ADV22.08', 'ADV22.09', 'ADV22.10',
];

function pipeTableLines(s: string) {
  return s.split('\n').filter((l) => /^\s*\|/.test(l));
}

describe('Gemini Wave 1 — Advanced Practice Phase 21/22 lesson bodies', () => {
  it('provides exactly the 14 planned bilingual draft bodies and merges them into the catalogue', () => {
    for (const id of BODY_IDS) assert.ok(id in ADVANCED_LESSON_BODIES, `Wave 1 missing ${id}`);
    for (const id of BODY_IDS) {
      const ch = CHAPTERS.find((c) => c.id === id);
      assert.ok(ch, id + ' exists');
      assert.ok(ch!.contentEn && ch!.contentEn.length > 1500, id + ' English body');
      assert.ok(ch!.contentPa && ch!.contentPa.length > 1500, id + ' Punjabi body');
      assert.equal(ch!.editorialStage, 'draft');
      assert.ok(ch!.contentEn!.includes(ADVANCED_LESSON_STATUS), id + ' EN draft banner');
      assert.ok(ch!.contentPa!.includes(ADVANCED_LESSON_STATUS_PA), id + ' PA draft banner');
      assert.ok(/[\u0A00-\u0A7F]/.test(ch!.contentPa!), id + ' PA is Gurmukhi');
    }
  });

  it('leaves all other Advanced Practice chapters without a lesson body', () => {
    const withBody = CHAPTERS.filter((c) => c.contentEn || c.contentPa).map((c) => c.id);
    assert.deepEqual(withBody.sort(), Object.keys(ADVANCED_LESSON_BODIES).sort());
    assert.equal(CHAPTERS.length, 110);
  });

  it('keeps lesson bodies free of Devanagari (including danda), pipe tables and good_law', () => {
    for (const [id, b] of Object.entries(ADVANCED_LESSON_BODIES)) {
      for (const s of [b.contentEn, b.contentPa]) {
        assert.ok(!DEVANAGARI.test(s), id + ' has Devanagari');
        assert.equal(pipeTableLines(s).length, 0, id + ' has pipe table');
        assert.ok(!s.includes('good_law'), id);
      }
    }
  });

  it('marks unverified rules and local desk practice explicitly', () => {
    const all = Object.values(ADVANCED_LESSON_BODIES).map((b) => b.contentEn).join('\n');
    assert.ok(all.includes('VERIFICATION PENDING'));
    assert.ok(all.includes('PENDING LOCAL VERIFICATION'));
    assert.ok(all.includes('Punjab Courts Act'));
    assert.ok(/BNSS/.test(ADVANCED_LESSON_BODIES['ADV21.01'].contentEn + ADVANCED_LESSON_BODIES['ADV21.03'].contentEn + ADVANCED_LESSON_BODIES['ADV21.05'].contentEn));
    assert.ok(ADVANCED_LESSON_BODIES['ADV22.08'].contentEn.length > 2000);
  });

  it('renders the optional lesson body in the chapter reader with the draft banner', () => {
    const src = read('components/advanced-practice/ChapterReader.tsx');
    assert.ok(src.includes('contentEn'));
    assert.ok(src.includes('contentPa'));
    assert.ok(src.includes('ADVANCED_LESSON_STATUS'));
    assert.ok(!DEVANAGARI.test(src));
  });
});

describe('Gemini Wave 1 — glossary additions', () => {
  const added = ['Peshkar', 'Muhafizkhana', 'Muhafiz', 'Nakal Khana', 'Nakal Navis', 'Tameel Kuninda', 'Kurk Amin', 'Basta', 'Basta Bardar', 'Misl Ahlmad', 'Sangian (cognizance)', 'Bakshikhana', 'Shakh'];
  it('adds the Punjab court and procedure terms with Gurmukhi forms', () => {
    for (const term of added) {
      const t = TERMS.find((x) => x.term === term);
      assert.ok(t, term + ' present');
      assert.ok(/[\u0A00-\u0A7F]/.test(t!.pa), term + ' Punjabi');
    }
    assert.ok(TERMS.some((x) => x.pa.includes('ਸੰਗਿਆਨ')));
    assert.equal(new Set(TERMS.map((x) => x.id)).size, TERMS.length);
  });
  it('keeps the glossary free of Devanagari including the danda', () => {
    for (const t of TERMS) {
      for (const s of [t.term, t.pa, t.english, t.meaningPa, t.context]) assert.ok(!DEVANAGARI.test(s), t.term);
    }
  });
});

describe('Gemini Wave 1 — NDPS and Excise supplements', () => {
  it('adds cannabis and section 32A supplements to NDPS and a cross-reference to Punjab Excise', () => {
    const ndps = SPECIAL_STATUTE_LESSONS['ndps'];
    const ids = (ndps.supplements ?? []).map((s) => s.id);
    assert.ok(ids.includes('ndps-cannabis-definitions'));
    assert.ok(ids.includes('ndps-32a-constitutional-clemency'));
    const exc = SPECIAL_STATUTE_LESSONS['punjab-excise'];
    assert.ok((exc.supplements ?? []).some((s) => s.id === 'excise-bhang-cross-reference'));
  });

  it('covers the verified cannabis definitions, pardon provisions and verification labels', () => {
    const sup = SPECIAL_STATUTE_LESSONS['ndps'].supplements ?? [];
    const en = sup.map((s) => s.titleEn + '\n' + s.en).join('\n');
    for (const needle of ['2(iii)', '2(iv)', '2(xii)', '32A', 'Article 72', 'Article 161', 'bhang, saddhi or ganja', 'S.O. 1055(E)', 'Gurdial Singh', 'Arjun Singh', 'Dadu', 'Maru Ram', 'FICTIONAL EDUCATIONAL SPECIMEN · FILING-READY: FALSE', 'Draft — Legal Verification Pending']) {
      assert.ok(en.includes(needle), 'missing ' + needle);
    }
    assert.ok(en.includes('VERIFICATION PENDING'));
    for (const s of sup) {
      assert.ok(s.titlePa && s.pa, s.id + ' Punjabi');
      assert.ok(/[\u0A00-\u0A7F]/.test(s.pa), s.id + ' Gurmukhi');
    }
  });

  it('keeps every supplement bilingual, script-pure and table-free', () => {
    for (const [key, lesson] of Object.entries(SPECIAL_STATUTE_LESSONS)) {
      for (const s of lesson.supplements ?? []) {
        for (const text of [s.titleEn, s.titlePa, s.en, s.pa]) {
          assert.ok(!DEVANAGARI.test(text), key + '/' + s.id + ' Devanagari');
          assert.equal(pipeTableLines(text).length, 0, key + '/' + s.id + ' pipe table');
          assert.ok(!text.includes('good_law'));
        }
      }
    }
    const client = read('components/practice-lab/SpecialStatutesClient.tsx');
    assert.ok(client.includes('supplements'));
  });
});

describe('Gemini Wave 1 — Phase 18 supplement and books reference', () => {
  it('adds the motor accident practice points in English and Punjabi with draft labels', () => {
    assert.equal(PHASE18_PRACTICE_SUPPLEMENT.length, 7);
    assert.equal(new Set(PHASE18_PRACTICE_SUPPLEMENT.map((p) => p.id)).size, 7);
    const en = PHASE18_PRACTICE_SUPPLEMENT.map((p) => p.headingEn + p.en + p.verification).join('\n');
    for (const needle of ['166(3)', '159', '146', 'VERIFICATION PENDING']) assert.ok(en.includes(needle), 'missing ' + needle);
    assert.equal(PHASE18_PRACTICE_SUPPLEMENT_STATUS, 'Draft — Legal Verification Pending');
    for (const p of PHASE18_PRACTICE_SUPPLEMENT) {
      assert.ok(/[\u0A00-\u0A7F]/.test(p.pa) && /[\u0A00-\u0A7F]/.test(p.headingPa), p.id);
      for (const s of [p.headingEn, p.headingPa, p.en, p.pa, p.verification]) {
        assert.ok(!DEVANAGARI.test(s), p.id);
        assert.equal(pipeTableLines(s).length, 0, p.id);
      }
    }
  });

  it('publishes a bilingual essential books reference focused on criminal and Punjab practice', () => {
    assert.equal(ESSENTIAL_BOOKS_STATUS, 'Draft — Legal Verification Pending');
    assert.ok(ESSENTIAL_BOOK_GROUPS.some((g) => g.scope === 'criminal'));
    assert.ok(ESSENTIAL_BOOK_GROUPS.some((g) => g.scope === 'punjab'));
    assert.ok(ESSENTIAL_BOOK_GROUPS.some((g) => g.scope === 'civil-companion'));
    for (const g of ESSENTIAL_BOOK_GROUPS) {
      assert.ok(/[\u0A00-\u0A7F]/.test(g.headingPa), g.id);
      assert.ok(!DEVANAGARI.test(g.headingPa + g.headingEn), g.id);
      assert.ok(g.entries.length > 0);
      for (const e of g.entries) {
        assert.ok(/[\u0A00-\u0A7F]/.test(e.usePa), e.title);
        assert.ok(!DEVANAGARI.test(e.title + e.useEn + e.usePa), e.title);
        assert.ok(!e.title.includes('|'));
      }
    }
  });

  it('mounts both new blocks on the courses page and records the Travel Professionals title note', () => {
    const courses = read('components/CoursesDirectoryClient.tsx');
    assert.ok(courses.includes('<Phase18PracticeSupplement />'));
    assert.ok(courses.includes('<EssentialLawBooksReference />'));
    const p19 = read('lib/phase19-punjab-special-cyber-financial.ts');
    assert.ok(p19.includes('Title note: official Sangrur district'));
    assert.ok(p19.includes('ਨਾਂ ਬਾਰੇ ਨੋਟ'));
    assert.ok(!DEVANAGARI.test(p19.slice(p19.indexOf('Title note') - 50, p19.indexOf('Title note') + 1600)));
  });
});
