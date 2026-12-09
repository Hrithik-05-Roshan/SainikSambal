// Curated educational scholarships and student concessions for defense dependents.

import type { WelfareScheme } from '../types.js';

/** Verified educational scholarship and dependent learning schemes. */
export const EDUCATION_SCHEMES: readonly WelfareScheme[] = [
  {
    id: 'pmss-scholarship',
    title: "Prime Minister's Scholarship Scheme (PMSS)",
    category: 'education',
    beneficiaries: ['dependent_child', 'veer_nari', 'veteran_family'],
    authority: 'Kendriya Sainik Board (KSB)',
    summary:
      'Annual merit-cum-status scholarship supporting professional degree courses (Engineering, Medicine, Dental, MBA, MCA, Nursing) for wards and widows of ESM.',
    eligibilityRules: {
      beneficiaries: ['dependent_child', 'veer_nari', 'veteran_family'],
      educationStages: ['undergraduate', 'postgraduate_professional'],
      notes: [
        'Requires admission in an AICTE/UGC/MCI-recognized first-year professional degree program.',
        'Minimum 60% marks in Minimum Entry Qualification (10+2 / Diploma / Graduation).',
      ],
    },
    requiredDocuments: [
      'ESM / Widow Certificate attested by Zila Sainik Board',
      'Bonafide Student Certificate from Institute',
      '10+2 / Qualifying Examination Marksheet (60%+)',
      'Aadhaar-seeded Student Bank Account Details',
      'Fee Payment Receipt & Official Course Recognition Proof',
    ],
    applicationSteps: [
      'Check annual notification window on the Kendriya Sainik Board (KSB) portal.',
      'Create student profile and select Prime Minister Scholarship Scheme.',
      'Upload ZSB-attested ESM certificate, bonafide certificate, and marksheets.',
      'Verify application tracking until RSB and KSB sanction release.',
    ],
    sourceTitle: "Kendriya Sainik Board — Prime Minister's Scholarship Scheme",
    sourceUrl: 'https://ksb.gov.in/pmss-new.htm',
  },
  {
    id: 'ksb-education-grant',
    title: 'KSB Financial Assistance for Education of Wards',
    category: 'education',
    beneficiaries: ['dependent_child', 'veteran_family', 'veer_nari'],
    authority: 'Kendriya Sainik Board (KSB)',
    summary:
      'Annual educational grant from Armed Forces Flag Day Fund for school and graduation dependents (up to two children) of Havildar/equivalent ESM and Veer Naris.',
    eligibilityRules: {
      beneficiaries: ['dependent_child', 'veteran_family', 'veer_nari'],
      educationStages: ['school', 'undergraduate'],
      requiresIncomeThreshold: true,
      notes: [
        'Covers Class 1 through Graduation for wards of ESM (up to Havildar rank) and widows.',
        'Valid for up to two surviving children; requires minimum 50% marks in prior class.',
      ],
    },
    requiredDocuments: [
      'ESM / Widow Identity Card & Discharge Book',
      'School / College Bonafide Certificate',
      'Previous Academic Year Marksheet (50%+)',
      'Applicant Bank Passbook Copy',
    ],
    applicationSteps: [
      'Obtain signed bonafide certificate from the child school or college.',
      'Register and submit the Education Grant form online via KSB portal.',
      'Present physical documents to the Zila Sainik Board for verification.',
    ],
    sourceTitle: 'Kendriya Sainik Board — Education Grant',
    sourceUrl: 'https://ksb.gov.in/education-grant.htm',
  },
  {
    id: 'defence-ward-quota-concession',
    title: 'Central & State Educational Fee Concessions & Priority Quota',
    category: 'education',
    beneficiaries: ['dependent_child', 'serving_family', 'veteran_family', 'veer_nari'],
    authority: 'Ministry of Defence / Kendriya Vidyalaya Sangathan / State Boards',
    summary:
      'Priority admission quotas (Kendriya Vidyalayas, Sainik Schools, MBBS/BDS Central Pool seats) and tuition waivers for wards of serving personnel, veterans, and Veer Naris.',
    eligibilityRules: {
      beneficiaries: ['dependent_child', 'serving_family', 'veteran_family', 'veer_nari'],
      educationStages: ['school', 'undergraduate'],
      notes: [
        'Priority categories I–VIII apply across Defence Central Pool Medical/Dental seats and KVs.',
        'Requires Priority Entitlement Certificate issued by KSB / Record Office / ZSB.',
      ],
    },
    requiredDocuments: [
      'Priority Entitlement Certificate (Category I–VIII)',
      'Service / Discharge Certificate of Parent',
      'Qualifying Entrance / School Transfer Certificate',
      'Student Birth Certificate & Photo ID',
    ],
    applicationSteps: [
      'Obtain Priority Certificate from the Unit Adjutant (serving) or ZSB/RSB (veteran/Veer Nari).',
      'Submit quota application through National Scholarships / counseling portals or KV admission portal.',
      'Retain attested service copies for institutional fee-concession verification.',
    ],
    sourceTitle: 'Kendriya Sainik Board — Reservation & Concessions',
    sourceUrl: 'https://ksb.gov.in/',
  },
  {
    id: 'nsp-defence-dependent-scholarships',
    title: 'National Scholarship Portal (NSP) Central Merit & Disability Support',
    category: 'education',
    beneficiaries: ['dependent_child', 'serving_family', 'veteran_family', 'veer_nari'],
    authority: 'National Scholarship Portal (Government of India)',
    summary:
      'Unified central scholarship gateway covering post-matric, merit-cum-means, and Divyangjan (students with disabilities) educational fellowships.',
    eligibilityRules: {
      beneficiaries: ['dependent_child', 'serving_family', 'veteran_family', 'veer_nari'],
      educationStages: ['school', 'undergraduate', 'postgraduate_professional'],
      requiresIncomeThreshold: true,
      notes: [
        'One-Time Registration (OTR) required on NSP before applying for central ministry schemes.',
        'Eligible families select relevant Central Sector or Disability scholarship track.',
      ],
    },
    requiredDocuments: [
      'NSP One-Time Registration (OTR) ID',
      'Family Annual Income Certificate',
      'Previous Academic Marksheet & Institutional Bonafide',
      'UDID / Disability Certificate (if applying under Divyangjan track)',
    ],
    applicationSteps: [
      'Complete One-Time Registration (OTR) on scholarships.gov.in.',
      'Select eligible central scholarship scheme and upload institute verification forms.',
      'Coordinate with school/college nodal officer for online verification.',
    ],
    sourceTitle: 'National Scholarship Portal — Government of India',
    sourceUrl: 'https://scholarships.gov.in/',
  },
];
