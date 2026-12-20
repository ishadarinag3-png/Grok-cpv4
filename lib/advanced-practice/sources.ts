export const SOURCES = {
  bnss: {name:'India Code · BNSS 2023',url:'https://www.indiacode.nic.in/bitstream/123456789/20335/1/a2023-46.pdf'},
  bsa: {name:'India Code · BSA 2023',url:'https://www.indiacode.nic.in/indiacode/bitstream/123456789/20063/1/aa202347.pdf'},
  codes: {name:'India Code · statutes and historical Acts',url:'https://www.indiacode.nic.in/'},
  hc3: {name:'P&H High Court · Rules and Orders Vol. III (criminal courts)',url:'https://highcourtchd.gov.in/spl/cpr/volumes/FRD_Volume3.pdf'},
  hc4: {name:'P&H High Court · Rules and Orders Vol. IV',url:'https://highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol4.php'},
  custody: {name:'P&H High Court · Vol. IV Ch. 19 Part A, record custody',url:'https://highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol-iv-pdf/Volume%20IV%2C%20Chapter%2019%20Part%20A.pdf'},
  evidence: {name:'P&H High Court · Vol. III Ch. 1 Part E, evidence records',url:'https://www.highcourtchd.gov.in/sub_pages/left_menu/Rules_orders/high_court_rules/vol-III-pdf/chap1partE.pdf'},
  ecourts: {name:'eCourts · official search help',url:'https://services.ecourts.gov.in/App/apphelp.html'},
  sangrur: {name:'District Court Sangrur · verify local information',url:'https://sangrur.dcourts.gov.in/'},
  police: {name:'Punjab Police · PPR Vol. III',url:'https://barnala.punjabpolice.gov.in/uploads/pdf-legal-corner/026-Punjab-Police-RulesVol.-III.pdf'},
  hc: {name:'Punjab and Haryana High Court',url:'https://highcourtchd.gov.in/'},
  sci: {name:'Supreme Court of India',url:'https://www.sci.gov.in/'},
  pro: {name:'Cornell LII · pro tanto (lexical reference)',url:'https://www.law.cornell.edu/wex/pro_tanto'},
  quid: {name:'Cornell LII · quid pro quo (lexical reference)',url:'https://www.law.cornell.edu/wex/quid_pro_quo'},
} as const;
export type SourceId=keyof typeof SOURCES;
