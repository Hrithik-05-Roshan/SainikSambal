// Curated healthcare, ECHS, and family mental-wellbeing resources.

import type { WelfareResource, WelfareScheme } from '../types.js';

/** Healthcare welfare schemes included in eligibility & scheme discovery. */
export const HEALTHCARE_SCHEMES: readonly WelfareScheme[] = [
  {
    id: 'echs-comprehensive-healthcare',
    title: 'Ex-Servicemen Contributory Health Scheme (ECHS)',
    category: 'healthcare',
    beneficiaries: ['veteran_family', 'veer_nari', 'dependent_child'],
    authority: 'Central Organisation ECHS (Ministry of Defence)',
    summary:
      'Cashless medical care for Ex-Servicemen pensioners, Veer Naris, and eligible dependents through ECHS Polyclinics and empanelled private/service hospitals.',
    eligibilityRules: {
      beneficiaries: ['veteran_family', 'veer_nari', 'dependent_child'],
      requiresMedicalNeed: true,
      notes: [
        'Mandatory ECHS 64KB Smart Card required for primary polyclinic care and hospital referrals.',
        'Dependents must meet income/age dependency rules declared during Smart Card registration.',
      ],
    },
    requiredDocuments: [
      'Pension Payment Order (PPO)',
      'Discharge Book Copy',
      'Dependent Proof (Marriage / Birth Certificate & Dependency Declaration)',
      'Passport Photos & One-Time Contribution Receipt (if applicable)',
    ],
    applicationSteps: [
      'Register online at the official ECHS Smart Card portal and pay applicable contribution.',
      'Submit verified dependency documents at the parent Station Headquarters / ECHS cell.',
      'Collect activated 64KB ECHS Smart Cards and register at your nearest ECHS Polyclinic.',
    ],
    sourceTitle: 'Ex-Servicemen Contributory Health Scheme (ECHS)',
    sourceUrl: 'https://www.echs.gov.in/',
  },
  {
    id: 'family-wellbeing-counselling',
    title: 'Defence Family Mental Well-Being & Stress Counselling Support',
    category: 'wellbeing',
    beneficiaries: ['serving_family', 'veteran_family', 'veer_nari', 'dependent_child'],
    authority: 'Service Family Welfare Organisations & Tele-MANAS (MoHFW)',
    summary:
      'Confidential emotional well-being, relocation adjustment, bereavement support, and 24/7 toll-free mental health tele-counselling for military families.',
    eligibilityRules: {
      beneficiaries: ['serving_family', 'veteran_family', 'veer_nari', 'dependent_child'],
      notes: [
        'Open to all serving, veteran, and bereaved family members without income restrictions.',
        'Combines Army/Navy/Air Force station family welfare cells with national 24x7 Tele-MANAS (14416).',
      ],
    },
    requiredDocuments: [
      'No mandatory documents for initial confidential helpline consultation',
      'Dependent ID / ECHS Card (only if requesting in-person Military Hospital or ECHS psychiatric referral)',
    ],
    applicationSteps: [
      'Call national 24/7 toll-free Tele-MANAS helpline 14416 (or 1800-891-4416) for immediate multilingual support.',
      'For station-level family support, contact the local Station Family Welfare Centre or Zila Sainik Board.',
      'Request an ECHS or Military Hospital specialist referral if ongoing clinical care is needed.',
    ],
    sourceTitle: 'Tele-MANAS — National Mental Health Helpline (MoHFW)',
    sourceUrl: 'https://telemanas.mohfw.gov.in/',
  },
];

/** Healthcare & wellbeing resource cards displayed in the /resources hub. */
export const HEALTHCARE_RESOURCES: readonly WelfareResource[] = [
  {
    id: 'res-echs-polyclinic-referral',
    title: 'ECHS Polyclinic Registration & Empanelled Hospital Referral',
    category: 'healthcare',
    summary:
      'Step-by-step guidance to visit your parent ECHS Polyclinic, obtain online referrals to empanelled hospitals, and submit emergency hospitalization intimation within 48 hours.',
    accessSteps: [
      'Carry your 64KB ECHS Smart Card to the nearest ECHS Polyclinic.',
      'For specialist care unavailable at the polyclinic, collect a digitally generated Referral Form.',
      'In life-threatening emergencies, visit any nearby empanelled or non-empanelled hospital and inform the nearest ECHS Polyclinic within 48 hours.',
    ],
    requiredDocuments: [
      '64KB ECHS Smart Card',
      'Polyclinic Referral Form (for planned specialist visits)',
      'Emergency Admission Summary (within 48 hours for emergencies)',
    ],
    helplineOrPortal: 'ECHS Helpline: 1800-114-115 | https://www.echs.gov.in/',
    sourceTitle: 'ECHS Official Portal',
    sourceUrl: 'https://www.echs.gov.in/',
  },
  {
    id: 'res-telemanas-wellbeing',
    title: '24/7 Multilingual Family Mental Well-Being & Counselling (Tele-MANAS)',
    category: 'wellbeing',
    summary:
      'Free, confidential psychological counselling for spouses, parents, and children navigating separation stress, grief, anxiety, or post-retirement transition.',
    accessSteps: [
      'Dial 14416 or 1800-891-4416 from any phone across India (20+ regional languages).',
      'Choose your preferred language and speak with a trained mental health counsellor.',
      'Follow up with local Family Welfare Cells or ECHS medical clinics when specialist support is advised.',
    ],
    requiredDocuments: ['No documents required for tele-counselling calls'],
    helplineOrPortal: '24/7 Toll-Free: 14416 / 1800-891-4416',
    sourceTitle: 'Tele-MANAS — Ministry of Health & Family Welfare',
    sourceUrl: 'https://telemanas.mohfw.gov.in/',
  },
  {
    id: 'res-echs-divyangjan-support',
    title: 'Specialized Disability & Rehabilitation Aid for Dependents',
    category: 'wellbeing',
    summary:
      'Information on mobility aids, speech or occupational therapy, and specialized school allowances for differently-abled dependents through KSB and ECHS.',
    accessSteps: [
      'Obtain a Unique Disability ID (UDID) / Medical Board disability percentage assessment.',
      'Register dependent disability status in service records and ECHS Smart Card.',
      'Apply for KSB Disabled Child Education/Maintenance Grants through Zila Sainik Board.',
    ],
    requiredDocuments: [
      'UDID / Medical Disability Certificate',
      'ESM / Serving Parent ID & Dependent Certificate',
      'Bank Account & Treating Specialist Report',
    ],
    helplineOrPortal: 'KSB Welfare Portal | https://ksb.gov.in/',
    sourceTitle: 'Kendriya Sainik Board — Welfare Schemes',
    sourceUrl: 'https://ksb.gov.in/welfare-schemes.htm',
  },
];
