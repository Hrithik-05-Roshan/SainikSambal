// Locale options, beneficiary labels, and localized one-tap quick-action prompts.

import type { BeneficiaryGroup, SupportedLanguage } from '../../lib/api-types.ts';

/** Language dropdown options rendered in global and assistant selectors. */
export const LANGUAGE_OPTIONS: readonly { code: SupportedLanguage; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
];

/** Non-identifying civilian beneficiary selector options. */
export const BENEFICIARY_OPTIONS: readonly { value: BeneficiaryGroup | 'all'; label: string }[] = [
  { value: 'all', label: 'All Military Families' },
  { value: 'serving_family', label: 'Serving Personnel Family' },
  { value: 'veteran_family', label: 'Veteran / ESM Family' },
  { value: 'veer_nari', label: 'Veer Nari / Bereaved Family' },
  { value: 'dependent_child', label: 'Dependent Student / Child' },
];

/** Localized quick-action welfare prompts keyed by supported language. */
export const QUICK_PROMPTS: Record<SupportedLanguage, readonly string[]> = {
  en: [
    'How do I apply for Prime Minister Scholarship Scheme (PMSS)?',
    'What documents are required for an ECHS 64KB Smart Card?',
    'What financial and pension support is available for Veer Naris?',
    'How do I get a Zila Sainik Board ESM or Widow Identity Card?',
  ],
  hi: [
    'प्रधानमंत्री छात्रवृत्ति योजना (PMSS) के लिए आवेदन कैसे करें?',
    'ECHS 64KB स्मार्ट कार्ड के लिए कौन-से दस्तावेज़ चाहिए?',
    'वीर नारियों के लिए कौन-सी वित्तीय और पेंशन सहायता उपलब्ध है?',
    'जिला सैनिक बोर्ड से ESM या विधवा पहचान पत्र कैसे बनवाएं?',
  ],
  ta: [
    'பிரதமர் உதவித்தொகை திட்டத்திற்கு (PMSS) எவ்வாறு விண்ணப்பிப்பது?',
    'ECHS ஸ்மார்ட் கார்டுக்கு என்ன ஆவணங்கள் தேவை?',
    'வீர நாரிகளுக்கு என்ன நிதி மற்றும் ஓய்வூதிய உதவிகள் உள்ளன?',
    'ஜில்லா சைனிக் வாரிய அடையாள அட்டை எவ்வாறு பெறுவது?',
  ],
  te: [
    'ప్రధానమంత్రి స్కాలర్‌షిప్ పథకం (PMSS) కోసం ఎలా దరఖాస్తు చేయాలి?',
    'ECHS స్మార్ట్ కార్డ్ కోసం ఏ పత్రాలు అవసరం?',
    'వీర నారీలకు ఏ ఆర్థిక మరియు పెన్షన్ సహాయం అందుబాటులో ఉంది?',
    'జిల్లా సైనిక్ బోర్డు గుర్తింపు కార్డు ఎలా పొందాలి?',
  ],
  mr: [
    'पंतप्रधान शिष्यवृत्ती योजनेसाठी (PMSS) अर्ज कसा करावा?',
    'ECHS स्मार्ट कार्डसाठी कोणती कागदपत्रे लागतात?',
    'वीर नारींसाठी कोणती आर्थिक व पेन्शन मदत उपलब्ध आहे?',
    'जिल्हा सैनिक बोर्ड ओळखपत्र कसे काढावे?',
  ],
};
