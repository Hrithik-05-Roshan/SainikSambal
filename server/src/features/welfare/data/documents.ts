// Curated documentation procedures and step-by-step civic process guides.

import type { WelfareResource, WelfareScheme } from '../types.js';

/** Documentation schemes exposed in scheme discovery and eligibility workflows. */
export const DOCUMENTATION_SCHEMES: readonly WelfareScheme[] = [
  {
    id: 'zsb-esm-widow-id-card',
    title: 'Zila Sainik Board (ZSB) ESM & Widow Identity Card Registration',
    category: 'documentation',
    beneficiaries: ['veteran_family', 'veer_nari'],
    authority: 'Rajya & Zila Sainik Boards (RSB / ZSB)',
    summary:
      'Foundational civilian identity card required for accessing nearly all Kendriya Sainik Board (KSB) grants, state concessions, and dependent certificates.',
    eligibilityRules: {
      beneficiaries: ['veteran_family', 'veer_nari'],
      notes: [
        'Mandatory baseline identity document after retirement or bereavement.',
        'Issued by the district Zila Sainik Welfare Office (ZSWO) where the family resides.',
      ],
    },
    requiredDocuments: [
      'Original Discharge Book / Service Release Order',
      'Pension Payment Order (PPO) Copy',
      'Aadhaar Card & Residence Proof',
      'Joint/Widow Passport Photographs & Death Certificate (for Widow ID)',
    ],
    applicationSteps: [
      'Visit or book an appointment with your district Zila Sainik Welfare Office (ZSWO).',
      'Submit online registration on the Kendriya Sainik Board portal or state RSB portal.',
      'Present original Discharge Book and PPO for verification to receive the laminated/smart ESM or Widow ID.',
    ],
    sourceTitle: 'Kendriya Sainik Board — ESM Registration',
    sourceUrl: 'https://ksb.gov.in/',
  },
];

/** Educational and documentation process guides in the /resources hub. */
export const EDUCATION_AND_DOC_RESOURCES: readonly WelfareResource[] = [
  {
    id: 'res-pmss-application-guide',
    title: 'PMSS Scholarship & Verification Checklist (KSB Portal)',
    category: 'education',
    summary:
      'Complete documentation checklist and timeline for wards and widows applying for Prime Minister Scholarship Scheme funding in professional degree courses.',
    accessSteps: [
      'Download the KSB ESM/Widow Certificate proforma and get it attested by your Zila Sainik Board.',
      'Obtain Institute Bonafide Certificate confirming first-year admission and course recognition.',
      'Upload clear PDF scans and verify Aadhaar-seeded bank account before the KSB deadline.',
    ],
    requiredDocuments: [
      'ZSB-Attested ESM/Widow Certificate',
      '10+2 / Graduation Marksheet (60%+)',
      'Institute Bonafide & Fee Receipt',
      'Aadhaar-linked Bank Passbook',
    ],
    helplineOrPortal: 'KSB PMSS Desk | https://ksb.gov.in/pmss-new.htm',
    sourceTitle: 'Kendriya Sainik Board — PMSS',
    sourceUrl: 'https://ksb.gov.in/pmss-new.htm',
  },
  {
    id: 'res-sparsh-ppo-guide',
    title: 'SPARSH Defence Pension Portal & Digital Life Certificate Guide',
    category: 'documentation',
    summary:
      'Guidance for veterans and Veer Naris to download Pension Payment Orders (PPO), update family/nominee records, and submit annual Digital Life Certificates (Jeevan Pramaan).',
    accessSteps: [
      'Log in to the SPARSH portal using your SPARSH PPO/Service credentials or Aadhaar-linked mobile OTP.',
      'Download e-PPO, pension slips, or submit family pension conversion requests (in case of bereavement).',
      'Submit annual Jeevan Pramaan Digital Life Certificate via SPARSH Service Centres, CSC, or Aadhaar FaceRD app.',
    ],
    requiredDocuments: [
      'SPARSH PPO Number / Legacy PPO',
      'Aadhaar Card linked to Mobile Number',
      'Registered Bank Account Details',
    ],
    helplineOrPortal: 'SPARSH Toll-Free: 1800-180-5325 | https://sparsh.defencepension.gov.in/',
    sourceTitle: 'SPARSH — Defence Pension Portal',
    sourceUrl: 'https://sparsh.defencepension.gov.in/',
  },
  {
    id: 'res-dependent-id-card',
    title: 'Dependent Identity Card & Part-II Order Verification',
    category: 'documentation',
    summary:
      'Checklist for spouses, children, and dependent parents of serving personnel and veterans to keep dependent records updated for welfare, canteen, and medical benefits.',
    accessSteps: [
      'Ensure marriage and child birth details are published in Service Part-II Orders / Record Office.',
      'For serving families, apply through the Unit Adjutant / Family Welfare Cell for Dependent ID.',
      'For retired/bereaved families, verify dependent names in the Discharge Book and ZSB ESM/Widow Card.',
    ],
    requiredDocuments: [
      'Part-II Order / Discharge Book Extract',
      'Marriage Certificate or Child Birth Certificate',
      'Passport-size Photographs & Aadhaar Proof',
    ],
    helplineOrPortal: 'Department of Ex-Servicemen Welfare | https://desw.gov.in/',
    sourceTitle: 'Department of Ex-Servicemen Welfare',
    sourceUrl: 'https://desw.gov.in/',
  },
];
