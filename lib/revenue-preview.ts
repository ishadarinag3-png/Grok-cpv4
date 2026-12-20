export type PracticeRecord = {
  id: string;
  title: string;
  text: string;
  source: string;
  version: string;
  public: boolean;
  approved: boolean;
  withdrawn: boolean;
  private?: boolean;
};

export const PRODUCT_IDEAS = [
  { id: 'practice-pack', title: 'Practice packs', pa: 'ਅਭਿਆਸ ਪੈਕ', hi: 'अभ्यास पैक', examplePrice: '₹149 / pack', value: 'Reviewed learning exercises and original checklists.' },
  { id: 'advocate-studio', title: 'Advocate research studio', pa: 'ਵਕੀਲ ਖੋਜ ਸਟੂਡੀਓ', hi: 'अधिवक्ता शोध स्टूडियो', examplePrice: '₹299 / month', value: 'Verified research workspace and indexed hearing compilations.' },
  { id: 'chamber-studio', title: 'Chamber workspace', pa: 'ਚੈਂਬਰ ਵਰਕਸਪੇਸ', hi: 'चैंबर कार्यक्षेत्र', examplePrice: '₹999 / month', value: 'Proposed team research with isolated, permission-controlled workspaces.' },
] as const;

const FIXTURE_IDS = new Map(Array.from({ length: 6 }, (_, i) => [`DEMO-R${i + 1}`, `SIM37-C${i + 1}`]));

export function isPackFixture(record: PracticeRecord): boolean {
  return FIXTURE_IDS.has(record.id) && FIXTURE_IDS.get(record.id) === record.source &&
    record.version === '2026-12-18-demo-v1' &&
    record.public === true && record.approved === true &&
    record.withdrawn === false && record.private !== true &&
    typeof record.title === 'string' && record.title.trim().length > 0 &&
    typeof record.text === 'string' && record.text.startsWith('Fictional practice record.');
}

export function buildPracticePack(records: readonly PracticeRecord[], ids: readonly string[]) {
  if (ids.length === 0 || ids.length > 6 || new Set(ids).size !== ids.length) return null;
  const selected: PracticeRecord[] = [];
  for (const id of ids) {
    const matches = records.filter(record => record.id === id);
    if (matches.length !== 1 || !isPackFixture(matches[0])) return null;
    selected.push(matches[0]);
  }
  const entries = selected.map((record, i) => ({
    number: i + 1, id: record.id, title: record.title, text: record.text,
    source: record.source, version: record.version,
  }));
  const index = entries.map(entry => `${entry.number}. ${entry.title} [${entry.id}]`).join('\n');
  const content = entries.map(entry =>
    `${entry.number}. ${entry.title}\n${entry.text}\nFixture: ${entry.id} · ${entry.source} · ${entry.version}`
  ).join('\n\n');
  return {
    entries,
    text: `CRIMINAL LAW PRACTICE ACADEMY\nFICTIONAL TRAINING COMPILATION — NOT FOR COURT FILING\nNo real judgments or client materials.\n\nINDEX\n${index}\n\nRECORDS\n${content}\n`,
  };
}

export function moveEntry(ids: readonly string[], id: string, direction: -1 | 1): string[] {
  const next = [...ids];
  const index = next.indexOf(id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}
