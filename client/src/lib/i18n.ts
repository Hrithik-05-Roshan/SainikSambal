// Lightweight typed UI localization dictionary across all 5 supported languages.

import type { SupportedLanguage } from './api-types.ts';

/** Translated UI copy keys used across shared shell and feature pages. */
export interface UiCopy {
  brandName: string;
  skipToMain: string;
  navHome: string;
  navAssistant: string;
  navSchemes: string;
  navResources: string;
  navAriaLabel: string;
  externalLinkHint: string;
  languageLabel: string;
  footerDisclaimer: string;
  homeTitle: string;
  homeIntro: string;
  safetyHeading: string;
  safetyBody: string;
  askGuideCta: string;
  exploreSchemesCta: string;
  browseResourcesCta: string;
  assistantTitle: string;
  assistantIntro: string;
  schemesTitle: string;
  schemesIntro: string;
  resourcesTitle: string;
  resourcesIntro: string;
}

/** Complete localization dictionary for English, Hindi, Tamil, Telugu, and Marathi. */
export const UI_COPY: Record<SupportedLanguage, UiCopy> = {
  en: {
    brandName: 'Sainik Sambal',
    skipToMain: 'Skip to main content',
    navHome: 'Home',
    navAssistant: 'Welfare Guide',
    navSchemes: 'Scheme Explorer',
    navResources: 'Resources',
    navAriaLabel: 'Main Navigation',
    externalLinkHint: 'Opens in a new tab',
    languageLabel: 'Language',
    footerDisclaimer:
      'Sainik Sambal provides informational civilian welfare guidance only. It does not replace Kendriya Sainik Board, Zila Sainik Boards, or official authorities, and does not provide legal, medical, or financial advice.',
    homeTitle: 'Civilian Welfare Support for Military Families',
    homeIntro:
      'Discover verified government welfare schemes, check basic eligibility, organize required documents, and access healthcare and educational guidance in one calm portal.',
    safetyHeading: 'Civilian Welfare Scope & Privacy Notice',
    safetyBody:
      'This portal covers civilian family welfare only. Never enter deployment schedules, unit locations, operational details, or personal service/Aadhaar numbers.',
    askGuideCta: 'Ask AI Welfare Guide',
    exploreSchemesCta: 'Discover Schemes & Eligibility',
    browseResourcesCta: 'Healthcare, Education & Docs',
    assistantTitle: 'AI Welfare Guide',
    assistantIntro:
      'Ask questions in simple language and receive answers grounded strictly in verified government welfare records with official source links.',
    schemesTitle: 'Welfare Scheme Explorer & Eligibility',
    schemesIntro:
      'Search curated schemes, evaluate basic civilian eligibility rules, and prepare your document checklist locally in your browser.',
    resourcesTitle: 'Healthcare, Education & Document Hub',
    resourcesIntro:
      'Quick-access guides for ECHS medical care, national family mental well-being helplines, scholarships, and pension/ID procedures.',
  },
  hi: {
    brandName: 'सैनिक संबल',
    skipToMain: 'मुख्य सामग्री पर जाएं',
    navHome: 'होम',
    navAssistant: 'कल्याण गाइड',
    navSchemes: 'योजना खोजें',
    navResources: 'संसाधन केंद्र',
    navAriaLabel: 'मुख्य नेविगेशन',
    externalLinkHint: 'नए टैब में खुलता है',
    languageLabel: 'भाषा',
    footerDisclaimer:
      'सैनिक संबल केवल नागरिक परिवार कल्याण की सामान्य जानकारी देता है। यह केंद्रीय सैनिक बोर्ड, जिला सैनिक बोर्ड या आधिकारिक प्राधिकरण का स्थान नहीं लेता, और न ही कानूनी, चिकित्सीय या वित्तीय सलाह देता है।',
    homeTitle: 'सैन्य परिवारों के लिए नागरिक कल्याण सहायता',
    homeIntro:
      'एक ही सरल पोर्टल पर सत्यापित सरकारी कल्याण योजनाएं खोजें, पात्रता जांचें, आवश्यक दस्तावेज़ तैयार करें और स्वास्थ्य व शिक्षा मार्गदर्शन प्राप्त करें।',
    safetyHeading: 'सुरक्षा एवं गोपनीयता सूचना',
    safetyBody:
      'यह पोर्टल केवल नागरिक परिवार कल्याण के लिए है। कृपया तैनाती विवरण, यूनिट स्थान, गोपनीय जानकारी या व्यक्तिगत सर्विस/आधार नंबर दर्ज न करें।',
    askGuideCta: 'AI कल्याण गाइड से पूछें',
    exploreSchemesCta: 'योजनाएं और पात्रता जांचें',
    browseResourcesCta: 'स्वास्थ्य, शिक्षा और दस्तावेज़',
    assistantTitle: 'AI कल्याण गाइड',
    assistantIntro: 'सरल भाषा में प्रश्न पूछें और सत्यापित सरकारी कल्याण जानकारी व आधिकारिक लिंक प्राप्त करें।',
    schemesTitle: 'कल्याण योजना खोज एवं पात्रता',
    schemesIntro: 'सरकारी योजनाएं खोजें, पात्रता नियमों की जांच करें और दस्तावेज़ चेकलिस्ट तैयार करें।',
    resourcesTitle: 'स्वास्थ्य, शिक्षा और दस्तावेज़ केंद्र',
    resourcesIntro:
      'ECHS चिकित्सा सहायता, मानसिक स्वास्थ्य हेल्पलाइन, छात्रवृत्ति और दस्तावेज़ प्रक्रियाओं की त्वरित मार्गदर्शिका।',
  },
  ta: {
    brandName: 'சைனிக் சம்பல்',
    skipToMain: 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்',
    navHome: 'முகப்பு',
    navAssistant: 'நலன் வழிகாட்டி',
    navSchemes: 'திட்டங்கள்',
    navResources: 'வள மையம்',
    navAriaLabel: 'முதன்மை வழிசெலுத்தல்',
    externalLinkHint: 'புதிய தாவலில் திறக்கும்',
    languageLabel: 'மொழி',
    footerDisclaimer:
      'சைனிக் சம்பல் பொதுவான குடும்ப நலத் தகவல்களை மட்டுமே வழங்குகிறது. இது அதிகாரப்பூர்வ சைனிக் வாரியங்களுக்கு மாற்றல்ல; சட்ட, மருத்துவ அல்லது நிதி ஆலோசனையல்ல.',
    homeTitle: 'ராணுவ குடும்பங்களுக்கான நலன் உதவி',
    homeIntro:
      'சரிபார்க்கப்பட்ட அரசு நலத் திட்டங்கள், தகுதி வழிகாட்டுதல், ஆவணப் பட்டியல் மற்றும் மருத்துவ கல்வி ஆதரவை ஒரே இடத்தில் பெறுங்கள்.',
    safetyHeading: 'பாதுகாப்பு மற்றும் தனியுரிமை அறிவிப்பு',
    safetyBody:
      'இது பொதுக் குடும்ப நலத் தகவல்களுக்கு மட்டுமே. படைப்பிரிவு இடங்கள், பணி விவரங்கள் அல்லது தனிப்பட்ட எண்களை உள்ளிட வேண்டாம்.',
    askGuideCta: 'AI நலன் வழிகாட்டியிடம் கேளுங்கள்',
    exploreSchemesCta: 'திட்டங்கள் & தகுதி சரிபார்க்கவும்',
    browseResourcesCta: 'மருத்துவம், கல்வி & ஆவணங்கள்',
    assistantTitle: 'AI நலன் வழிகாட்டி',
    assistantIntro: 'எளிய மொழியில் கேள்விகளைக் கேட்டு சரிபார்க்கப்பட்ட அரசு இணைப்புகளுடன் பதிலைப் பெறுங்கள்.',
    schemesTitle: 'நலத் திட்டங்கள் & தகுதி ஆய்வு',
    schemesIntro: 'திட்டங்களைத் தேடி, அடிப்படை தகுதி மற்றும் தேவையான ஆவணங்களைச் சரிபார்க்கவும்.',
    resourcesTitle: 'மருத்துவம், கல்வி & ஆவண மையம்',
    resourcesIntro: 'ECHS மருத்துவம், மனநல உதவி எண், கல்வி உதவித்தொகை மற்றும் ஆவண வழிகாட்டிகள்.',
  },
  te: {
    brandName: 'సైనిక్ సంబల్',
    skipToMain: 'ప్రధాన విషయానికి వెళ్లండి',
    navHome: 'హోమ్',
    navAssistant: 'సంక్షేమ గైడ్',
    navSchemes: 'పథకాలు',
    navResources: 'వనరుల కేంద్రం',
    navAriaLabel: 'ప్రధాన నావిగేషన్',
    externalLinkHint: 'కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది',
    languageLabel: 'భాష',
    footerDisclaimer:
      'సైనిక్ సంబల్ కేవలం సాధారణ కుటుంబ సంక్షేమ సమాచారాన్ని మాత్రమే అందిస్తుంది. ఇది అధికారిక సైనిక్ బోర్డులకు ప్రత్యామ్నాయం కాదు; న్యాయ, వైద్య లేదా ఆర్థిక సలహా కాదు.',
    homeTitle: 'సైనిక కుటుంబాల కోసం పౌర సంక్షేమ సహాయం',
    homeIntro:
      'ధృవీకరించబడిన ప్రభుత్వ సంక్షేమ పథకాలు, అర్హత మార్గదర్శనం, పత్రాల జాబితా మరియు ఆరోగ్య, విద్యా సహాయాన్ని ఒకే చోట పొందండి.',
    safetyHeading: 'భద్రత మరియు గోప్యతా గమనిక',
    safetyBody:
      'ఇది కుటుంబ సంక్షేమ సమాచారానికి మాత్రమే. దయచేసి యూనిట్ స్థానాలు, డిప్లాయ్‌మెంట్ వివరాలు లేదా వ్యక్తిగత నంబర్లు నమోదు చేయవద్దు.',
    askGuideCta: 'AI సంక్షేమ గైడ్‌ను అడగండి',
    exploreSchemesCta: 'పథకాలు & అర్హత తనిఖీ',
    browseResourcesCta: 'ఆరోగ్యం, విద్య & పత్రాలు',
    assistantTitle: 'AI సంక్షేమ గైడ్',
    assistantIntro: 'సరళమైన భాషలో ప్రశ్నలు అడిగి అధికారిక లింక్‌లతో ధృవీకరించబడిన సమాధానాలు పొందండి.',
    schemesTitle: 'సంక్షేమ పథకాల అన్వేషణ & అర్హత',
    schemesIntro: 'పథకాలను శోధించండి, ప్రాథమిక అర్హతను తనిఖీ చేయండి మరియు పత్రాల చెక్‌లిస్ట్ సిద్ధం చేయండి.',
    resourcesTitle: 'ఆరోగ్యం, విద్య & పత్రాల కేంద్రం',
    resourcesIntro: 'ECHS వైద్య సహాయం, మానసిక ఆరోగ్య హెల్ప్‌లైన్, స్కాలర్‌షిప్‌లు మరియు డాక్యుమెంట్ గైడ్‌లు.',
  },
  mr: {
    brandName: 'सैनिक संबळ',
    skipToMain: 'मुख्य मजकुराकडे जा',
    navHome: 'मुख्यपृष्ठ',
    navAssistant: 'कल्याण मार्गदर्शक',
    navSchemes: 'योजना शोधा',
    navResources: 'संसाधन केंद्र',
    navAriaLabel: 'मुख्य नेव्हिगेशन',
    externalLinkHint: 'नवीन टॅबमध्ये उघडते',
    languageLabel: 'भाषा',
    footerDisclaimer:
      'सैनिक संबळ केवळ नागरी कुटुंब कल्याण विषयक माहिती देते. हे केंद्रीय सैनिक बोर्ड, जिल्हा सैनिक बोर्ड किंवा अधिकृत प्राधिकरणाची जागा घेत नाही आणि कायदेशीर, वैद्यकीय किंवा आर्थिक सल्ला देत नाही.',
    homeTitle: 'सैनिक कुटुंबांसाठी नागरी कल्याण सहाय्य',
    homeIntro:
      'एकाच शांत पोर्टलवर सत्यापित सरकारी कल्याण योजना शोधा, पात्रता तपासा, आवश्यक कागदपत्रे तयार करा आणि आरोग्य व शिक्षण मार्गदर्शन मिळवा.',
    safetyHeading: 'सुरक्षा आणि गोपनीयता सूचना',
    safetyBody:
      'हे पोर्टल केवळ नागरी कुटुंब कल्याणासाठी आहे. कृपया तैनातीचे वेळापत्रक, युनिटचे ठिकाण किंवा वैयक्तिक सर्व्हिस/आधार क्रमांक प्रविष्ट करू नका.',
    askGuideCta: 'AI कल्याण मार्गदर्शकाला विचारा',
    exploreSchemesCta: 'योजना आणि पात्रता तपासा',
    browseResourcesCta: 'आरोग्य, शिक्षण व कागदपत्रे',
    assistantTitle: 'AI कल्याण मार्गदर्शक',
    assistantIntro: 'सोप्या भाषेत प्रश्न विचारा आणि अधिकृत दुव्यांसह सत्यापित सरकारी कल्याण माहिती मिळवा.',
    schemesTitle: 'कल्याण योजना आणि पात्रता तपासणी',
    schemesIntro: 'योजना शोधा, प्राथमिक पात्रता तपासा आणि कागदपत्रांची यादी तयार करा.',
    resourcesTitle: 'आरोग्य, शिक्षण आणि कागदपत्र केंद्र',
    resourcesIntro:
      'ECHS वैद्यकीय सेवा, मानसिक आरोग्य हेल्पलाइन, शिष्यवृत्ती आणि कागदपत्र प्रक्रियेची मार्गदर्शिका.',
  },
};
