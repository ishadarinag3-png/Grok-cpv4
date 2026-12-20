/**
 * Criminal Law Practice Academy (CLPA) — UI Localisation Resources (E02.04)
 * Interface labels prepared cleanly for English (en), Punjabi Gurmukhi (pa),
 * and Hindi Devanagari (hi). Substantive legal commentary remains verified separately.
 */

import type { LanguageMode } from '@/lib/legal-data';

export interface UiStrings {
  brandTitle: string;
  tagline: string;
  credit: string;
  nav: {
    home: string;
    explore: string;
    criminalPractice: string;
    criminalStatutes: string;
    evidenceAcademy: string;
    judgments: string;
    practicalTraining: string;
    terminology: string;
    savedMaterials: string;
    myLearning: string;
    settings: string;
    search: string;
    designSystem: string;
  };
  themes: {
    classical: string;
    imperial: string;
    reading: string;
  };
  actions: {
    startLearning: string;
    explorePractice: string;
    searchPlaceholder: string;
    signIn: string;
    signOut: string;
    pauseMotion: string;
    resumeMotion: string;
    back: string;
    upToParent: string;
  };
  notices: {
    educationalHeading: string;
    educationalBody: string;
  };
}

const EN_STRINGS: UiStrings = {
  brandTitle: 'Criminal Law Practice Academy',
  tagline: 'Learn the Law. Understand the Courts. Practise Independently.',
  credit: 'Developed by Shergill',
  nav: {
    home: 'Home',
    explore: 'Explore',
    criminalPractice: 'Criminal Practice',
    criminalStatutes: 'Criminal Statutes',
    evidenceAcademy: 'Evidence Academy',
    judgments: 'Judgments',
    practicalTraining: 'Practical Training',
    terminology: 'Legal Terminology',
    savedMaterials: 'Saved Materials',
    myLearning: 'My Learning',
    settings: 'Settings',
    search: 'Search',
    designSystem: 'Design System',
  },
  themes: {
    classical: 'Classical Light',
    imperial: 'Imperial Dark',
    reading: 'Focused Reading',
  },
  actions: {
    startLearning: 'Start Learning',
    explorePractice: 'Explore Criminal Practice',
    searchPlaceholder: 'Search terms, ਗੁਰਮੁਖੀ, हिन्दी, sections, or questions...',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    pauseMotion: 'Pause scales motion',
    resumeMotion: 'Resume scales motion',
    back: 'Back',
    upToParent: 'Up to parent directory',
  },
  notices: {
    educationalHeading: 'Educational Purpose & Institutional Independence Notice',
    educationalBody:
      'Criminal Law Practice Academy provides practical legal education. Local court procedures in Punjab and across India may vary and require independent verification against official bare acts and court orders. Using this platform does not establish an advocate–client relationship. The academy is an independent educational initiative by Shergill and is not officially affiliated with any court, Bar Council, or government authority.',
  },
};

const PA_STRINGS: UiStrings = {
  brandTitle: 'Criminal Law Practice Academy',
  tagline: 'ਕਾਨੂੰਨ ਸਿੱਖੋ। ਅਦਾਲਤਾਂ ਨੂੰ ਸਮਝੋ। ਸੁਤੰਤਰ ਵਕਾਲਤ ਕਰੋ।',
  credit: 'Developed by Shergill',
  nav: {
    home: 'ਮੁੱਖ ਪੰਨਾ',
    explore: 'ਖੋਜੋ',
    criminalPractice: 'ਫੌਜਦਾਰੀ ਅਭਿਆਸ',
    criminalStatutes: 'ਫੌਜਦਾਰੀ ਕਾਨੂੰਨ',
    evidenceAcademy: 'ਸਬੂਤ ਅਕੈਡਮੀ',
    judgments: 'ਫ਼ੈਸਲੇ',
    practicalTraining: 'ਅਮਲੀ ਸਿਖਲਾਈ',
    terminology: 'ਕਾਨੂੰਨੀ ਸ਼ਬਦਾਵਲੀ',
    savedMaterials: 'ਸੰਭਾਲੀ ਸਮੱਗਰੀ',
    myLearning: 'ਮੇਰੀ ਪੜ੍ਹਾਈ',
    settings: 'ਸੈਟਿੰਗਾਂ',
    search: 'ਖੋਜ',
    designSystem: 'ਡਿਜ਼ਾਈਨ ਸਿਸਟਮ',
  },
  themes: {
    classical: 'ਕਲਾਸੀਕਲ ਲਾਈਟ',
    imperial: 'ਇੰਪੀਰੀਅਲ ਡਾਰਕ',
    reading: 'ਕੇਂਦਰਿਤ ਪੜ੍ਹਨ ਮੋਡ',
  },
  actions: {
    startLearning: 'ਸਿੱਖਣਾ ਸ਼ੁਰੂ ਕਰੋ',
    explorePractice: 'ਫੌਜਦਾਰੀ ਅਭਿਆਸ ਵੇਖੋ',
    searchPlaceholder: 'ਸ਼ਬਦ, ਗੁਰਮੁਖੀ, ਧਾਰਾ ਜਾਂ ਸਵਾਲ ਖੋਜੋ...',
    signIn: 'ਸਾਈਨ ਇਨ',
    signOut: 'ਸਾਈਨ ਆਊਟ',
    pauseMotion: 'ਤੱਕੜੀ ਦੀ ਗਤੀ ਰੋਕੋ',
    resumeMotion: 'ਤੱਕੜੀ ਦੀ ਗਤੀ ਚਲਾਓ',
    back: 'ਪਿੱਛੇ',
    upToParent: 'ਮੁੱਖ ਡਾਇਰੈਕਟਰੀ ਵੱਲ',
  },
  notices: {
    educationalHeading: 'ਵਿਦਿਅਕ ਉਦੇਸ਼ ਅਤੇ ਸੁਤੰਤਰਤਾ ਸੂਚਨਾ',
    educationalBody:
      'ਇਹ ਪਲੇਟਫਾਰਮ ਕਾਨੂੰਨੀ ਸਿੱਖਿਆ ਲਈ ਹੈ। ਸਥਾਨਕ ਅਦਾਲਤੀ ਪ੍ਰਕਿਰਿਆਵਾਂ ਵੱਖ-ਵੱਖ ਹੋ ਸਕਦੀਆਂ ਹਨ ਅਤੇ ਅਧਿਕਾਰਤ ਸਰੋਤਾਂ ਤੋਂ ਸੁਤੰਤਰ ਪੁਸ਼ਟੀ ਲਾਜ਼ਮੀ ਹੈ। ਇਸ ਦੀ ਵਰਤੋਂ ਨਾਲ ਵਕੀਲ-ਮੁਵੱਕਿਲ ਸਬੰਧ ਨਹੀਂ ਬਣਦਾ ਅਤੇ ਇਹ ਅਕੈਡਮੀ ਕਿਸੇ ਅਦਾਲਤ ਜਾਂ ਸਰਕਾਰੀ ਸੰਸਥਾ ਨਾਲ ਅਧਿਕਾਰਤ ਤੌਰ ’ਤੇ ਜੁੜੀ ਨਹੀਂ ਹੈ।',
  },
};

const HI_STRINGS: UiStrings = {
  brandTitle: 'Criminal Law Practice Academy',
  tagline: 'कानून सीखें। न्यायालयों को समझें। स्वतंत्र वकालत करें।',
  credit: 'Developed by Shergill',
  nav: {
    home: 'मुख्य पृष्ठ',
    explore: 'अन्वेषण',
    criminalPractice: 'आपराधिक अभ्यास',
    criminalStatutes: 'आपराधिक संहिताएँ',
    evidenceAcademy: 'साक्ष्य अकादमी',
    judgments: 'निर्णय',
    practicalTraining: 'व्यावहारिक प्रशिक्षण',
    terminology: 'विधिक शब्दावली',
    savedMaterials: 'सहेजी सामग्री',
    myLearning: 'मेरा अध्ययन',
    settings: 'सेटिंग्स',
    search: 'खोजें',
    designSystem: 'डिज़ाइन सिस्टम',
  },
  themes: {
    classical: 'क्लासिकल लाइट',
    imperial: 'इंपीरियल डार्क',
    reading: 'एकाग्र पठन मोड',
  },
  actions: {
    startLearning: 'अध्ययन शुरू करें',
    explorePractice: 'आपराधिक अभ्यास देखें',
    searchPlaceholder: 'शब्दावली, हिन्दी, धारा या प्रश्न खोजें...',
    signIn: 'साइन इन',
    signOut: 'साइन आउट',
    pauseMotion: 'तराज़ू की गति रोकें',
    resumeMotion: 'तराज़ू की गति चलाएँ',
    back: 'वापस',
    upToParent: 'मूल निर्देशिका पर जाएँ',
  },
  notices: {
    educationalHeading: 'शैक्षणिक उद्देश्य एवं संस्थागत स्वतंत्रता सूचना',
    educationalBody:
      'यह मंच व्यावहारिक विधिक शिक्षा प्रदान करता है। स्थानीय न्यायालय प्रक्रियाएँ भिन्न हो सकती हैं और आधिकारिक स्रोतों से स्वतंत्र सत्यापन आवश्यक है। इस मंच के उपयोग से अधिवक्ता–मुवक्किल संबंध स्थापित नहीं होता तथा यह अकादमी किसी न्यायालय या सरकारी प्राधिकरण से संबद्ध नहीं है।',
  },
};

export function getUiStrings(mode: LanguageMode): UiStrings {
  if (mode === 'pa') return PA_STRINGS;
  if (mode === 'hi') return HI_STRINGS;
  return EN_STRINGS;
}
