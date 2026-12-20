import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../../components/PrecedentInspectorPanel.tsx', import.meta.url), 'utf8');

describe('P07.10 — Citation Inspector review-state safeguards', () => {
  it('clears previous citation results and manual checks when input changes', () => {
    assert.match(source, /const handleCitationChange[\s\S]*?setResult\(null\)[\s\S]*?setCheckedSteps\(\{\}\)/);
    assert.match(source, /onChange=\{handleCitationChange\}/);
  });

  it('does not present manual checks as verified legal authority', () => {
    assert.match(source, /Checklist: \{completedCount\}\/\{PRECEDENT_INSPECTION_CHECKLIST.length\} checked/);
    assert.match(source, /Format recognition is not legal verification/);
  });

  it('disables checklist toggles until a citation format is recognized', () => {
    assert.match(source, /const canCheck = result !== null && result.detectedFormat !== 'UNRECOGNIZED'/);
    assert.match(source, /disabled=\{!canCheck\}/);
    assert.match(source, /if \(!canCheck\) return;/);
  });
});
