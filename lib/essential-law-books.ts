/**
 * Reference block: Essential Law Books & Bare Acts for Punjab Court Practice & Judiciary.
 * Drawn from the academy owner's research discussion on books for judiciary and practice.
 * English + Punjabi (Gurmukhi) only. Draft — Legal Verification Pending.
 * Publisher and edition details are not verified; readers should use the latest edition.
 */

export interface BookEntry {
  title: string;
  useEn: string;
  usePa: string;
}

export interface BookGroup {
  id: string;
  headingEn: string;
  headingPa: string;
  scope: 'criminal' | 'punjab' | 'civil-companion';
  entries: BookEntry[];
}

export const ESSENTIAL_BOOKS_STATUS = 'Draft — Legal Verification Pending';
export const ESSENTIAL_BOOKS_STATUS_PA = 'ਖਰੜਾ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ';

export const ESSENTIAL_BOOK_GROUPS: BookGroup[] = [
  {
    id: 'bare-acts',
    headingEn: 'Bare acts first',
    headingPa: 'ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਮੂਲ ਕਾਨੂੰਨ (ਬੇਅਰ ਐਕਟ)',
    scope: 'criminal',
    entries: [
      { title: 'Bharatiya Nyaya Sanhita, 2023; Bharatiya Nagarik Suraksha Sanhita, 2023; Bharatiya Sakshya Adhiniyam, 2023', useEn: 'Current codes for matters from 1 July 2024. Use official Gazette or India Code copies.', usePa: '1 ਜੁਲਾਈ 2024 ਤੋਂ ਦੇ ਮਾਮਲਿਆਂ ਲਈ ਮੌਜੂਦਾ ਸੰਹਿਤਾਵਾਂ. ਅਧਿਕਾਰਤ ਗਜ਼ਟ ਜਾਂ ਇੰਡੀਆ ਕੋਡ ਕਾਪੀਆਂ ਵਰਤੋ.' },
      { title: 'Indian Penal Code, 1860; Code of Criminal Procedure, 1973; Indian Evidence Act, 1872', useEn: 'Still needed for pending older matters and for reading earlier precedents.', usePa: 'ਪੁਰਾਣੇ ਵਿਚਾਰ-ਅਧੀਨ ਮਾਮਲਿਆਂ ਅਤੇ ਪਹਿਲਾਂ ਦੇ ਫ਼ੈਸਲੇ ਪੜ੍ਹਨ ਲਈ ਅਜੇ ਵੀ ਲੋੜੀਂਦੇ.' },
      { title: 'Special statutes: NDPS Act 1985, Punjab Excise Act 1914, Arms Act 1959, NI Act 1881, POCSO Act 2012, PC Act 1988', useEn: 'Daily special-statute dockets in Punjab. Check State amendments.', usePa: 'ਪੰਜਾਬ ਵਿੱਚ ਰੋਜ਼ਾਨਾ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨਾਂ ਦੇ ਮਾਮਲੇ. ਰਾਜ ਸੋਧਾਂ ਜਾਂਚੋ.' },
      { title: 'Punjab & Haryana High Court Rules and Orders', useEn: 'Court office, record, copying and process practice in Punjab trial courts.', usePa: 'ਪੰਜਾਬ ਦੀਆਂ ਹੇਠਲੀਆਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਦਫ਼ਤਰ, ਰਿਕਾਰਡ, ਨਕਲਾਂ ਅਤੇ ਤਾਮੀਲ ਦਾ ਅਭਿਆਸ.' },
    ],
  },
  {
    id: 'substantive-criminal',
    headingEn: 'Substantive criminal law (IPC / BNS)',
    headingPa: 'ਮੂਲ ਫ਼ੌਜਦਾਰੀ ਕਾਨੂੰਨ (IPC / BNS)',
    scope: 'criminal',
    entries: [
      { title: 'K.D. Gaur — Textbook on Indian Penal Code', useEn: 'Conceptual teaching: mental element and elements of offences.', usePa: 'ਸੰਕਲਪਕ ਅਧਿਆਪਨ: ਮਨੋਭਾਵ ਅਤੇ ਅਪਰਾਧਾਂ ਦੇ ਤੱਤ.' },
      { title: 'P.S.A. Pillai — Criminal Law', useEn: 'Distinguishing closely related offences, such as culpable homicide and murder.', usePa: 'ਨੇੜਲੇ ਅਪਰਾਧਾਂ ਵਿੱਚ ਫ਼ਰਕ, ਜਿਵੇਂ ਅਪਰਾਧਿਕ ਮਨੁੱਖ-ਵੱਢ ਅਤੇ ਕਤਲ.' },
      { title: 'Ratanlal & Dhirajlal — The Indian Penal Code / The Bharatiya Nyaya Sanhita', useEn: 'Section-wise desk reference for trial courts.', usePa: 'ਹੇਠਲੀਆਂ ਅਦਾਲਤਾਂ ਲਈ ਧਾਰਾਵਾਰ ਹਵਾਲਾ ਪੁਸਤਕ.' },
      { title: 'Sir Hari Singh Gour — Penal Law of India', useEn: 'Multi-volume commentary used in complex trials and appeals.', usePa: 'ਗੁੰਝਲਦਾਰ ਮੁਕੱਦਮਿਆਂ ਅਤੇ ਅਪੀਲਾਂ ਵਿੱਚ ਵਰਤੀ ਜਾਂਦੀ ਕਈ ਜਿਲਦਾਂ ਵਾਲੀ ਟੀਕਾ.' },
    ],
  },
  {
    id: 'criminal-procedure',
    headingEn: 'Criminal procedure (CrPC / BNSS)',
    headingPa: 'ਫ਼ੌਜਦਾਰੀ ਕਾਰਜਵਿਧੀ (CrPC / BNSS)',
    scope: 'criminal',
    entries: [
      { title: 'R.V. Kelkar — Criminal Procedure', useEn: 'Procedure principles: arrest, bail, investigation, cognizance, charge and fair trial.', usePa: 'ਕਾਰਜਵਿਧੀ ਦੇ ਸਿਧਾਂਤ: ਗ੍ਰਿਫ਼ਤਾਰੀ, ਜ਼ਮਾਨਤ, ਤਫ਼ਤੀਸ਼, ਸੰਗਿਆਨ, ਦੋਸ਼ ਆਇਦ ਕਰਨਾ ਅਤੇ ਨਿਰਪੱਖ ਮੁਕੱਦਮਾ.' },
      { title: 'Sarkar — The Code of Criminal Procedure / BNSS', useEn: 'Practice commentary for bail, discharge, revision and quashing.', usePa: 'ਜ਼ਮਾਨਤ, ਡਿਸਚਾਰਜ, ਨਿਗਰਾਨੀ ਅਤੇ ਰੱਦ ਕਰਨ ਲਈ ਅਭਿਆਸ ਟੀਕਾ.' },
      { title: 'B.B. Mitra — Code of Criminal Procedure', useEn: 'Trial procedure, witnesses and charge in district and sessions courts.', usePa: 'ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਸੈਸ਼ਨ ਅਦਾਲਤਾਂ ਵਿੱਚ ਮੁਕੱਦਮੇ ਦੀ ਕਾਰਜਵਿਧੀ, ਗਵਾਹ ਅਤੇ ਦੋਸ਼.' },
      { title: 'Sohoni — Code of Criminal Procedure', useEn: 'Detailed procedural commentary.', usePa: 'ਕਾਰਜਵਿਧੀ ਦੀ ਵਿਸਤ੍ਰਿਤ ਟੀਕਾ.' },
    ],
  },
  {
    id: 'evidence',
    headingEn: 'Law of evidence (IEA / BSA)',
    headingPa: 'ਸਬੂਤ ਦਾ ਕਾਨੂੰਨ (IEA / BSA)',
    scope: 'criminal',
    entries: [
      { title: 'Dr. Avtar Singh — Principles of the Law of Evidence', useEn: 'Relevancy, admissibility, burden of proof and presumptions.', usePa: 'ਸੰਬੰਧਤਾ, ਗ੍ਰਹਿਣਯੋਗਤਾ, ਸਬੂਤ ਦਾ ਭਾਰ ਅਤੇ ਧਾਰਨਾਵਾਂ.' },
      { title: 'Batuk Lal — The Law of Evidence', useEn: 'Structured notes used for judicial examination preparation.', usePa: 'ਨਿਆਂਇਕ ਪ੍ਰੀਖਿਆ ਦੀ ਤਿਆਰੀ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਤਰਤੀਬਵਾਰ ਨੋਟ.' },
      { title: 'Sarkar — Law of Evidence / Bharatiya Sakshya Adhiniyam', useEn: 'Trial objections, cross-examination, electronic and expert evidence.', usePa: 'ਮੁਕੱਦਮੇ ਵਿੱਚ ਇਤਰਾਜ਼, ਜਿਰ੍ਹਾ, ਇਲੈਕਟ੍ਰਾਨਿਕ ਅਤੇ ਮਾਹਿਰ ਸਬੂਤ.' },
      { title: 'Ratanlal & Dhirajlal — The Law of Evidence; Woodroffe & Ameer Ali — Law of Evidence', useEn: 'Further commentaries for practice.', usePa: 'ਅਭਿਆਸ ਲਈ ਹੋਰ ਟੀਕਾਵਾਂ.' },
    ],
  },
  {
    id: 'punjab-local',
    headingEn: 'Punjab local and special laws often met in practice',
    headingPa: 'ਅਭਿਆਸ ਵਿੱਚ ਅਕਸਰ ਆਉਣ ਵਾਲੇ ਪੰਜਾਬ ਦੇ ਸਥਾਨਕ ਅਤੇ ਵਿਸ਼ੇਸ਼ ਕਾਨੂੰਨ',
    scope: 'punjab',
    entries: [
      { title: 'Punjab Excise Act, 1914; NDPS Act, 1985; Arms Act, 1959', useEn: 'Recovery, sampling, link evidence and case property.', usePa: 'ਬਰਾਮਦਗੀ, ਨਮੂਨੇ, ਕੜੀ ਸਬੂਤ ਅਤੇ ਕੇਸ ਮਾਲ.' },
      { title: 'Punjab Travel Professionals Regulation law', useEn: 'Travel-agent licensing matters. Official district material shows the earlier Punjab Prevention of Human Smuggling Act, 2012 was renamed; see the Phase 19 note.', usePa: 'ਟਰੈਵਲ ਏਜੰਟ ਲਾਇਸੈਂਸ ਮਾਮਲੇ. ਅਧਿਕਾਰਤ ਜ਼ਿਲ੍ਹਾ ਸਮੱਗਰੀ ਦੱਸਦੀ ਹੈ ਕਿ ਪਹਿਲਾਂ ਦੇ ਪੰਜਾਬ ਪ੍ਰੀਵੈਨਸ਼ਨ ਆਫ਼ ਹਿਊਮਨ ਸਮਗਲਿੰਗ ਐਕਟ, 2012 ਦਾ ਨਾਂ ਬਦਲਿਆ ਗਿਆ; ਪੜਾਅ 19 ਦਾ ਨੋਟ ਵੇਖੋ.' },
      { title: 'Punjab Good Conduct Prisoners (Temporary Release) Act, 1962', useEn: 'Parole and furlough challenges.', usePa: 'ਪੈਰੋਲ ਅਤੇ ਫ਼ਰਲੋ ਨੂੰ ਚੁਣੌਤੀਆਂ.' },
      { title: 'Negotiable Instruments Act, 1881, s. 138', useEn: 'Cheque dishonour complaints before Judicial Magistrates.', usePa: 'ਨਿਆਂਇਕ ਮੈਜਿਸਟ੍ਰੇਟਾਂ ਅੱਗੇ ਚੈੱਕ ਅਣ-ਅਦਾਇਗੀ ਦੀਆਂ ਸ਼ਿਕਾਇਤਾਂ.' },
    ],
  },
  {
    id: 'civil-companions',
    headingEn: 'Civil companions (outside the criminal core)',
    headingPa: 'ਸਿਵਲ ਸਾਥੀ ਪੁਸਤਕਾਂ (ਫ਼ੌਜਦਾਰੀ ਮੂਲ ਤੋਂ ਬਾਹਰ)',
    scope: 'civil-companion',
    entries: [
      { title: 'C.K. Takwani — Civil Procedure with Limitation Act; Mulla — The Code of Civil Procedure; Sarkar — Code of Civil Procedure', useEn: 'Civil procedure and limitation.', usePa: 'ਸਿਵਲ ਕਾਰਜਵਿਧੀ ਅਤੇ ਮਿਆਦ.' },
      { title: 'Dr. Avtar Singh — Law of Contract and Specific Relief; Pollock & Mulla — The Indian Contract Act and Specific Relief Act', useEn: 'Contract and specific relief.', usePa: 'ਇਕਰਾਰਨਾਮਾ ਅਤੇ ਵਿਸ਼ੇਸ਼ ਰਾਹਤ.' },
      { title: 'Mulla — The Transfer of Property Act; Dr. R.K. Sinha — The Transfer of Property Act', useEn: 'Transfer of property.', usePa: 'ਜਾਇਦਾਦ ਦਾ ਤਬਾਦਲਾ.' },
      { title: 'Mogha — Law of Pleadings; P.S. Narayana — Civil Pleadings and Practice', useEn: 'Pleadings and conveyancing.', usePa: 'ਪਲੀਡਿੰਗ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਲਿਖਣਾ.' },
      { title: 'Rattigan — Digest of Customary Law in Punjab', useEn: 'Customary questions in Punjab civil and revenue matters.', usePa: 'ਪੰਜਾਬ ਦੇ ਸਿਵਲ ਅਤੇ ਮਾਲ ਮਾਮਲਿਆਂ ਵਿੱਚ ਰਿਵਾਜੀ ਸਵਾਲ.' },
    ],
  },
];
