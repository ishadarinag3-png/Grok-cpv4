import type { LanguageMode } from './legal-data';
import {
  canPersistToUnencryptedLocalStorage,
  type EditorialStage,
} from './legal-verification';
import {
  STATUTORY_MAPPINGS,
  type LocalizedField,
  type StatutoryMappingRecord,
} from './statutory-comparison';

export type SimulatorForumId = 'sangrur-sessions' | 'sunam-sdjm' | 'ph-high-court-practice';

export type ChoiceRating = 'strong' | 'risky' | 'improper';

export type SpeakerRole = 'Bench' | 'Public Prosecutor' | 'Witness' | 'Court Reader';

export interface SimulatorForum {
  id: SimulatorForumId;
  name: LocalizedField;
  benchLabel: LocalizedField;
  locality: string;
}

export interface SimulatorChoice {
  id: string;
  label: LocalizedField;
  rating: ChoiceRating;
  points: number;
  feedback: LocalizedField;
  proceduralPrinciple: LocalizedField;
}

export interface SimulatorStep {
  id: string;
  stepNumber: number;
  stageTitle: LocalizedField;
  speakerRole: SpeakerRole;
  prompt: LocalizedField;
  linkedStatutoryId?: string;
  choices: [SimulatorChoice, SimulatorChoice, SimulatorChoice];
}

export interface SimulatorScenario {
  id: string;
  forumId: SimulatorForumId;
  title: LocalizedField;
  subtitle: LocalizedField;
  caseFactSummary: LocalizedField;
  fictionalSimulation: true;
  editorialStage: EditorialStage;
  verificationStatus: 'unverified';
  filingReady: false;
  notLegalAdvice: true;
  linkedStatutoryIds: string[];
  steps: SimulatorStep[];
}

export interface StepSelectionInput {
  stepId: string;
  choiceId: string;
}

export type DecisionEvaluationResult =
  | {
      ok: true;
      scenarioId: string;
      stepId: string;
      choiceId: string;
      rating: ChoiceRating;
      pointsAwarded: number;
      maxStepPoints: number;
      feedback: LocalizedField;
      proceduralPrinciple: LocalizedField;
      linkedStatutoryId?: string;
      fictionalSimulation: true;
      filingReady: false;
    }
  | {
      ok: false;
      error: string;
    };

export type DebriefEvaluationResult =
  | {
      ok: true;
      scenarioId: string;
      totalScore: number;
      maxScore: number;
      percentage: number;
      band: 'procedural_strength' | 'needs_procedural_refinement' | 'high_procedural_risk';
      fictionalSimulation: true;
      filingReady: false;
      notLegalAdvice: true;
      editorialStage: EditorialStage;
      disclaimer: string;
      stepResults: Array<{
        stepId: string;
        choiceId: string;
        rating: ChoiceRating;
        pointsAwarded: number;
        maxStepPoints: number;
      }>;
    }
  | {
      ok: false;
      error: string;
    };

export const COURTROOM_SIMULATOR_DISCLAIMER =
  'FICTIONAL EDUCATIONAL SIMULATION (DRAFT / UNVERIFIED) — NOT LEGAL ADVICE AND NOT COURT-FILING READY. All fact patterns are synthetic training drills for Punjab criminal practice. Verify every statutory provision (BNS/BNSS/BSA vs. IPC/CrPC/IEA) and official court order before advising a client or appearing in court.';

export const SIMULATOR_FORUMS: SimulatorForum[] = [
  {
    id: 'sangrur-sessions',
    name: {
      en: 'Court of Sessions Judge, Sangrur',
      pa: 'ਸੈਸ਼ਨ ਜੱਜ ਦੀ ਅਦਾਲਤ, ਸੰਗਰੂਰ',
      hi: 'सत्र न्यायाधीश न्यायालय, संगरूर',
    },
    benchLabel: {
      en: 'Learned Sessions Judge, Sangrur',
      pa: 'ਮਾਨਯੋਗ ਸੈਸ਼ਨ ਜੱਜ, ਸੰਗਰੂਰ',
      hi: 'माननीय सत्र न्यायाधीश, संगरूर',
    },
    locality: 'Sangrur District Courts, Punjab',
  },
  {
    id: 'sunam-sdjm',
    name: {
      en: 'Sub-Divisional Judicial Magistrate, Sunam',
      pa: 'ਸਬ-ਡਿਵੀਜ਼ਨਲ ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟ੍ਰੇਟ, ਸੁਨਾਮ',
      hi: 'उप-मंडल न्यायिक मजिस्ट्रेट, सुनाम',
    },
    benchLabel: {
      en: 'Learned SDJM, Sunam',
      pa: 'ਮਾਨਯੋਗ ਐਸ.ਡੀ.ਜੇ.ਐਮ., ਸੁਨਾਮ',
      hi: 'माननीय एस.डी.जे.एम., सुनाम',
    },
    locality: 'Sunam Court Complex, Punjab',
  },
  {
    id: 'ph-high-court-practice',
    name: {
      en: 'Punjab & Haryana Criminal Trial Practice Drill',
      pa: 'ਪੰਜਾਬ ਅਤੇ ਹਰਿਆਣਾ ਫੌਜਦਾਰੀ ਟ੍ਰਾਇਲ ਅਭਿਆਸ',
      hi: 'पंजाब एवं हरियाणा आपराधिक विचारण अभ्यास',
    },
    benchLabel: {
      en: 'Presiding Trial Judge (Punjab Practice)',
      pa: 'ਪ੍ਰੀਜ਼ਾਈਡਿੰਗ ਟ੍ਰਾਇਲ ਜੱਜ (ਪੰਜਾਬ ਅਭਿਆਸ)',
      hi: 'पीठासीन विचारण न्यायाधीश (पंजाब अभ्यास)',
    },
    locality: 'Punjab & Haryana Practice (Chandigarh & District Courts)',
  },
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 'sim-sangrur-anticipatory-bail',
    forumId: 'sangrur-sessions',
    title: {
      en: 'Anticipatory Bail Oral Argument — Sangrur Sessions Court',
      pa: 'ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਬਹਿਸ — ਸੈਸ਼ਨ ਅਦਾਲਤ, ਸੰਗਰੂਰ',
      hi: 'अग्रिम जमानत मौखिक बहस — सत्र न्यायालय, संगरूर',
    },
    subtitle: {
      en: 'Jurisdiction, Custodial Interrogation Necessity, BNSS s. 482 ↔ CrPC s. 438 & Interim Conditions',
      pa: 'ਅਧਿਕਾਰ ਖੇਤਰ, ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ, BNSS ਧਾਰਾ 482 ↔ CrPC ਧਾਰਾ 438 ਅਤੇ ਅੰਤਰਿਮ ਸ਼ਰਤਾਂ',
      hi: 'क्षेत्राधिकार, हिरासत में पूछताछ, BNSS धारा 482 ↔ CrPC धारा 438 एवं अंतरिम शर्तें',
    },
    caseFactSummary: {
      en: 'Fictional Training Fact Pattern: A small agricultural commission agent in Sangrur is named in a newly registered FIR alleging commercial account dispute framed as cheating. No recovery of weapon or contraband is alleged, and documentary ledgers are already in police possession. You appear for the applicant seeking pre-arrest bail.',
      pa: 'ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ: ਸੰਗਰੂਰ ਦੇ ਇੱਕ ਆੜ੍ਹਤੀਏ ਵਿਰੁੱਧ ਵਪਾਰਕ ਹਿਸਾਬ-ਕਿਤਾਬ ਦੇ ਵਿਵਾਦ ਨੂੰ ਧੋਖਾਧੜੀ ਦੱਸ ਕੇ ਐਫ.ਆਈ.ਆਰ. ਦਰਜ ਕੀਤੀ ਗਈ ਹੈ। ਕੋਈ ਹਥਿਆਰ ਜਾਂ ਨਸ਼ੀਲਾ ਪਦਾਰਥ ਬਰਾਮਦ ਨਹੀਂ ਹੋਣਾ ਅਤੇ ਖਾਤਾ-ਰਜਿਸਟਰ ਪਹਿਲਾਂ ਹੀ ਪੁਲਿਸ ਕੋਲ ਹਨ।',
      hi: 'काल्पनिक अभ्यास तथ्य: संगरूर के एक आढ़ती के विरुद्ध व्यापारिक हिसाब-किताब के विवाद को धोखाधड़ी बताकर प्राथमिकी दर्ज की गई है। किसी हथियार या मादक पदार्थ की बरामदगी का आरोप नहीं है और बही-खाते पुलिस के पास हैं।',
    },
    fictionalSimulation: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    filingReady: false,
    notLegalAdvice: true,
    linkedStatutoryIds: ['map-crpc-438-bnss-482', 'map-ipc-415-420-bns-318'],
    steps: [
      {
        id: 'ab-step-1-jurisdiction',
        stepNumber: 1,
        stageTitle: {
          en: 'Opening & Forum Competence',
          pa: 'ਸ਼ੁਰੂਆਤ ਅਤੇ ਅਦਾਲਤੀ ਅਧਿਕਾਰ ਖੇਤਰ',
          hi: 'प्रारंभ एवं न्यायालय का क्षेत्राधिकार',
        },
        speakerRole: 'Bench',
        prompt: {
          en: 'Bench: "Counsel, this FIR was registered after 01.07.2024 in Sangrur District. Confirm the governing provision, your maintainability before this Sessions Court, and the core nature of the dispute in 30 seconds."',
          pa: 'ਅਦਾਲਤ: "ਵਕੀਲ ਸਾਹਿਬ, ਇਹ ਐਫ.ਆਈ.ਆਰ. 01.07.2024 ਤੋਂ ਬਾਅਦ ਜ਼ਿਲ੍ਹਾ ਸੰਗਰੂਰ ਵਿੱਚ ਦਰਜ ਹੋਈ ਹੈ। ਲਾਗੂ ਕਾਨੂੰਨੀ ਧਾਰਾ, ਇਸ ਸੈਸ਼ਨ ਅਦਾਲਤ ਵਿੱਚ ਸੁਣਵਾਈ ਯੋਗਤਾ ਅਤੇ ਵਿਵਾਦ ਦਾ ਮੂਲ ਰੂਪ ਸੰਖੇਪ ਵਿੱਚ ਦੱਸੋ।"',
          hi: 'न्यायालय: "अधिवक्ता महोदय, यह प्राथमिकी 01.07.2024 के बाद जिला संगरूर में दर्ज हुई है। लागू धारा, इस सत्र न्यायालय की अधिकारिता और विवाद का मूल स्वरूप संक्षेप में बताएं।"',
        },
        linkedStatutoryId: 'map-crpc-438-bnss-482',
        choices: [
          {
            id: 'ab-1-strong',
            label: {
              en: 'Invoke Sec. 482 BNSS, 2023 (corresponding to Sec. 438 CrPC), confirm concurrent Sessions jurisdiction in Sangrur where the FIR is registered, and clarify the dispute is documentary/civil in flavour.',
              pa: 'ਧਾਰਾ 482 BNSS, 2023 (ਧਾਰਾ 438 CrPC ਦੇ ਸਮਾਨ) ਦਾ ਹਵਾਲਾ ਦਿਓ, ਸੰਗਰੂਰ ਸੈਸ਼ਨ ਅਦਾਲਤ ਦਾ ਅਧਿਕਾਰ ਖੇਤਰ ਸਪਸ਼ਟ ਕਰੋ ਅਤੇ ਦੱਸੋ ਕਿ ਵਿਵਾਦ ਦਸਤਾਵੇਜ਼ੀ ਹੈ।',
              hi: 'धारा 482 BNSS, 2023 (धारा 438 CrPC के समकक्ष) का उल्लेख करें, संगरूर सत्र न्यायालय की अधिकारिता स्पष्ट करें और बताएं कि विवाद दस्तावेज़ी प्रकृति का है।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong opening. You accurately identified BNSS s. 482 for a post-01.07.2024 FIR, established territorial and concurrent Sessions jurisdiction without wasting court time, and framed the documentary nature of the dispute.',
              pa: 'ਮਜ਼ਬੂਤ ਸ਼ੁਰੂਆਤ। ਤੁਸੀਂ 01.07.2024 ਤੋਂ ਬਾਅਦ ਦੀ ਐਫ.ਆਈ.ਆਰ. ਲਈ ਸਹੀ ਧਾਰਾ 482 BNSS ਦੱਸੀ, ਸੈਸ਼ਨ ਅਦਾਲਤ ਦਾ ਅਧਿਕਾਰ ਖੇਤਰ ਸਪਸ਼ਟ ਕੀਤਾ ਅਤੇ ਦਸਤਾਵੇਜ਼ੀ ਪੱਖ ਉਭਾਰਿਆ।',
              hi: 'प्रभावशाली प्रारंभ। आपने 01.07.2024 के बाद की प्राथमिकी के लिए सही धारा 482 BNSS बताई, सत्र न्यायालय की अधिकारिता स्पष्ट की और दस्तावेज़ी पहलू सामने रखा।',
            },
            proceduralPrinciple: {
              en: 'Post-01.07.2024 FIRs are governed by BNSS, 2023 (Sec. 482); approach the Sessions Court of the district where the FIR is registered first in ordinary practice.',
              pa: '01.07.2024 ਤੋਂ ਬਾਅਦ ਦਰਜ ਐਫ.ਆਈ.ਆਰ. ਉੱਤੇ BNSS, 2023 (ਧਾਰਾ 482) ਲਾਗੂ ਹੁੰਦੀ ਹੈ।',
              hi: '01.07.2024 के बाद दर्ज प्राथमिकी पर BNSS, 2023 (धारा 482) लागू होती है।',
            },
          },
          {
            id: 'ab-1-risky',
            label: {
              en: 'Cite only Sec. 438 CrPC without mentioning BNSS s. 482, and argue the complainant is lying without addressing jurisdiction.',
              pa: 'ਸਿਰਫ਼ ਧਾਰਾ 438 CrPC ਦਾ ਹਵਾਲਾ ਦਿਓ, BNSS ਦਾ ਜ਼ਿਕਰ ਨਾ ਕਰੋ ਅਤੇ ਸ਼ਿਕਾਇਤਕਰਤਾ ਨੂੰ ਝੂਠਾ ਕਹੋ।',
              hi: 'केवल धारा 438 CrPC का उल्लेख करें, BNSS न बताएं और शिकायतकर्ता को झूठा कहें।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. While courts can treat misquoted sections liberally, citing only CrPC for a post-01.07.2024 FIR signals weak transitional preparation and invites avoidable questioning from the Bench.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। 01.07.2024 ਤੋਂ ਬਾਅਦ ਦੀ ਐਫ.ਆਈ.ਆਰ. ਵਿੱਚ ਸਿਰਫ਼ CrPC ਦਾ ਹਵਾਲਾ ਦੇਣਾ ਕਮਜ਼ੋਰ ਤਿਆਰੀ ਦਰਸਾਉਂਦਾ ਹੈ।',
              hi: 'जोखिमपूर्ण। 01.07.2024 के बाद की प्राथमिकी में केवल CrPC का उल्लेख करना कमज़ोर तैयारी दर्शाता है।',
            },
            proceduralPrinciple: {
              en: 'Always verify the FIR registration date against the 01.07.2024 BNSS commencement cutoff.',
              pa: 'ਹਮੇਸ਼ਾਂ ਐਫ.ਆਈ.ਆਰ. ਦੀ ਮਿਤੀ ਨੂੰ 01.07.2024 ਦੀ BNSS ਲਾਗੂ ਮਿਤੀ ਨਾਲ ਮਿਲਾ ਕੇ ਦੇਖੋ।',
              hi: 'हमेशा प्राथमिकी की तिथि की 01.07.2024 की BNSS प्रभावी तिथि से जांच करें।',
            },
          },
          {
            id: 'ab-1-improper',
            label: {
              en: 'Demand immediate quashing of the FIR from the Sessions Court and refuse to state the governing bail provision.',
              pa: 'ਸੈਸ਼ਨ ਅਦਾਲਤ ਤੋਂ ਐਫ.ਆਈ.ਆਰ. ਤੁਰੰਤ ਰੱਦ (Quash) ਕਰਨ ਦੀ ਮੰਗ ਕਰੋ।',
              hi: 'सत्र न्यायालय से प्राथमिकी तत्काल निरस्त (Quash) करने की मांग करें।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. A Sessions Court does not exercise inherent FIR-quashing jurisdiction (which lies with the High Court under Sec. 528 BNSS / 482 CrPC). Confusing relief undermines credibility immediately.',
              pa: 'ਗਲਤ। ਸੈਸ਼ਨ ਅਦਾਲਤ ਕੋਲ ਐਫ.ਆਈ.ਆਰ. ਰੱਦ ਕਰਨ ਦੀ ਅਧਿਕਾਰਤਾ ਨਹੀਂ ਹੁੰਦੀ (ਇਹ ਹਾਈ ਕੋਰਟ ਕੋਲ ਧਾਰਾ 528 BNSS / 482 CrPC ਅਧੀਨ ਹੁੰਦੀ ਹੈ)।',
              hi: 'अनुचित। सत्र न्यायालय के पास प्राथमिकी निरस्त करने की अंतर्निहित शक्ति नहीं है (यह उच्च न्यायालय के पास धारा 528 BNSS / 482 CrPC के अंतर्गत है)।',
            },
            proceduralPrinciple: {
              en: 'Never seek High Court inherent quashing relief before a Sessions Judge hearing an anticipatory bail application.',
              pa: 'ਸੈਸ਼ਨ ਅਦਾਲਤ ਅੱਗੇ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਵਿੱਚ ਐਫ.ਆਈ.ਆਰ. ਰੱਦ ਕਰਨ ਦੀ ਮੰਗ ਨਾ ਕਰੋ।',
              hi: 'सत्र न्यायालय के समक्ष अग्रिम जमानत में प्राथमिकी निरस्तीकरण की मांग न करें।',
            },
          },
        ],
      },
      {
        id: 'ab-step-2-custodial',
        stepNumber: 2,
        stageTitle: {
          en: 'Addressing Custodial Interrogation Necessity',
          pa: 'ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਦੀ ਲੋੜ ਦਾ ਜਵਾਬ',
          hi: 'हिरासत में पूछताछ की आवश्यकता का उत्तर',
        },
        speakerRole: 'Public Prosecutor',
        prompt: {
          en: 'Public Prosecutor: "Your Honour, custodial interrogation is necessary to recover the alleged disputed balance amount and verify account books."',
          pa: 'ਸਰਕਾਰੀ ਵਕੀਲ: "ਮਾਨਯੋਗ ਜੱਜ ਸਾਹਿਬ, ਵਿਵਾਦਤ ਰਕਮ ਦੀ ਬਰਾਮਦਗੀ ਅਤੇ ਖਾਤਾ-ਕਿਤਾਬਾਂ ਦੀ ਜਾਂਚ ਲਈ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਜ਼ਰੂਰੀ ਹੈ।"',
          hi: 'लोक अभियोजक: "माननीय न्यायालय, विवादित राशि की बरामदगी और बही-खातों के सत्यापन हेतु हिरासत में पूछताछ आवश्यक है।"',
        },
        linkedStatutoryId: 'map-ipc-415-420-bns-318',
        choices: [
          {
            id: 'ab-2-strong',
            label: {
              en: 'Submit that bail proceedings are not a money-recovery mechanism, documentary ledgers are already seized/available, and the applicant undertakes to join investigation and produce any remaining records.',
              pa: 'ਅਰਜ਼ ਕਰੋ ਕਿ ਜ਼ਮਾਨਤ ਕਾਰਵਾਈ ਪੈਸੇ ਵਸੂਲੀ ਦਾ ਜ਼ਰੀਆ ਨਹੀਂ ਹੈ, ਦਸਤਾਵੇਜ਼ ਪਹਿਲਾਂ ਹੀ ਉਪਲਬਧ ਹਨ ਅਤੇ ਬਿਨੈਕਾਰ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਤਿਆਰ ਹੈ।',
              hi: 'निवेदन करें कि जमानत कार्यवाही धन-वसूली का माध्यम नहीं है, दस्तावेज़ पहले से उपलब्ध हैं और आवेदक जांच में सहयोग करने को तैयार है।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong rebuttal. You directly addressed the core test of whether custodial interrogation is genuinely required when evidence is documentary, while offering concrete cooperation.',
              pa: 'ਮਜ਼ਬੂਤ ਜਵਾਬ। ਤੁਸੀਂ ਦਸਤਾਵੇਜ਼ੀ ਸਬੂਤਾਂ ਦੇ ਮਾਮਲੇ ਵਿੱਚ ਹਿਰਾਸਤੀ ਪੁੱਛਗਿੱਛ ਦੀ ਗੈਰ-ਜ਼ਰੂਰਤ ਸਪਸ਼ਟ ਕੀਤੀ ਅਤੇ ਜਾਂਚ ਵਿੱਚ ਸਹਿਯੋਗ ਦੀ ਪੇਸ਼ਕਸ਼ ਕੀਤੀ।',
              hi: 'सशक्त प्रतिउत्तर। आपने दस्तावेज़ी साक्ष्य के मामले में हिरासत में पूछताछ की अनावश्यकता स्पष्ट की और सहयोग का आश्वासन दिया।',
            },
            proceduralPrinciple: {
              en: 'Distinguish genuine investigative necessity from using criminal arrest as leverage for civil/commercial recovery.',
              pa: 'ਅਸਲ ਜਾਂਚ ਲੋੜ ਅਤੇ ਸਿਵਲ ਵਸੂਲੀ ਲਈ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਦਬਾਅ ਵਿੱਚ ਫ਼ਰਕ ਸਪਸ਼ਟ ਕਰੋ।',
              hi: 'वास्तविक जांच आवश्यकता और दीवानी वसूली हेतु गिरफ्तारी के दबाव में अंतर स्पष्ट करें।',
            },
          },
          {
            id: 'ab-2-risky',
            label: {
              en: 'Offer to deposit the entire disputed commercial amount immediately without client instructions just to secure bail.',
              pa: 'ਮੁਵੱਕਿਲ ਦੀਆਂ ਹਦਾਇਤਾਂ ਤੋਂ ਬਿਨਾਂ ਹੀ ਪੂਰੀ ਵਿਵਾਦਤ ਰਕਮ ਅਦਾਲਤ ਵਿੱਚ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਦੀ ਪੇਸ਼ਕਸ਼ ਕਰੋ।',
              hi: 'मुवक्किल के निर्देश के बिना ही संपूर्ण विवादित राशि जमा करने की पेशकश करें।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. Offering monetary deposit without express client authority can bind your client to an onerous bail condition and prejudice civil/accounting defences.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। ਮੁਵੱਕਿਲ ਦੀ ਸਹਿਮਤੀ ਤੋਂ ਬਿਨਾਂ ਰਕਮ ਜਮ੍ਹਾਂ ਕਰਵਾਉਣ ਦੀ ਪੇਸ਼ਕਸ਼ ਮੁਵੱਕਿਲ ਉੱਤੇ ਭਾਰੀ ਸ਼ਰਤ ਲਗਾ ਸਕਦੀ ਹੈ।',
              hi: 'जोखिमपूर्ण। मुवक्किल के निर्देश के बिना राशि जमा करने की पेशकश कठोर शर्त का कारण बन सकती है।',
            },
            proceduralPrinciple: {
              en: 'Never volunteer financial deposit undertakings without documented instructions from the client.',
              pa: 'ਮੁਵੱਕਿਲ ਦੀਆਂ ਸਪਸ਼ਟ ਹਦਾਇਤਾਂ ਤੋਂ ਬਿਨਾਂ ਵਿੱਤੀ ਜਮ੍ਹਾਂ ਦੀ ਪੇਸ਼ਕਸ਼ ਕਦੇ ਨਾ ਕਰੋ।',
              hi: 'मुवक्किल के स्पष्ट निर्देश के बिना आर्थिक जमा का आश्वासन न दें।',
            },
          },
          {
            id: 'ab-2-improper',
            label: {
              en: 'Interrupt the Public Prosecutor loudly and accuse the Investigating Officer of personal corruption without any material on record.',
              pa: 'ਸਰਕਾਰੀ ਵਕੀਲ ਨੂੰ ਵਿੱਚੋਂ ਟੋਕੋ ਅਤੇ ਬਿਨਾਂ ਕਿਸੇ ਰਿਕਾਰਡ ਦੇ ਜਾਂਚ ਅਧਿਕਾਰੀ ਉੱਤੇ ਭ੍ਰਿਸ਼ਟਾਚਾਰ ਦੇ ਦੋਸ਼ ਲਗਾਓ।',
              hi: 'लोक अभियोजक को बीच में टोकें और बिना किसी अभिलेख के जांच अधिकारी पर भ्रष्टाचार का आरोप लगाएं।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. Unsubstantiated personal attacks violate courtroom decorum and distract the Bench from your strongest legal grounds.',
              pa: 'ਗਲਤ। ਬਿਨਾਂ ਸਬੂਤ ਨਿੱਜੀ ਦੋਸ਼ ਅਦਾਲਤੀ ਮਰਿਆਦਾ ਦੀ ਉਲੰਘਣਾ ਹਨ ਅਤੇ ਤੁਹਾਡੇ ਮਜ਼ਬੂਤ ਕਾਨੂੰਨੀ ਨੁਕਤਿਆਂ ਤੋਂ ਧਿਆਨ ਭਟਕਾਉਂਦੇ ਹਨ।',
              hi: 'अनुचित। निराधार व्यक्तिगत आरोप न्यायालयीन मर्यादा के विरुद्ध हैं और आपके मुख्य विधिक तर्कों को कमज़ोर करते हैं।',
            },
            proceduralPrinciple: {
              en: 'Maintain strict courtroom decorum; rely on record facts rather than unsupported allegations against officers.',
              pa: 'ਅਦਾਲਤੀ ਮਰਿਆਦਾ ਬਣਾਈ ਰੱਖੋ ਅਤੇ ਸਿਰਫ਼ ਰਿਕਾਰਡ ਉੱਤੇ ਮੌਜੂਦ ਤੱਥਾਂ ਉੱਤੇ ਬਹਿਸ ਕਰੋ।',
              hi: 'न्यायालयीन मर्यादा बनाए रखें और केवल अभिलेख पर उपलब्ध तथ्यों पर बहस करें।',
            },
          },
        ],
      },
      {
        id: 'ab-step-3-interim',
        stepNumber: 3,
        stageTitle: {
          en: 'Interim Protection & Bail Conditions',
          pa: 'ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ ਅਤੇ ਜ਼ਮਾਨਤ ਸ਼ਰਤਾਂ',
          hi: 'अंतरिम संरक्षण एवं जमानत शर्तें',
        },
        speakerRole: 'Bench',
        prompt: {
          en: 'Bench: "I am inclined to grant interim pre-arrest protection while calling for the police file. What practical conditions and timeline should be recorded?"',
          pa: 'ਅਦਾਲਤ: "ਮੈਂ ਪੁਲਿਸ ਫਾਈਲ ਮੰਗਵਾਉਂਦੇ ਹੋਏ ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ ਦੇਣ ਬਾਰੇ ਵਿਚਾਰ ਕਰ ਰਿਹਾ ਹਾਂ। ਕਿਹੜੀਆਂ ਵਿਵਹਾਰਕ ਸ਼ਰਤਾਂ ਅਤੇ ਸਮਾਂ-ਸੀਮਾ ਦਰਜ ਕੀਤੀ ਜਾਵੇ?"',
          hi: 'न्यायालय: "मैं पुलिस पत्रावली मंगवाते हुए अंतरिम संरक्षण देने पर विचार कर रहा हूँ। कौन सी व्यावहारिक शर्तें व समय-सीमा दर्ज की जाएं?"',
        },
        linkedStatutoryId: 'map-crpc-438-bnss-482',
        choices: [
          {
            id: 'ab-3-strong',
            label: {
              en: 'Request a clear date/window to join investigation before the IO, undertake compliance with statutory conditions under Sec. 482(2) BNSS (no tampering/inducement, availability for interrogation), and seek interim arrest-bail protection on furnishing personal/surety bonds to the IO’s satisfaction.',
              pa: 'ਜਾਂਚ ਅਧਿਕਾਰੀ ਅੱਗੇ ਪੇਸ਼ ਹੋਣ ਦੀ ਸਪਸ਼ਟ ਮਿਤੀ, ਧਾਰਾ 482(2) BNSS ਦੀਆਂ ਸ਼ਰਤਾਂ ਦੀ ਪਾਲਣਾ ਅਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਸਥਿਤੀ ਵਿੱਚ ਜ਼ਮਾਨਤੀ ਬਾਂਡ ਉੱਤੇ ਰਿਹਾਈ ਦੀ ਅੰਤਰਿਮ ਸੁਰੱਖਿਆ ਮੰਗੋ।',
              hi: 'जांच अधिकारी के समक्ष उपस्थित होने की स्पष्ट तिथि, धारा 482(2) BNSS की शर्तों का पालन तथा गिरफ्तारी की स्थिति में जमानती मुचलके पर रिहाई का अंतरिम संरक्षण मांगें।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong closing submission. Clear joining-investigation dates and statutory Sec. 482(2) BNSS conditions make the interim order workable and prevent ambiguity at the police station.',
              pa: 'ਮਜ਼ਬੂਤ ਸਮਾਪਤੀ। ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦੀ ਸਪਸ਼ਟ ਮਿਤੀ ਅਤੇ ਧਾਰਾ 482(2) BNSS ਦੀਆਂ ਸ਼ਰਤਾਂ ਅੰਤਰਿਮ ਹੁਕਮ ਨੂੰ ਵਿਵਹਾਰਕ ਬਣਾਉਂਦੀਆਂ ਹਨ।',
              hi: 'प्रभावशाली समापन। जांच में शामिल होने की स्पष्ट तिथि और धारा 482(2) BNSS की शर्तें अंतरिम आदेश को व्यावहारिक बनाती हैं।',
            },
            proceduralPrinciple: {
              en: 'An interim anticipatory bail order should specify joining-investigation schedule and statutory Sec. 482(2) BNSS conditions.',
              pa: 'ਅੰਤਰਿਮ ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਦੇ ਹੁਕਮ ਵਿੱਚ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਦਾ ਸਮਾਂ ਅਤੇ ਧਾਰਾ 482(2) BNSS ਦੀਆਂ ਸ਼ਰਤਾਂ ਸਪਸ਼ਟ ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।',
              hi: 'अंतरिम अग्रिम जमानत आदेश में जांच में शामिल होने का समय और धारा 482(2) BNSS की शर्तें स्पष्ट होनी चाहिए।',
            },
          },
          {
            id: 'ab-3-risky',
            label: {
              en: 'Ask for blanket permanent bail without calling for the police file or offering to join investigation.',
              pa: 'ਪੁਲਿਸ ਫਾਈਲ ਮੰਗਵਾਏ ਬਿਨਾਂ ਅਤੇ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਏ ਬਿਨਾਂ ਪੱਕੀ ਜ਼ਮਾਨਤ ਦੀ ਮੰਗ ਕਰੋ।',
              hi: 'पुलिस पत्रावली मंगवाए बिना और जांच में शामिल हुए बिना स्थायी जमानत की मांग करें।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. Resisting the call for the police file or refusing to join investigation can cause the Bench to decline interim protection altogether.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। ਪੁਲਿਸ ਫਾਈਲ ਮੰਗਵਾਉਣ ਜਾਂ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਤੋਂ ਇਨਕਾਰ ਕਰਨ ਨਾਲ ਅੰਤਰਿਮ ਰਾਹਤ ਵੀ ਰੱਦ ਹੋ ਸਕਦੀ ਹੈ।',
              hi: 'जोखिमपूर्ण। पुलिस पत्रावली मंगवाने या जांच में सहयोग से इनकार करने पर अंतरिम राहत भी अस्वीकार हो सकती है।',
            },
            proceduralPrinciple: {
              en: 'Cooperate with interim joining-investigation directions so the final confirmation hearing rests on documented compliance.',
              pa: 'ਅੰਤਰਿਮ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋ ਕੇ ਅੰਤਿਮ ਪੁਸ਼ਟੀ ਲਈ ਰਿਕਾਰਡ ਮਜ਼ਬੂਤ ਕਰੋ।',
              hi: 'अंतरिम जांच में शामिल होकर अंतिम पुष्टि हेतु अभिलेख मजबूत करें।',
            },
          },
          {
            id: 'ab-3-improper',
            label: {
              en: 'Tell the Court that your client will only appear before the police if the FIR is first downgraded to a non-cognizable report.',
              pa: 'ਅਦਾਲਤ ਨੂੰ ਕਹੋ ਕਿ ਮੁਵੱਕਿਲ ਤਾਂ ਹੀ ਪੁਲਿਸ ਅੱਗੇ ਪੇਸ਼ ਹੋਵੇਗਾ ਜੇ ਪਹਿਲਾਂ ਐਫ.ਆਈ.ਆਰ. ਬਦਲੀ ਜਾਵੇ।',
              hi: 'न्यायालय से कहें कि मुवक्किल तभी पुलिस के सामने पेश होगा जब पहले प्राथमिकी बदली जाए।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. An applicant cannot dictate pre-conditions to the Court for joining investigation while seeking discretionary pre-arrest bail.',
              pa: 'ਗਲਤ। ਅਗਾਊਂ ਜ਼ਮਾਨਤ ਮੰਗਦੇ ਸਮੇਂ ਬਿਨੈਕਾਰ ਜਾਂਚ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਅਦਾਲਤ ਉੱਤੇ ਆਪਣੀਆਂ ਸ਼ਰਤਾਂ ਨਹੀਂ ਥੋਪ ਸਕਦਾ।',
              hi: 'अनुचित। अग्रिम जमानत मांगते समय आवेदक जांच में शामिल होने हेतु न्यायालय पर अपनी शर्तें नहीं थोप सकता।',
            },
            proceduralPrinciple: {
              en: 'Discretionary bail relief requires unconditional willingness to comply with lawful court conditions.',
              pa: 'ਜ਼ਮਾਨਤ ਰਾਹਤ ਲਈ ਅਦਾਲਤ ਦੀਆਂ ਕਾਨੂੰਨੀ ਸ਼ਰਤਾਂ ਦੀ ਪਾਲਣਾ ਜ਼ਰੂਰੀ ਹੈ।',
              hi: 'जमानत राहत के लिए न्यायालय की विधिक शर्तों का पालन आवश्यक है।',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sim-sunam-first-remand',
    forumId: 'sunam-sdjm',
    title: {
      en: 'First Production & Remand Hearing — Sunam SDJM Court Complex',
      pa: 'ਪਹਿਲੀ ਪੇਸ਼ੀ ਅਤੇ ਰਿਮਾਂਡ ਸੁਣਵਾਈ — ਐਸ.ਡੀ.ਜੇ.ਐਮ. ਅਦਾਲਤ, ਸੁਨਾਮ',
      hi: 'प्रथम पेशी एवं रिमांड सुनवाई — एस.डी.जे.एम. न्यायालय, सुनाम',
    },
    subtitle: {
      en: 'Grounds of Arrest, Police Custody Remand Opposition, Medical Check & Bail Prayer',
      pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਆਧਾਰ, ਪੁਲਿਸ ਰਿਮਾਂਡ ਦਾ ਵਿਰੋਧ, ਮੈਡੀਕਲ ਜਾਂਚ ਅਤੇ ਜ਼ਮਾਨਤ ਅਰਜ਼ੀ',
      hi: 'गिरफ्तारी के आधार, पुलिस रिमांड का विरोध, चिकित्सा परीक्षण एवं जमानत प्रार्थना',
    },
    caseFactSummary: {
      en: 'Fictional Training Fact Pattern: An accused resident of Sunam is produced before the Learned SDJM for first remand following arrest in a bailable/non-bailable mixed offence FIR. The police seek 5 days of police custody remand, while the family informs you that grounds of arrest were not communicated in writing and the accused has visible bruises.',
      pa: 'ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ: ਸੁਨਾਮ ਦੇ ਇੱਕ ਨਿਵਾਸੀ ਨੂੰ ਗ੍ਰਿਫ਼ਤਾਰੀ ਤੋਂ ਬਾਅਦ ਪਹਿਲੇ ਰਿਮਾਂਡ ਲਈ ਐਸ.ਡੀ.ਜੇ.ਐਮ. ਅਦਾਲਤ ਵਿੱਚ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ ਹੈ। ਪੁਲਿਸ 5 ਦਿਨਾਂ ਦਾ ਪੁਲਿਸ ਰਿਮਾਂਡ ਮੰਗ ਰਹੀ ਹੈ, ਜਦੋਂਕਿ ਪਰਿਵਾਰ ਅਨੁਸਾਰ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਿਖਤੀ ਆਧਾਰ ਨਹੀਂ ਦਿੱਤੇ ਗਏ ਅਤੇ ਮੁਲਜ਼ਮ ਦੇ ਸਰੀਰ ਉੱਤੇ ਸੱਟਾਂ ਦੇ ਨਿਸ਼ਾਨ ਹਨ।',
      hi: 'काल्पनिक अभ्यास तथ्य: सुनाम के एक निवासी को गिरफ्तारी के बाद प्रथम रिमांड हेतु एस.डी.जे.एम. न्यायालय में पेश किया गया है। पुलिस 5 दिन का पुलिस रिमांड मांग रही है, जबकि परिवार के अनुसार गिरफ्तारी के लिखित आधार नहीं दिए गए और शरीर पर चोट के निशान हैं।',
    },
    fictionalSimulation: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    filingReady: false,
    notLegalAdvice: true,
    linkedStatutoryIds: ['map-crpc-154-bnss-173'],
    steps: [
      {
        id: 'remand-step-1-arrest',
        stepNumber: 1,
        stageTitle: {
          en: 'Verifying Arrest Compliance & Grounds of Arrest',
          pa: 'ਗ੍ਰਿਫ਼ਤਾਰੀ ਨਿਯਮਾਂ ਅਤੇ ਲਿਖਤੀ ਆਧਾਰਾਂ ਦੀ ਜਾਂਚ',
          hi: 'गिरफ्तारी अनुपालन एवं गिरफ्तारी के आधारों की जांच',
        },
        speakerRole: 'Bench',
        prompt: {
          en: 'Bench: "The accused is produced for first remand. Defence counsel, have you inspected the remand papers and arrest memo? What preliminary procedural points do you raise?"',
          pa: 'ਅਦਾਲਤ: "ਮੁਲਜ਼ਮ ਨੂੰ ਪਹਿਲੇ ਰਿਮਾਂਡ ਲਈ ਪੇਸ਼ ਕੀਤਾ ਗਿਆ ਹੈ। ਬਚਾਅ ਪੱਖ ਦੇ ਵਕੀਲ, ਕੀ ਤੁਸੀਂ ਰਿਮਾਂਡ ਕਾਗ਼ਜ਼ਾਤ ਅਤੇ ਅਰੈਸਟ ਮੈਮੋ ਦੇਖ ਲਿਆ ਹੈ? ਤੁਹਾਡੇ ਮੁੱਢਲੇ ਇਤਰਾਜ਼ ਕੀ ਹਨ?"',
          hi: 'न्यायालय: "अभियुक्त को प्रथम रिमांड हेतु पेश किया गया है। बचाव पक्ष के अधिवक्ता, क्या आपने रिमांड पत्रावली व गिरफ्तारी मेमो देखा है? आपकी प्रारंभिक आपत्तियाँ क्या हैं?"',
        },
        linkedStatutoryId: 'map-crpc-154-bnss-173',
        choices: [
          {
            id: 'remand-1-strong',
            label: {
              en: 'Verify exact arrest time against the 24-hour production mandate, check arrest memo & family intimation, and place on record that written grounds of arrest were not supplied to the accused.',
              pa: '24 ਘੰਟਿਆਂ ਵਿੱਚ ਪੇਸ਼ੀ ਦੀ ਸਮਾਂ-ਸੀਮਾ, ਅਰੈਸਟ ਮੈਮੋ, ਪਰਿਵਾਰ ਨੂੰ ਸੂਚਨਾ ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਰਿਕਾਰਡ ਉੱਤੇ ਦਰਜ ਕਰਵਾਓ ਕਿ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਿਖਤੀ ਆਧਾਰ ਨਹੀਂ ਦਿੱਤੇ ਗਏ।',
              hi: '24 घंटे में पेशी की समय-सीमा, गिरफ्तारी मेमो व परिवार सूचना की जांच करें और अभिलेख पर दर्ज करवाएं कि गिरफ्तारी के लिखित आधार नहीं दिए गए।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong remand advocacy. Checking the 24-hour clock, arrest memo compliance, and written grounds of arrest protects constitutional safeguards at the earliest judicial opportunity.',
              pa: 'ਮਜ਼ਬੂਤ ਰਿਮਾਂਡ ਪੈਰਵੀ। 24 ਘੰਟਿਆਂ ਦੀ ਮਿਆਦ, ਅਰੈਸਟ ਮੈਮੋ ਅਤੇ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੇ ਲਿਖਤੀ ਆਧਾਰਾਂ ਦੀ ਜਾਂਚ ਪਹਿਲੀ ਪੇਸ਼ੀ ਉੱਤੇ ਹੀ ਸੰਵਿਧਾਨਕ ਅਧਿਕਾਰਾਂ ਦੀ ਰੱਖਿਆ ਕਰਦੀ ਹੈ।',
              hi: 'सशक्त रिमांड पैरवी। 24 घंटे की अवधि, गिरफ्तारी मेमो और लिखित आधारों की जांच प्रथम पेशी पर ही संवैधानिक अधिकारों की रक्षा करती है।',
            },
            proceduralPrinciple: {
              en: 'First production is the critical constitutional checkpoint for arrest legality, 24-hour production, and written grounds of arrest.',
              pa: 'ਪਹਿਲੀ ਪੇਸ਼ੀ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਕਾਨੂੰਨੀ ਵੈਧਤਾ ਅਤੇ 24 ਘੰਟਿਆਂ ਦੇ ਨਿਯਮ ਦੀ ਜਾਂਚ ਦਾ ਸਭ ਤੋਂ ਮਹੱਤਵਪੂਰਨ ਮੌਕਾ ਹੈ।',
              hi: 'प्रथम पेशी गिरफ्तारी की वैधता और 24 घंटे के नियम की जांच का सबसे महत्वपूर्ण अवसर है।',
            },
          },
          {
            id: 'remand-1-risky',
            label: {
              en: 'Skip inspecting the remand paper and simply say "opposed" without pointing to any missing statutory compliance.',
              pa: 'ਰਿਮਾਂਡ ਕਾਗ਼ਜ਼ਾਤ ਦੇਖੇ ਬਿਨਾਂ ਸਿਰਫ਼ "ਵਿਰੋਧ ਹੈ" ਕਹਿ ਦਿਓ।',
              hi: 'रिमांड पत्रावली देखे बिना केवल "विरोध है" कह दें।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. A bare verbal opposition without inspecting the arrest memo, case diary entries, and remand request gives the Magistrate no recorded reason to refuse police custody.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। ਰਿਮਾਂਡ ਕਾਗ਼ਜ਼ਾਤ ਦੇਖੇ ਬਿਨਾਂ ਸਿਰਫ਼ ਜ਼ੁਬਾਨੀ ਵਿਰੋਧ ਕਰਨ ਨਾਲ ਮੈਜਿਸਟ੍ਰੇਟ ਕੋਲ ਰਿਮਾਂਡ ਰੱਦ ਕਰਨ ਦਾ ਕੋਈ ਠੋਸ ਆਧਾਰ ਰਿਕਾਰਡ ਉੱਤੇ ਨਹੀਂ ਆਉਂਦਾ।',
              hi: 'जोखिमपूर्ण। पत्रावली देखे बिना केवल मौखिक विरोध करने से मजिस्ट्रेट के पास रिमांड अस्वीकार करने का ठोस आधार अभिलेख पर नहीं आता।',
            },
            proceduralPrinciple: {
              en: 'Always inspect the arrest memo, medico-legal report (MLR), and remand application before addressing the Magistrate.',
              pa: 'ਮੈਜਿਸਟ੍ਰੇਟ ਅੱਗੇ ਬੋਲਣ ਤੋਂ ਪਹਿਲਾਂ ਅਰੈਸਟ ਮੈਮੋ, ਮੈਡੀਕਲ ਰਿਪੋਰਟ ਅਤੇ ਰਿਮਾਂਡ ਅਰਜ਼ੀ ਜ਼ਰੂਰ ਪੜ੍ਹੋ।',
              hi: 'मजिस्ट्रेट के समक्ष बोलने से पूर्व गिरफ्तारी मेमो, मेडिकल रिपोर्ट व रिमांड आवेदन अवश्य पढ़ें।',
            },
          },
          {
            id: 'remand-1-improper',
            label: {
              en: 'Consent to 5 days of police custody remand without consulting the accused so that the matter finishes quickly.',
              pa: 'ਮੁਲਜ਼ਮ ਨਾਲ ਗੱਲ ਕੀਤੇ ਬਿਨਾਂ ਹੀ 5 ਦਿਨਾਂ ਦੇ ਪੁਲਿਸ ਰਿਮਾਂਡ ਲਈ ਸਹਿਮਤੀ ਦੇ ਦਿਓ।',
              hi: 'अभियुक्त से परामर्श किए बिना ही 5 दिन के पुलिस रिमांड पर सहमति दे दें।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. Unconsulted consent to police custody breaches professional duty to protect the accused’s liberty and physical safety.',
              pa: 'ਗਲਤ। ਮੁਲਜ਼ਮ ਦੀ ਸਲਾਹ ਤੋਂ ਬਿਨਾਂ ਪੁਲਿਸ ਰਿਮਾਂਡ ਦੀ ਸਹਿਮਤੀ ਦੇਣਾ ਵਕਾਲਤੀ ਫ਼ਰਜ਼ ਦੀ ਉਲੰਘਣਾ ਹੈ।',
              hi: 'अनुचित। अभियुक्त से परामर्श बिना पुलिस रिमांड पर सहमति देना व्यावसायिक कर्तव्य का उल्लंघन है।',
            },
            proceduralPrinciple: {
              en: 'Never concede police custody remand without instructions and without verifying custodial necessity.',
              pa: 'ਹਦਾਇਤਾਂ ਅਤੇ ਲੋੜ ਦੀ ਜਾਂਚ ਤੋਂ ਬਿਨਾਂ ਪੁਲਿਸ ਰਿਮਾਂਡ ਕਦੇ ਸਵੀਕਾਰ ਨਾ ਕਰੋ।',
              hi: 'निर्देश व आवश्यकता की जांच बिना पुलिस रिमांड कभी स्वीकार न करें।',
            },
          },
        ],
      },
      {
        id: 'remand-step-2-medical',
        stepNumber: 2,
        stageTitle: {
          en: 'Medical Examination & Injury Documentation',
          pa: 'ਮੈਡੀਕਲ ਜਾਂਚ ਅਤੇ ਸੱਟਾਂ ਦਾ ਰਿਕਾਰਡ',
          hi: 'चिकित्सा परीक्षण एवं चोटों का अभिलेखन',
        },
        speakerRole: 'Bench',
        prompt: {
          en: 'Bench: "Counsel, you mentioned the family suspects custodial ill-treatment. What specific judicial direction are you seeking right now?"',
          pa: 'ਅਦਾਲਤ: "ਵਕੀਲ ਸਾਹਿਬ, ਤੁਸੀਂ ਦੱਸਿਆ ਕਿ ਪਰਿਵਾਰ ਨੂੰ ਹਿਰਾਸਤੀ ਕੁੱਟਮਾਰ ਦਾ ਸ਼ੱਕ ਹੈ। ਤੁਸੀਂ ਇਸ ਵੇਲੇ ਕਿਹੜਾ ਖਾਸ ਅਦਾਲਤੀ ਹੁਕਮ ਮੰਗ ਰਹੇ ਹੋ?"',
          hi: 'न्यायालय: "अधिवक्ता महोदय, आपने बताया कि परिवार को हिरासत में मारपीट की आशंका है। आप इस समय कौन सा विशिष्ट न्यायिक निर्देश मांग रहे हैं?"',
        },
        choices: [
          {
            id: 'remand-2-strong',
            label: {
              en: 'Request the Magistrate to personally inquire from the accused regarding any ill-treatment, record visible injuries on the remand order sheet, and direct an immediate independent medical examination by a Government Medical Officer.',
              pa: 'ਮੈਜਿਸਟ੍ਰੇਟ ਨੂੰ ਬੇਨਤੀ ਕਰੋ ਕਿ ਮੁਲਜ਼ਮ ਤੋਂ ਨਿੱਜੀ ਤੌਰ ਉੱਤੇ ਪੁੱਛਿਆ ਜਾਵੇ, ਸੱਟਾਂ ਦਾ ਵੇਰਵਾ ਰਿਮਾਂਡ ਹੁਕਮ ਵਿੱਚ ਦਰਜ ਹੋਵੇ ਅਤੇ ਤੁਰੰਤ ਸਰਕਾਰੀ ਡਾਕਟਰ ਤੋਂ ਸੁਤੰਤਰ ਮੈਡੀਕਲ ਜਾਂਚ ਕਰਵਾਈ ਜਾਵੇ।',
              hi: 'मजिस्ट्रेट से निवेदन करें कि अभियुक्त से व्यक्तिगत रूप से पूछें, चोटों का विवरण आदेश पत्रक में दर्ज करें और सरकारी चिकित्सक से तत्काल स्वतंत्र चिकित्सा परीक्षण का निर्देश दें।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong procedural request. Recording injuries on the judicial order sheet and securing an immediate medical examination creates an objective contemporaneous record.',
              pa: 'ਮਜ਼ਬੂਤ ਕਾਨੂੰਨੀ ਮੰਗ। ਅਦਾਲਤੀ ਹੁਕਮ ਵਿੱਚ ਸੱਟਾਂ ਦਰਜ ਕਰਵਾਉਣ ਅਤੇ ਤੁਰੰਤ ਮੈਡੀਕਲ ਜਾਂਚ ਨਾਲ ਠੋਸ ਸਮਕਾਲੀ ਰਿਕਾਰਡ ਬਣਦਾ ਹੈ।',
              hi: 'सशक्त विधिक मांग। न्यायिक आदेश पत्रक में चोटें दर्ज कराने और तत्काल चिकित्सा परीक्षण से ठोस समकालीन अभिलेख बनता है।',
            },
            proceduralPrinciple: {
              en: 'Promptly request judicial verification of injuries and statutory medical examination during first remand.',
              pa: 'ਪਹਿਲੇ ਰਿਮਾਂਡ ਸਮੇਂ ਸੱਟਾਂ ਦੀ ਅਦਾਲਤੀ ਤਸਦੀਕ ਅਤੇ ਮੈਡੀਕਲ ਜਾਂਚ ਦੀ ਮੰਗ ਤੁਰੰਤ ਕਰੋ।',
              hi: 'प्रथम रिमांड के समय चोटों के न्यायिक सत्यापन व चिकित्सा परीक्षण की मांग तुरंत करें।',
            },
          },
          {
            id: 'remand-2-risky',
            label: {
              en: 'Say you will file a separate complaint next month after the police remand is over.',
              pa: 'ਕਹੋ ਕਿ ਪੁਲਿਸ ਰਿਮਾਂਡ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਬਾਅਦ ਅਗਲੇ ਮਹੀਨੇ ਵੱਖਰੀ ਸ਼ਿਕਾਇਤ ਕਰੋਗੇ।',
              hi: 'कहें कि पुलिस रिमांड समाप्त होने के बाद अगले माह अलग शिकायत करेंगे।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. Delaying injury documentation destroys contemporaneous medical evidence and leaves the accused vulnerable during custody.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। ਦੇਰੀ ਕਰਨ ਨਾਲ ਤਾਜ਼ਾ ਮੈਡੀਕਲ ਸਬੂਤ ਖ਼ਤਮ ਹੋ ਸਕਦੇ ਹਨ।',
              hi: 'जोखिमपूर्ण। विलंब से ताज़ा चिकित्सा साक्ष्य नष्ट हो सकते हैं।',
            },
            proceduralPrinciple: {
              en: 'Contemporaneous medical documentation at first production cannot be reconstructed weeks later.',
              pa: 'ਪਹਿਲੀ ਪੇਸ਼ੀ ਸਮੇਂ ਦਾ ਮੈਡੀਕਲ ਰਿਕਾਰਡ ਹਫ਼ਤਿਆਂ ਬਾਅਦ ਮੁੜ ਨਹੀਂ ਬਣਾਇਆ ਜਾ ਸਕਦਾ।',
              hi: 'प्रथम पेशी के समय का चिकित्सा अभिलेख हफ्तों बाद पुनः नहीं बनाया जा सकता।',
            },
          },
          {
            id: 'remand-2-improper',
            label: {
              en: 'Take mobile phone photos inside the courtroom without permission of the Presiding Judge.',
              pa: 'ਜੱਜ ਸਾਹਿਬ ਦੀ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਅਦਾਲਤ ਦੇ ਅੰਦਰ ਮੋਬਾਈਲ ਨਾਲ ਫੋਟੋਆਂ ਖਿੱਚੋ।',
              hi: 'पीठासीन न्यायाधीश की अनुमति के बिना न्यायालय कक्ष में मोबाइल से फोटो खींचें।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. Unauthorized photography inside a courtroom violates court rules and can trigger contempt proceedings; always seek formal judicial inspection and MLR directions.',
              pa: 'ਗਲਤ। ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਅਦਾਲਤ ਵਿੱਚ ਫੋਟੋਆਂ ਖਿੱਚਣਾ ਅਦਾਲਤੀ ਨਿਯਮਾਂ ਦੀ ਉਲੰਘਣਾ ਹੈ।',
              hi: 'अनुचित। अनुमति के बिना न्यायालय कक्ष में फोटोग्राफी न्यायालय नियमों का उल्लंघन है।',
            },
            proceduralPrinciple: {
              en: 'Follow official courtroom procedure—seek judicial inspection and Government Medical Officer MLR rather than unauthorized recording.',
              pa: 'ਅਧਿਕਾਰਤ ਅਦਾਲਤੀ ਪ੍ਰਕਿਰਿਆ ਰਾਹੀਂ ਮੈਡੀਕਲ ਜਾਂਚ ਕਰਵਾਓ, ਗੈਰ-ਕਾਨੂੰਨੀ ਰਿਕਾਰਡਿੰਗ ਨਾ ਕਰੋ।',
              hi: 'आधिकारिक न्यायिक प्रक्रिया से चिकित्सा परीक्षण कराएं, अनधिकृत रिकॉर्डिंग न करें।',
            },
          },
        ],
      },
      {
        id: 'remand-step-3-custody',
        stepNumber: 3,
        stageTitle: {
          en: 'Opposing Police Custody & Judicial Custody / Bail Prayer',
          pa: 'ਪੁਲਿਸ ਰਿਮਾਂਡ ਦਾ ਵਿਰੋਧ ਅਤੇ ਜ਼ਮਾਨਤ/ਜੁਡੀਸ਼ੀਅਲ ਹਿਰਾਸਤ ਬੇਨਤੀ',
          hi: 'पुलिस रिमांड का विरोध एवं जमानत/न्यायिक हिरासत प्रार्थना',
        },
        speakerRole: 'Public Prosecutor',
        prompt: {
          en: 'Public Prosecutor: "Police custody of 5 days is needed to interrogate the accused thoroughly."',
          pa: 'ਸਰਕਾਰੀ ਵਕੀਲ: "ਮੁਲਜ਼ਮ ਤੋਂ ਡੂੰਘਾਈ ਨਾਲ ਪੁੱਛਗਿੱਛ ਲਈ 5 ਦਿਨਾਂ ਦਾ ਪੁਲਿਸ ਰਿਮਾਂਡ ਚਾਹੀਦਾ ਹੈ।"',
          hi: 'लोक अभियोजक: "अभियुक्त से गहन पूछताछ हेतु 5 दिन का पुलिस रिमांड आवश्यक है।"',
        },
        choices: [
          {
            id: 'remand-3-strong',
            label: {
              en: 'Oppose police remand for lack of specific recovery/investigative grounds in the remand memo, pray for judicial custody (or immediate bail application if maintainable before the SDJM), and seek lawyer-interview access.',
              pa: 'ਰਿਮਾਂਡ ਅਰਜ਼ੀ ਵਿੱਚ ਠੋਸ ਬਰਾਮਦਗੀ ਕਾਰਨ ਨਾ ਹੋਣ ਕਰਕੇ ਪੁਲਿਸ ਰਿਮਾਂਡ ਦਾ ਵਿਰੋਧ ਕਰੋ, ਜੁਡੀਸ਼ੀਅਲ ਹਿਰਾਸਤ (ਜਾਂ ਸੁਣਵਾਈ ਯੋਗ ਹੋਣ ਤੇ ਜ਼ਮਾਨਤ) ਅਤੇ ਵਕੀਲ ਮੁਲਾਕਾਤ ਦੀ ਮੰਗ ਕਰੋ।',
              hi: 'रिमांड आवेदन में ठोस बरामदगी आधार न होने से पुलिस रिमांड का विरोध करें, न्यायिक हिरासत (या अधिकारिता होने पर जमानत) तथा अधिवक्ता भेंट की अनुमति मांगें।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong closing advocacy. Police custody cannot be granted mechanically on vague grounds; seeking judicial custody / bail and counsel access directly safeguards your client.',
              pa: 'ਮਜ਼ਬੂਤ ਸਮਾਪਤੀ। ਅਸਪਸ਼ਟ ਕਾਰਨਾਂ ਉੱਤੇ ਪੁਲਿਸ ਰਿਮਾਂਡ ਮਸ਼ੀਨੀ ਤੌਰ ਉੱਤੇ ਨਹੀਂ ਦਿੱਤਾ ਜਾ ਸਕਦਾ।',
              hi: 'सशक्त समापन। अस्पष्ट आधारों पर पुलिस रिमांड यांत्रिक रूप से नहीं दिया जा सकता।',
            },
            proceduralPrinciple: {
              en: 'Police custody requires specific, recorded investigative necessity; otherwise judicial custody or bail (where within Magistrate competence) should follow.',
              pa: 'ਪੁਲਿਸ ਰਿਮਾਂਡ ਲਈ ਠੋਸ ਅਤੇ ਦਰਜ ਜਾਂਚ ਕਾਰਨ ਲਾਜ਼ਮੀ ਹਨ।',
              hi: 'पुलिस रिमांड के लिए ठोस व अभिलेखित जांच कारण आवश्यक हैं।',
            },
          },
          {
            id: 'remand-3-risky',
            label: {
              en: 'Argue the entire final trial merits and witnesses’ credibility during a 3-minute remand hearing.',
              pa: '3 ਮਿੰਟ ਦੀ ਰਿਮਾਂਡ ਸੁਣਵਾਈ ਵਿੱਚ ਪੂਰੇ ਟ੍ਰਾਇਲ ਦੀ ਗਵਾਹੀ ਉੱਤੇ ਬਹਿਸ ਸ਼ੁਰੂ ਕਰ ਦਿਓ।',
              hi: '3 मिनट की रिमांड सुनवाई में पूरे विचारण के साक्ष्यों पर बहस प्रारंभ कर दें।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. Remand hearings are focused on arrest legality and necessity of custody—not a mini-trial on final guilt.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। ਰਿਮਾਂਡ ਸੁਣਵਾਈ ਗ੍ਰਿਫ਼ਤਾਰੀ ਦੀ ਵੈਧਤਾ ਅਤੇ ਹਿਰਾਸਤ ਦੀ ਲੋੜ ਉੱਤੇ ਕੇਂਦਰਿਤ ਹੁੰਦੀ ਹੈ, ਪੂਰੇ ਟ੍ਰਾਇਲ ਉੱਤੇ ਨਹੀਂ।',
              hi: 'जोखिमपूर्ण। रिमांड सुनवाई गिरफ्तारी की वैधता व हिरासत की आवश्यकता पर केंद्रित होती है, पूर्ण विचारण पर नहीं।',
            },
            proceduralPrinciple: {
              en: 'Tailor submissions strictly to the procedural stage before the Court.',
              pa: 'ਆਪਣੀ ਬਹਿਸ ਨੂੰ ਅਦਾਲਤ ਅੱਗੇ ਮੌਜੂਦਾ ਪ੍ਰਕਿਰਿਆਤਮਕ ਪੜਾਅ ਤੱਕ ਸੀਮਤ ਰੱਖੋ।',
              hi: 'अपनी बहस को न्यायालय के समक्ष वर्तमान प्रक्रियात्मक चरण तक सीमित रखें।',
            },
          },
          {
            id: 'remand-3-improper',
            label: {
              en: 'Walk out of the courtroom in protest when the Magistrate reads the case diary.',
              pa: 'ਜਦੋਂ ਮੈਜਿਸਟ੍ਰੇਟ ਕੇਸ ਡਾਇਰੀ ਪੜ੍ਹ ਰਹੇ ਹੋਣ ਤਾਂ ਵਿਰੋਧ ਵਿੱਚ ਅਦਾਲਤ ਛੱਡ ਕੇ ਬਾਹਰ ਚਲੇ ਜਾਓ।',
              hi: 'जब मजिस्ट्रेट केस डायरी पढ़ रहे हों तो विरोध में न्यायालय से बाहर चले जाएं।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. Abandoning your client during remand leaves them unrepresented when custody orders are signed.',
              pa: 'ਗਲਤ। ਰਿਮਾਂਡ ਸੁਣਵਾਈ ਦੌਰਾਨ ਅਦਾਲਤ ਛੱਡਣ ਨਾਲ ਤੁਹਾਡਾ ਮੁਵੱਕਿਲ ਬਿਨਾਂ ਪੈਰਵੀ ਰਹਿ ਜਾਂਦਾ ਹੈ।',
              hi: 'अनुचित। रिमांड सुनवाई में न्यायालय छोड़ने से आपका मुवक्किल बिना प्रतिनिधित्व रह जाता है।',
            },
            proceduralPrinciple: {
              en: 'Remain present until the remand order is dictated and ensure your objections are noted on the order sheet.',
              pa: 'ਰਿਮਾਂਡ ਹੁਕਮ ਲਿਖੇ ਜਾਣ ਤੱਕ ਅਦਾਲਤ ਵਿੱਚ ਮੌਜੂਦ ਰਹੋ ਅਤੇ ਆਪਣੇ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ।',
              hi: 'रिमांड आदेश लिखे जाने तक उपस्थित रहें और अपनी आपत्तियाँ आदेश पत्रक पर दर्ज कराएं।',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'sim-punjab-trial-cross-exam',
    forumId: 'ph-high-court-practice',
    title: {
      en: 'Criminal Trial Cross-Examination & Evidence Objection Drill',
      pa: 'ਫੌਜਦਾਰੀ ਟ੍ਰਾਇਲ ਜਿਰਾਹ ਅਤੇ ਸਬੂਤ ਇਤਰਾਜ਼ ਅਭਿਆਸ',
      hi: 'आपराधिक विचारण जिरह एवं साक्ष्य आपत्ति अभ्यास',
    },
    subtitle: {
      en: 'Electronic Record Certificate (BSA s. 62–63 ↔ IEA s. 65A–65B), Leading Questions & Record Preservation',
      pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਸਰਟੀਫਿਕੇਟ (BSA 62–63 ↔ IEA 65A–65B), ਲੀਡਿੰਗ ਸਵਾਲ ਅਤੇ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਨਾ',
      hi: 'इलेक्ट्रॉनिक अभिलेख प्रमाण-पत्र (BSA 62–63 ↔ IEA 65A–65B), सूचक प्रश्न एवं आपत्ति अभिलेखन',
    },
    caseFactSummary: {
      en: 'Fictional Training Fact Pattern: During prosecution evidence in a Punjab criminal trial governed by BSA, 2023, the Investigating Officer seeks to exhibit a pen-drive containing CCTV footage copied from a shop DVR without any statutory certificate, and the prosecutor puts a leading question on a disputed fact during examination-in-chief.',
      pa: 'ਕਾਲਪਨਿਕ ਅਭਿਆਸ ਤੱਥ: BSA, 2023 ਅਧੀਨ ਚੱਲ ਰਹੇ ਪੰਜਾਬ ਦੇ ਫੌਜਦਾਰੀ ਟ੍ਰਾਇਲ ਵਿੱਚ ਜਾਂਚ ਅਧਿਕਾਰੀ ਬਿਨਾਂ ਕਿਸੇ ਕਾਨੂੰਨੀ ਸਰਟੀਫਿਕੇਟ ਦੇ ਦੁਕਾਨ ਦੇ DVR ਤੋਂ ਕਾਪੀ ਕੀਤੀ CCTV ਫੁਟੇਜ ਵਾਲੀ ਪੈਨ-ਡ੍ਰਾਈਵ ਪੇਸ਼ ਕਰ ਰਿਹਾ ਹੈ ਅਤੇ ਸਰਕਾਰੀ ਵਕੀਲ ਮੁੱਖ ਗਵਾਹੀ ਵਿੱਚ ਵਿਵਾਦਤ ਤੱਥ ਉੱਤੇ ਲੀਡਿੰਗ ਸਵਾਲ ਪੁੱਛਦਾ ਹੈ।',
      hi: 'काल्पनिक अभ्यास तथ्य: BSA, 2023 के अंतर्गत चल रहे पंजाब आपराधिक विचारण में जांच अधिकारी बिना किसी वैधानिक प्रमाण-पत्र के दुकान के DVR से कॉपी की गई CCTV फुटेज वाली पेन-ड्राइव प्रस्तुत कर रहा है और लोक अभियोजक मुख्य परीक्षा में विवादित तथ्य पर सूचक प्रश्न पूछता है।',
    },
    fictionalSimulation: true,
    editorialStage: 'draft',
    verificationStatus: 'unverified',
    filingReady: false,
    notLegalAdvice: true,
    linkedStatutoryIds: ['map-iea-65b-bsa-63', 'map-iea-25-27-bsa-23'],
    steps: [
      {
        id: 'trial-step-1-electronic',
        stepNumber: 1,
        stageTitle: {
          en: 'Electronic Record Admissibility Objection (BSA s. 62–63 ↔ IEA s. 65A–65B)',
          pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਗ੍ਰਹਿਣਯੋਗਤਾ ਇਤਰਾਜ਼ (BSA 62–63 ↔ IEA 65A–65B)',
          hi: 'इलेक्ट्रॉनिक अभिलेख ग्राह्यता आपत्ति (BSA 62–63 ↔ IEA 65A–65B)',
        },
        speakerRole: 'Public Prosecutor',
        prompt: {
          en: 'Public Prosecutor: "PW-4 (IO), please produce the pen-drive containing the copied CCTV clip so the Court may mark it as Exhibit P-7." (No Schedule certificate under Sec. 63 BSA / 65B IEA is attached, and the original DVR is not produced.)',
          pa: 'ਸਰਕਾਰੀ ਵਕੀਲ: "ਗਵਾਹ PW-4 (IO), ਕਾਪੀ ਕੀਤੀ CCTV ਵਾਲੀ ਪੈਨ-ਡ੍ਰਾਈਵ ਪੇਸ਼ ਕਰੋ ਤਾਂ ਜੋ ਅਦਾਲਤ ਇਸਨੂੰ Exhibit P-7 ਮਾਰਕ ਕਰੇ।" (ਧਾਰਾ 63 BSA / 65B IEA ਦਾ ਕੋਈ ਸਰਟੀਫਿਕੇਟ ਨਹੀਂ ਲੱਗਾ।)',
          hi: 'लोक अभियोजक: "साक्षी PW-4 (IO), कॉपी की गई CCTV वाली पेन-ड्राइव प्रस्तुत करें ताकि न्यायालय इसे Exhibit P-7 अंकित करे।" (धारा 63 BSA / 65B IEA का कोई प्रमाण-पत्र संलग्न नहीं है।)',
        },
        linkedStatutoryId: 'map-iea-65b-bsa-63',
        choices: [
          {
            id: 'trial-1-strong',
            label: {
              en: 'Raise a timely, specific objection to mode of proof and admissibility before exhibition: secondary electronic copy (pen-drive) lacks the mandatory Sec. 63 BSA, 2023 Schedule certificate (Part A & Part B with hash value; formerly Sec. 65B IEA) and request the objection be recorded on the deposition sheet.',
              pa: 'Exhibit ਮਾਰਕ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਸਪਸ਼ਟ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ ਕਿ ਸੈਕੰਡਰੀ ਇਲੈਕਟ੍ਰਾਨਿਕ ਕਾਪੀ (ਪੈਨ-ਡ੍ਰਾਈਵ) ਨਾਲ ਧਾਰਾ 63 BSA, 2023 (ਪਹਿਲਾਂ 65B IEA) ਦਾ ਲਾਜ਼ਮੀ ਅਨੁਸੂਚੀ ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਹੈਸ਼ ਵੈਲਿਊ ਨਹੀਂ ਹੈ।',
              hi: 'Exhibit अंकित होने से पूर्व ही स्पष्ट आपत्ति दर्ज कराएं कि द्वितीयक इलेक्ट्रॉनिक प्रति (पेन-ड्राइव) के साथ धारा 63 BSA, 2023 (पूर्व 65B IEA) का अनिवार्य अनुसूची प्रमाण-पत्र व हैश मान संलग्न नहीं है।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong trial objection. Objecting to mode of proof *before* an electronic copy is exhibited preserves the statutory defect on the trial record and cites the exact Sec. 63 BSA / Sec. 65B IEA transition.',
              pa: 'ਮਜ਼ਬੂਤ ਟ੍ਰਾਇਲ ਇਤਰਾਜ਼। Exhibit ਮਾਰਕ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣ ਨਾਲ ਸਬੂਤ ਦੀ ਕਮੀ ਟ੍ਰਾਇਲ ਰਿਕਾਰਡ ਵਿੱਚ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦੀ ਹੈ।',
              hi: 'सशक्त विचारण आपत्ति। Exhibit अंकित होने से पूर्व आपत्ति दर्ज कराने से साक्ष्य की त्रुटि विचारण अभिलेख में सुरक्षित रहती है।',
            },
            proceduralPrinciple: {
              en: 'Object to mode of proof and missing Sec. 63 BSA / Sec. 65B IEA certificate at the moment the electronic record is tendered.',
              pa: 'ਇਲੈਕਟ੍ਰਾਨਿਕ ਰਿਕਾਰਡ ਪੇਸ਼ ਹੁੰਦੇ ਸਾਰ ਧਾਰਾ 63 BSA / 65B IEA ਸਰਟੀਫਿਕੇਟ ਦੀ ਘਾਟ ਉੱਤੇ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਓ।',
              hi: 'इलेक्ट्रॉनिक अभिलेख प्रस्तुत होते ही धारा 63 BSA / 65B IEA प्रमाण-पत्र के अभाव पर आपत्ति दर्ज कराएं।',
            },
          },
          {
            id: 'trial-1-risky',
            label: {
              en: 'Remain silent while the pen-drive is exhibited without objection, planning to mention it for the first time in final arguments months later.',
              pa: 'ਪੈਨ-ਡ੍ਰਾਈਵ Exhibit ਹੋਣ ਵੇਲੇ ਚੁੱਪ ਰਹੋ ਅਤੇ ਮਹੀਨਿਆਂ ਬਾਅਦ ਅੰਤਿਮ ਬਹਿਸ ਵਿੱਚ ਬੋਲਣ ਦੀ ਉਡੀਕ ਕਰੋ।',
              hi: 'पेन-ड्राइव Exhibit होते समय मौन रहें और महीनों बाद अंतिम बहस में बोलने की प्रतीक्षा करें।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. Failing to object to mode of proof when a document/record is tendered can weaken appellate objections even though inherent inadmissibility remains arguable.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। ਪੇਸ਼ਗੀ ਸਮੇਂ mode of proof ਉੱਤੇ ਇਤਰਾਜ਼ ਨਾ ਕਰਨ ਨਾਲ ਬਾਅਦ ਵਿੱਚ ਇਤਰਾਜ਼ ਕਮਜ਼ੋਰ ਪੈ ਸਕਦਾ ਹੈ।',
              hi: 'जोखिमपूर्ण। प्रस्तुति के समय mode of proof पर आपत्ति न करने से बाद में आपत्ति कमज़ोर पड़ सकती है।',
            },
            proceduralPrinciple: {
              en: 'Timely objection at the stage of tendering is essential for mode-of-proof challenges.',
              pa: 'ਦਸਤਾਵੇਜ਼ ਪੇਸ਼ ਹੋਣ ਦੇ ਪੜਾਅ ਉੱਤੇ ਤੁਰੰਤ ਇਤਰਾਜ਼ ਦਰਜ ਕਰਵਾਉਣਾ ਜ਼ਰੂਰੀ ਹੈ।',
              hi: 'अभिलेख प्रस्तुत होने के चरण पर तत्काल आपत्ति दर्ज कराना आवश्यक है।',
            },
          },
          {
            id: 'trial-1-improper',
            label: {
              en: 'Grab the pen-drive from the witness box to inspect it yourself without Court leave.',
              pa: 'ਅਦਾਲਤ ਦੀ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਗਵਾਹ ਦੇ ਹੱਥੋਂ ਪੈਨ-ਡ੍ਰਾਈਵ ਫੜ ਲਓ।',
              hi: 'न्यायालय की अनुमति के बिना साक्षी से पेन-ड्राइव ले लें।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. Handling court exhibits without leave of the Presiding Judge breaches courtroom protocol and chain-of-custody discipline.',
              pa: 'ਗਲਤ। ਜੱਜ ਸਾਹਿਬ ਦੀ ਇਜਾਜ਼ਤ ਤੋਂ ਬਿਨਾਂ ਅਦਾਲਤੀ Exhibit ਨੂੰ ਹੱਥ ਲਗਾਉਣਾ ਪ੍ਰੋਟੋਕੋਲ ਦੀ ਉਲੰਘਣਾ ਹੈ।',
              hi: 'अनुचित। पीठासीन न्यायाधीश की अनुमति के बिना न्यायालयीन Exhibit को छूना प्रोटोकॉल का उल्लंघन है।',
            },
            proceduralPrinciple: {
              en: 'Always inspect tendered exhibits only with the explicit permission of the Presiding Judge.',
              pa: 'ਪੇਸ਼ ਕੀਤੇ Exhibit ਦੀ ਜਾਂਚ ਹਮੇਸ਼ਾਂ ਜੱਜ ਸਾਹਿਬ ਦੀ ਇਜਾਜ਼ਤ ਨਾਲ ਕਰੋ।',
              hi: 'प्रस्तुत Exhibit का निरीक्षण सदैव न्यायाधीश की अनुमति से करें।',
            },
          },
        ],
      },
      {
        id: 'trial-step-2-leading',
        stepNumber: 2,
        stageTitle: {
          en: 'Leading Question During Examination-in-Chief',
          pa: 'ਮੁੱਖ ਗਵਾਹੀ ਦੌਰਾਨ ਲੀਡਿੰਗ ਸਵਾਲ ਉੱਤੇ ਇਤਰਾਜ਼',
          hi: 'मुख्य परीक्षा के दौरान सूचक प्रश्न पर आपत्ति',
        },
        speakerRole: 'Public Prosecutor',
        prompt: {
          en: 'Public Prosecutor (in Examination-in-Chief of a prosecution witness): "Isn’t it true that the accused specifically confessed to you inside the police station that he committed the theft?"',
          pa: 'ਸਰਕਾਰੀ ਵਕੀਲ (ਮੁੱਖ ਗਵਾਹੀ ਵਿੱਚ): "ਕੀ ਇਹ ਸੱਚ ਨਹੀਂ ਕਿ ਮੁਲਜ਼ਮ ਨੇ ਥਾਣੇ ਅੰਦਰ ਤੁਹਾਡੇ ਸਾਹਮਣੇ ਖਾਸ ਤੌਰ ਉੱਤੇ ਚੋਰੀ ਕਰਨ ਦਾ ਇਕਬਾਲ ਕੀਤਾ ਸੀ?"',
          hi: 'लोक अभियोजक (मुख्य परीक्षा में): "क्या यह सत्य नहीं है कि अभियुक्त ने थाने के भीतर आपके सामने विशेष रूप से चोरी करने की संस्वीकृति की थी?"',
        },
        linkedStatutoryId: 'map-iea-25-27-bsa-23',
        choices: [
          {
            id: 'trial-2-strong',
            label: {
              en: 'Object immediately on two grounds: (1) leading question on a contested material fact is impermissible in examination-in-chief without court permission, and (2) an alleged confession in police custody is hit by Sec. 23 BSA, 2023 (Secs. 25–26 IEA) unless falling strictly within the discovery proviso.',
              pa: 'ਤੁਰੰਤ ਦੋ ਆਧਾਰਾਂ ਉੱਤੇ ਇਤਰਾਜ਼ ਕਰੋ: (1) ਮੁੱਖ ਗਵਾਹੀ ਵਿੱਚ ਵਿਵਾਦਤ ਤੱਥ ਉੱਤੇ ਲੀਡਿੰਗ ਸਵਾਲ ਗੈਰ-ਕਾਨੂੰਨੀ ਹੈ, ਅਤੇ (2) ਪੁਲਿਸ ਹਿਰਾਸਤ ਵਿੱਚ ਇਕਬਾਲ ਧਾਰਾ 23 BSA, 2023 (ਧਾਰਾ 25–26 IEA) ਅਧੀਨ ਗ੍ਰਹਿਣਯੋਗ ਨਹੀਂ।',
              hi: 'तत्काल दो आधारों पर आपत्ति करें: (1) मुख्य परीक्षा में विवादित तथ्य पर सूचक प्रश्न अनुचित है, तथा (2) पुलिस हिरासत में संस्वीकृति धारा 23 BSA, 2023 (धारा 25–26 IEA) के अंतर्गत अग्राह्य है।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong dual objection. You caught both the procedural defect (leading question in chief) and the substantive evidentiary bar (police-custody confession under Sec. 23 BSA / Secs. 25–26 IEA).',
              pa: 'ਮਜ਼ਬੂਤ ਦੋਹਰਾ ਇਤਰਾਜ਼। ਤੁਸੀਂ ਲੀਡਿੰਗ ਸਵਾਲ ਅਤੇ ਪੁਲਿਸ ਹਿਰਾਸਤ ਇਕਬਾਲ (ਧਾਰਾ 23 BSA / 25–26 IEA) ਦੋਵਾਂ ਕਾਨੂੰਨੀ ਨੁਕਤਿਆਂ ਨੂੰ ਫੜ ਲਿਆ।',
              hi: 'सशक्त दोहरी आपत्ति। आपने सूचक प्रश्न और पुलिस हिरासत संस्वीकृति (धारा 23 BSA / 25–26 IEA) दोनों विधिक त्रुटियों को पकड़ा।',
            },
            proceduralPrinciple: {
              en: 'Leading questions on disputed facts are barred in examination-in-chief, and police confessions are inadmissible under Sec. 23 BSA (Secs. 25–26 IEA).',
              pa: 'ਮੁੱਖ ਗਵਾਹੀ ਵਿੱਚ ਵਿਵਾਦਤ ਤੱਥਾਂ ਉੱਤੇ ਲੀਡਿੰਗ ਸਵਾਲ ਮਨ੍ਹਾ ਹਨ ਅਤੇ ਪੁਲਿਸ ਇਕਬਾਲ ਧਾਰਾ 23 BSA ਅਧੀਨ ਅਗ੍ਰਹਿਣਯੋਗ ਹੈ।',
              hi: 'मुख्य परीक्षा में विवादित तथ्यों पर सूचक प्रश्न वर्जित हैं और पुलिस संस्वीकृति धारा 23 BSA के अंतर्गत अग्राह्य है।',
            },
          },
          {
            id: 'trial-2-risky',
            label: {
              en: 'Let the witness answer first and only object after the damaging statement is already typed into the record.',
              pa: 'ਪਹਿਲਾਂ ਗਵਾਹ ਨੂੰ ਜਵਾਬ ਦੇਣ ਦਿਓ ਅਤੇ ਬਿਆਨ ਟਾਈਪ ਹੋਣ ਤੋਂ ਬਾਅਦ ਇਤਰਾਜ਼ ਕਰੋ।',
              hi: 'पहले साक्षी को उत्तर देने दें और कथन टाइप होने के बाद आपत्ति करें।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. Objecting before the witness answers stops improper suggestion in real time; waiting lets suggestive wording colour the transcript.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। ਗਵਾਹ ਦੇ ਜਵਾਬ ਤੋਂ ਪਹਿਲਾਂ ਇਤਰਾਜ਼ ਕਰਨਾ ਜ਼ਰੂਰੀ ਹੁੰਦਾ ਹੈ।',
              hi: 'जोखिमपूर्ण। साक्षी के उत्तर देने से पहले आपत्ति करना आवश्यक होता है।',
            },
            proceduralPrinciple: {
              en: 'Rise promptly before the witness answers an improper leading question.',
              pa: 'ਗਲਤ ਲੀਡਿੰਗ ਸਵਾਲ ਉੱਤੇ ਗਵਾਹ ਦੇ ਜਵਾਬ ਤੋਂ ਪਹਿਲਾਂ ਤੁਰੰਤ ਇਤਰਾਜ਼ ਕਰੋ।',
              hi: 'अनुचित सूचक प्रश्न पर साक्षी के उत्तर देने से पहले तुरंत आपत्ति करें।',
            },
          },
          {
            id: 'trial-2-improper',
            label: {
              en: 'Tell the witness directly not to speak instead of addressing your objection to the Presiding Judge.',
              pa: 'ਜੱਜ ਸਾਹਿਬ ਨੂੰ ਸੰਬੋਧਨ ਕਰਨ ਦੀ ਬਜਾਏ ਸਿੱਧਾ ਗਵਾਹ ਨੂੰ ਚੁੱਪ ਰਹਿਣ ਲਈ ਕਹੋ।',
              hi: 'न्यायाधीश को संबोधित करने के बजाय सीधे साक्षी को चुप रहने के लिए कहें।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. Counsel must always address objections to the Bench, never issue commands directly to a witness.',
              pa: 'ਗਲਤ। ਇਤਰਾਜ਼ ਹਮੇਸ਼ਾਂ ਮਾਨਯੋਗ ਜੱਜ ਸਾਹਿਬ ਨੂੰ ਸੰਬੋਧਨ ਕਰਕੇ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਗਵਾਹ ਨੂੰ ਸਿੱਧਾ ਹੁਕਮ ਨਹੀਂ ਦਿੱਤਾ ਜਾਂਦਾ।',
              hi: 'अनुचित। आपत्ति सदैव पीठासीन न्यायाधीश को संबोधित की जाती है, साक्षी को सीधा आदेश नहीं दिया जाता।',
            },
            proceduralPrinciple: {
              en: 'Address every evidentiary objection respectfully to the Bench.',
              pa: 'ਹਰ ਸਬੂਤ ਇਤਰਾਜ਼ ਸਤਿਕਾਰ ਸਹਿਤ ਅਦਾਲਤ (Bench) ਨੂੰ ਸੰਬੋਧਨ ਕਰੋ।',
              hi: 'प्रत्येक साक्ष्य आपत्ति सम्मानपूर्वक न्यायालय (Bench) को संबोधित करें।',
            },
          },
        ],
      },
      {
        id: 'trial-step-3-preservation',
        stepNumber: 3,
        stageTitle: {
          en: 'Preserving Evidentiary Objections on Record for Appeal',
          pa: 'ਅਪੀਲ ਲਈ ਸਬੂਤ ਇਤਰਾਜ਼ ਰਿਕਾਰਡ ਉੱਤੇ ਸੁਰੱਖਿਅਤ ਰੱਖਣਾ',
          hi: 'अपील हेतु साक्ष्य आपत्ति अभिलेख पर सुरक्षित रखना',
        },
        speakerRole: 'Bench',
        prompt: {
          en: 'Bench: "Counsel, I will mark the pen-drive subject to your objection and decide admissibility at the final stage. Anything else before cross-examination proceeds?"',
          pa: 'ਅਦਾਲਤ: "ਵਕੀਲ ਸਾਹਿਬ, ਮੈਂ ਪੈਨ-ਡ੍ਰਾਈਵ ਨੂੰ ਤੁਹਾਡੇ ਇਤਰਾਜ਼ ਦੇ ਅਧੀਨ (subject to objection) ਮਾਰਕ ਕਰ ਰਿਹਾ ਹਾਂ ਅਤੇ ਅੰਤਿਮ ਪੜਾਅ ਉੱਤੇ ਫ਼ੈਸਲਾ ਕਰਾਂਗਾ। ਜਿਰਾਹ ਤੋਂ ਪਹਿਲਾਂ ਕੁਝ ਹੋਰ?"',
          hi: 'न्यायालय: "अधिवक्ता महोदय, मैं पेन-ड्राइव को आपकी आपत्ति के अधीन (subject to objection) अंकित कर रहा हूँ और अंतिम चरण में निर्णय करूँगा। जिरह से पूर्व कुछ और?"',
        },
        linkedStatutoryId: 'map-iea-65b-bsa-63',
        choices: [
          {
            id: 'trial-3-strong',
            label: {
              en: 'Respectfully confirm that the exact grounds of objection (mode of proof & missing Sec. 63 BSA / 65B IEA certificate) are expressly typed verbatim on the deposition sheet, and cross-examine without waiving the objection.',
              pa: 'ਸਤਿਕਾਰ ਸਹਿਤ ਪੁਸ਼ਟੀ ਕਰੋ ਕਿ ਇਤਰਾਜ਼ ਦੇ ਸਪਸ਼ਟ ਕਾਰਨ (ਧਾਰਾ 63 BSA / 65B IEA ਸਰਟੀਫਿਕੇਟ ਦੀ ਘਾਟ) ਗਵਾਹੀ ਸ਼ੀਟ ਉੱਤੇ ਦਰਜ ਹੋ ਗਏ ਹਨ ਅਤੇ ਇਤਰਾਜ਼ ਕਾਇਮ ਰੱਖਦੇ ਹੋਏ ਜਿਰਾਹ ਕਰੋ।',
              hi: 'सम्मानपूर्वक पुष्टि करें कि आपत्ति के स्पष्ट आधार (धारा 63 BSA / 65B IEA प्रमाण-पत्र का अभाव) साक्ष्य पत्रक पर दर्ज हो गए हैं और आपत्ति सुरक्षित रखते हुए जिरह करें।',
            },
            rating: 'strong',
            points: 25,
            feedback: {
              en: 'Strong appellate-minded trial practice. Ensuring the specific statutory objection is typed verbatim on the deposition sheet protects the record for final arguments and any High Court appeal.',
              pa: 'ਮਜ਼ਬੂਤ ਟ੍ਰਾਇਲ ਅਭਿਆਸ। ਗਵਾਹੀ ਸ਼ੀਟ ਉੱਤੇ ਸਪਸ਼ਟ ਕਾਨੂੰਨੀ ਇਤਰਾਜ਼ ਦਰਜ ਹੋਣ ਨਾਲ ਅੰਤਿਮ ਬਹਿਸ ਅਤੇ ਹਾਈ ਕੋਰਟ ਅਪੀਲ ਲਈ ਰਿਕਾਰਡ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦਾ ਹੈ।',
              hi: 'उत्कृष्ट विचारण अभ्यास। साक्ष्य पत्रक पर स्पष्ट विधिक आपत्ति दर्ज होने से अंतिम बहस और उच्च न्यायालय अपील हेतु अभिलेख सुरक्षित रहता है।',
            },
            proceduralPrinciple: {
              en: 'Verify that every tentative exhibition records the exact statutory objection on the deposition sheet before proceeding to cross-examination.',
              pa: 'ਜਿਰਾਹ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ ਕਾਨੂੰਨੀ ਇਤਰਾਜ਼ ਗਵਾਹੀ ਰਿਕਾਰਡ ਉੱਤੇ ਦਰਜ ਹੈ।',
              hi: 'जिरह प्रारंभ करने से पहले सुनिश्चित करें कि आपकी विधिक आपत्ति साक्ष्य अभिलेख पर दर्ज है।',
            },
          },
          {
            id: 'trial-3-risky',
            label: {
              en: 'Accept the Judge’s verbal assurance without checking whether the stenographer actually typed the objection on the deposition sheet.',
              pa: 'ਗਵਾਹੀ ਸ਼ੀਟ ਪੜ੍ਹੇ ਬਿਨਾਂ ਹੀ ਮੰਨ ਲਓ ਕਿ ਸਟੈਨੋ ਨੇ ਇਤਰਾਜ਼ ਲਿਖ ਲਿਆ ਹੋਵੇਗਾ।',
              hi: 'साक्ष्य पत्रक पढ़े बिना ही मान लें कि आशुलिपिक ने आपत्ति लिख ली होगी।',
            },
            rating: 'risky',
            points: 12,
            feedback: {
              en: 'Risky. Appellate courts read only the signed transcript—if an objection is not typed on the deposition sheet, it is treated as never raised.',
              pa: 'ਜੋਖਮ ਭਰਿਆ। ਅਪੀਲੀ ਅਦਾਲਤ ਸਿਰਫ਼ ਲਿਖਤੀ ਰਿਕਾਰਡ ਪੜ੍ਹਦੀ ਹੈ; ਜੇ ਇਤਰਾਜ਼ ਟਾਈਪ ਨਹੀਂ ਹੋਇਆ ਤਾਂ ਉਹ ਰਿਕਾਰਡ ਵਿੱਚ ਨਹੀਂ ਮੰਨਿਆ ਜਾਂਦਾ।',
              hi: 'जोखिमपूर्ण। अपीलीय न्यायालय केवल लिखित अभिलेख देखता है; यदि आपत्ति टाइप नहीं हुई तो वह अभिलेख में नहीं मानी जाती।',
            },
            proceduralPrinciple: {
              en: 'Always verify the typed deposition sheet before signing or closing cross-examination.',
              pa: 'ਜਿਰਾਹ ਖ਼ਤਮ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਟਾਈਪ ਹੋਈ ਗਵਾਹੀ ਸ਼ੀਟ ਜ਼ਰੂਰ ਪੜ੍ਹੋ।',
              hi: 'जिरह समाप्त करने से पूर्व टाइप किया हुआ साक्ष्य पत्रक अवश्य पढ़ें।',
            },
          },
          {
            id: 'trial-3-improper',
            label: {
              en: 'Refuse to cross-examine the witness altogether until the trial is stayed.',
              pa: 'ਮੁਕੱਦਮੇ ਉੱਤੇ ਸਟੇਅ ਲੱਗਣ ਤੱਕ ਗਵਾਹ ਦੀ ਜਿਰਾਹ ਕਰਨ ਤੋਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਇਨਕਾਰ ਕਰ ਦਿਓ।',
              hi: 'विचारण स्थगित होने तक साक्षी की जिरह करने से पूरी तरह इनकार कर दें।',
            },
            rating: 'improper',
            points: 0,
            feedback: {
              en: 'Improper. Refusing to cross-examine can result in cross-examination being treated as "Nil — opportunity given", severely prejudicing the defence.',
              pa: 'ਗਲਤ। ਜਿਰਾਹ ਤੋਂ ਇਨਕਾਰ ਕਰਨ ਨਾਲ ਅਦਾਲਤ "Nil — opportunity given" ਦਰਜ ਕਰ ਸਕਦੀ ਹੈ, ਜਿਸ ਨਾਲ ਬਚਾਅ ਪੱਖ ਨੂੰ ਭਾਰੀ ਨੁਕਸਾਨ ਹੁੰਦਾ ਹੈ।',
              hi: 'अनुचित। जिरह से इनकार करने पर न्यायालय "Nil — opportunity given" दर्ज कर सकता है, जिससे बचाव पक्ष को गंभीर क्षति होती है।',
            },
            proceduralPrinciple: {
              en: 'Preserve the objection on record and proceed diligently with cross-examination; never risk a "Nil" cross-examination order.',
              pa: 'ਇਤਰਾਜ਼ ਰਿਕਾਰਡ ਉੱਤੇ ਰੱਖ ਕੇ ਜਿਰਾਹ ਜ਼ਰੂਰ ਕਰੋ; ਕਦੇ ਵੀ "Nil" ਜਿਰਾਹ ਦਾ ਜੋਖਮ ਨਾ ਲਓ।',
              hi: 'आपत्ति अभिलेख पर सुरक्षित रखकर जिरह अवश्य करें; कभी भी "Nil" जिरह का जोखिम न लें।',
            },
          },
        ],
      },
    ],
  },
];

export function getLinkedSimulatorStatutoryMapping(mappingId?: string): StatutoryMappingRecord | null {
  if (!mappingId) return null;
  return STATUTORY_MAPPINGS.find((m) => m.id === mappingId) ?? null;
}

export function assertSimulatorStorageSafety(): {
  memoryOnlyEnforced: boolean;
  clientNotesBlocked: boolean;
  caseFileNotesBlocked: boolean;
} {
  const clientCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'client_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });
  const caseFileCheck = canPersistToUnencryptedLocalStorage({
    recordType: 'case_file_note',
    containsConfidentialClientData: true,
    isEncrypted: false,
  });

  return {
    memoryOnlyEnforced: !clientCheck.allowed && !caseFileCheck.allowed,
    clientNotesBlocked: !clientCheck.allowed,
    caseFileNotesBlocked: !caseFileCheck.allowed,
  };
}

export function evaluateSimulatorDecision(input: {
  scenarioId: string;
  stepId: string;
  choiceId: string;
}): DecisionEvaluationResult {
  const scenario = SIMULATOR_SCENARIOS.find((s) => s.id === input.scenarioId);
  if (!scenario) {
    return { ok: false, error: `Unknown scenarioId: "${input.scenarioId}".` };
  }

  const step = scenario.steps.find((st) => st.id === input.stepId);
  if (!step) {
    return { ok: false, error: `Unknown stepId: "${input.stepId}" for scenario "${scenario.id}".` };
  }

  const choice = step.choices.find((c) => c.id === input.choiceId);
  if (!choice) {
    return { ok: false, error: `Unknown choiceId: "${input.choiceId}" for step "${step.id}".` };
  }

  const maxStepPoints = Math.max(...step.choices.map((c) => c.points));

  return {
    ok: true,
    scenarioId: scenario.id,
    stepId: step.id,
    choiceId: choice.id,
    rating: choice.rating,
    pointsAwarded: choice.points,
    maxStepPoints,
    feedback: choice.feedback,
    proceduralPrinciple: choice.proceduralPrinciple,
    linkedStatutoryId: step.linkedStatutoryId,
    fictionalSimulation: true,
    filingReady: false,
  };
}

export function evaluateSimulatorDebrief(input: {
  scenarioId: string;
  selections: ReadonlyArray<StepSelectionInput>;
}): DebriefEvaluationResult {
  const scenario = SIMULATOR_SCENARIOS.find((s) => s.id === input.scenarioId);
  if (!scenario) {
    return { ok: false, error: `Unknown scenarioId: "${input.scenarioId}".` };
  }

  if (input.selections.length !== scenario.steps.length) {
    return {
      ok: false,
      error: `Expected ${scenario.steps.length} step selections for scenario "${scenario.id}", received ${input.selections.length}.`,
    };
  }

  const seenStepIds = new Set<string>();
  const stepResults: Array<{
    stepId: string;
    choiceId: string;
    rating: ChoiceRating;
    pointsAwarded: number;
    maxStepPoints: number;
  }> = [];

  let totalScore = 0;
  let maxScore = 0;

  for (const sel of input.selections) {
    if (seenStepIds.has(sel.stepId)) {
      return { ok: false, error: `Duplicate stepId "${sel.stepId}" in debrief selections.` };
    }
    seenStepIds.add(sel.stepId);

    const decision = evaluateSimulatorDecision({
      scenarioId: scenario.id,
      stepId: sel.stepId,
      choiceId: sel.choiceId,
    });
    if (!decision.ok) {
      return decision;
    }

    totalScore += decision.pointsAwarded;
    maxScore += decision.maxStepPoints;
    stepResults.push({
      stepId: decision.stepId,
      choiceId: decision.choiceId,
      rating: decision.rating,
      pointsAwarded: decision.pointsAwarded,
      maxStepPoints: decision.maxStepPoints,
    });
  }

  const percentage = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  const band =
    percentage >= 80
      ? 'procedural_strength'
      : percentage >= 50
        ? 'needs_procedural_refinement'
        : 'high_procedural_risk';

  return {
    ok: true,
    scenarioId: scenario.id,
    totalScore,
    maxScore,
    percentage,
    band,
    fictionalSimulation: true,
    filingReady: false,
    notLegalAdvice: true,
    editorialStage: scenario.editorialStage,
    disclaimer: COURTROOM_SIMULATOR_DISCLAIMER,
    stepResults,
  };
}

export function formatSimulatorText(field: LocalizedField, language: LanguageMode): string {
  if (language === 'pa') return field.pa;
  if (language === 'hi') return field.hi;
  if (language === 'bilingual') return `${field.en} · ${field.pa}`;
  return field.en;
}

export function getLocalizedSimulatorStrings(language: LanguageMode) {
  const dict = {
    en: {
      title: 'Virtual Courtroom Simulator',
      subtitle:
        'Interactive fictional Punjab criminal-practice drills for Sangrur Sessions, Sunam SDJM & Trial Courts — memory-only, draft/unverified educational training.',
      scenarioPickerHeading: 'Choose a Fictional Courtroom Scenario',
      stepProgress: 'Procedural Step',
      choicesHeading: 'Select Your Advocate Response',
      feedbackHeading: 'Immediate Educational Feedback',
      principleLabel: 'Procedural Principle',
      statutoryLinkHeading: 'Linked Phase 41 Statutory Cross-Reference',
      openComparisonLabel: 'Open in Statutory Comparison Engine',
      nextStepLabel: 'Next Procedural Step',
      viewDebriefLabel: 'View Final Debrief Scorecard',
      resetLabel: 'Reset & Replay Scenario',
      debriefHeading: 'Simulation Debrief Scorecard',
      scoreLabel: 'Procedural Score',
      fictionalBadge: 'Fictional Training Simulation · Draft / Unverified',
      privacyBadge: 'Memory-Only Session · Zero Unencrypted Client Notes',
      notLegalAdviceBadge: 'Not Legal Advice · Not Filing-Ready',
      ratingStrong: 'Strong Procedural Response',
      ratingRisky: 'Risky Procedural Response',
      ratingImproper: 'Improper Procedural Response',
    },
    pa: {
      title: 'ਵਰਚੁਅਲ ਅਦਾਲਤੀ ਅਭਿਆਸ ਸਿਮੂਲੇਟਰ',
      subtitle:
        'ਸੰਗਰੂਰ ਸੈਸ਼ਨ, ਸੁਨਾਮ ਐਸ.ਡੀ.ਜੇ.ਐਮ. ਅਤੇ ਪੰਜਾਬ ਫੌਜਦਾਰੀ ਟ੍ਰਾਇਲ ਅਦਾਲਤਾਂ ਲਈ ਕਾਲਪਨਿਕ ਅਭਿਆਸ — ਸਿਰਫ਼ ਮੈਮੋਰੀ ਅਧਾਰਤ, ਡਰਾਫਟ/ਗੈਰ-ਤਸਦੀਕਸ਼ੁਦਾ ਸਿਖਲਾਈ।',
      scenarioPickerHeading: 'ਕਾਲਪਨਿਕ ਅਦਾਲਤੀ ਦ੍ਰਿਸ਼ ਚੁਣੋ',
      stepProgress: 'ਪ੍ਰਕਿਰਿਆਤਮਕ ਪੜਾਅ',
      choicesHeading: 'ਆਪਣਾ ਵਕਾਲਤੀ ਜਵਾਬ ਚੁਣੋ',
      feedbackHeading: 'ਤੁਰੰਤ ਸਿੱਖਿਆਦਾਇਕ ਫੀਡਬੈਕ',
      principleLabel: 'ਪ੍ਰਕਿਰਿਆਤਮਕ ਸਿਧਾਂਤ',
      statutoryLinkHeading: 'ਜੁੜਿਆ ਹੋਇਆ ਫੇਜ਼ 41 ਕਾਨੂੰਨੀ ਤੁਲਨਾ ਹਵਾਲਾ',
      openComparisonLabel: 'ਕਾਨੂੰਨੀ ਤੁਲਨਾ ਇੰਜਣ ਵਿੱਚ ਖੋਲ੍ਹੋ',
      nextStepLabel: 'ਅਗਲਾ ਪ੍ਰਕਿਰਿਆਤਮਕ ਪੜਾਅ',
      viewDebriefLabel: 'ਅੰਤਿਮ ਸਕੋਰਕਾਰਡ ਦੇਖੋ',
      resetLabel: 'ਦੁਬਾਰਾ ਅਭਿਆਸ ਸ਼ੁਰੂ ਕਰੋ',
      debriefHeading: 'ਸਿਮੂਲੇਸ਼ਨ ਸਮਾਪਤੀ ਸਕੋਰਕਾਰਡ',
      scoreLabel: 'ਪ੍ਰਕਿਰਿਆਤਮਕ ਸਕੋਰ',
      fictionalBadge: 'ਕਾਲਪਨਿਕ ਸਿਖਲਾਈ ਸਿਮੂਲੇਸ਼ਨ · ਡਰਾਫਟ / ਗੈਰ-ਤਸਦੀਕਸ਼ੁਦਾ',
      privacyBadge: 'ਸਿਰਫ਼ ਮੈਮੋਰੀ ਸੈਸ਼ਨ · ਕੋਈ ਗੈਰ-ਇਨਕ੍ਰਿਪਟਡ ਮੁਵੱਕਿਲ ਨੋਟ ਨਹੀਂ',
      notLegalAdviceBadge: 'ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ · ਦਾਇਰ ਕਰਨ ਲਈ ਤਿਆਰ ਨਹੀਂ',
      ratingStrong: 'ਮਜ਼ਬੂਤ ਪ੍ਰਕਿਰਿਆਤਮਕ ਜਵਾਬ',
      ratingRisky: 'ਜੋਖਮ ਭਰਿਆ ਜਵਾਬ',
      ratingImproper: 'ਗਲਤ ਪ੍ਰਕਿਰਿਆਤਮਕ ਜਵਾਬ',
    },
    hi: {
      title: 'वर्चुअल न्यायालय अभ्यास सिमुलेटर',
      subtitle:
        'संगरूर सत्र, सुनाम एस.डी.जे.एम. एवं पंजाब आपराधिक विचारण न्यायालयों हेतु काल्पनिक अभ्यास — केवल मेमोरी-आधारित, ड्राफ्ट/असत्यापित प्रशिक्षण।',
      scenarioPickerHeading: 'काल्पनिक न्यायालय परिदृश्य चुनें',
      stepProgress: 'प्रक्रियात्मक चरण',
      choicesHeading: 'अपना अधिवक्ता उत्तर चुनें',
      feedbackHeading: 'त्वरित शैक्षणिक फीडबैक',
      principleLabel: 'प्रक्रियात्मक सिद्धांत',
      statutoryLinkHeading: 'संबद्ध फेज 41 वैधानिक तुलना संदर्भ',
      openComparisonLabel: 'वैधानिक तुलना इंजन में खोलें',
      nextStepLabel: 'अगला प्रक्रियात्मक चरण',
      viewDebriefLabel: 'अंतिम स्कोरकार्ड देखें',
      resetLabel: 'परिदृश्य पुनः प्रारंभ करें',
      debriefHeading: 'सिमुलेशन समापन स्कोरकार्ड',
      scoreLabel: 'प्रक्रियात्मक स्कोर',
      fictionalBadge: 'काल्पनिक प्रशिक्षण सिमुलेशन · ड्राफ्ट / असत्यापित',
      privacyBadge: 'केवल मेमोरी सत्र · कोई अनएन्क्रिप्टेड मुवक्किल नोट नहीं',
      notLegalAdviceBadge: 'विधिक सलाह नहीं · दायर करने हेतु तैयार नहीं',
      ratingStrong: 'सशक्त प्रक्रियात्मक उत्तर',
      ratingRisky: 'जोखिमपूर्ण उत्तर',
      ratingImproper: 'अनुचित प्रक्रियात्मक उत्तर',
    },
  };

  if (language === 'pa') return dict.pa;
  if (language === 'hi') return dict.hi;
  if (language === 'bilingual') {
    return {
      title: `${dict.en.title} · ${dict.pa.title}`,
      subtitle: `${dict.en.subtitle} | ${dict.pa.subtitle}`,
      scenarioPickerHeading: `${dict.en.scenarioPickerHeading} / ${dict.pa.scenarioPickerHeading}`,
      stepProgress: `${dict.en.stepProgress} / ${dict.pa.stepProgress}`,
      choicesHeading: `${dict.en.choicesHeading} / ${dict.pa.choicesHeading}`,
      feedbackHeading: `${dict.en.feedbackHeading} / ${dict.pa.feedbackHeading}`,
      principleLabel: `${dict.en.principleLabel} / ${dict.pa.principleLabel}`,
      statutoryLinkHeading: `${dict.en.statutoryLinkHeading} / ${dict.pa.statutoryLinkHeading}`,
      openComparisonLabel: `${dict.en.openComparisonLabel} / ${dict.pa.openComparisonLabel}`,
      nextStepLabel: `${dict.en.nextStepLabel} / ${dict.pa.nextStepLabel}`,
      viewDebriefLabel: `${dict.en.viewDebriefLabel} / ${dict.pa.viewDebriefLabel}`,
      resetLabel: `${dict.en.resetLabel} / ${dict.pa.resetLabel}`,
      debriefHeading: `${dict.en.debriefHeading} / ${dict.pa.debriefHeading}`,
      scoreLabel: `${dict.en.scoreLabel} / ${dict.pa.scoreLabel}`,
      fictionalBadge: `${dict.en.fictionalBadge} · ${dict.pa.fictionalBadge}`,
      privacyBadge: `${dict.en.privacyBadge}`,
      notLegalAdviceBadge: `${dict.en.notLegalAdviceBadge}`,
      ratingStrong: `${dict.en.ratingStrong} / ${dict.pa.ratingStrong}`,
      ratingRisky: `${dict.en.ratingRisky} / ${dict.pa.ratingRisky}`,
      ratingImproper: `${dict.en.ratingImproper} / ${dict.pa.ratingImproper}`,
    };
  }
  return dict.en;
}
