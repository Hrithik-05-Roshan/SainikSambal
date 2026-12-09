// Curated financial, housing, and Veer Nari welfare schemes from verified official boards.

import type { WelfareScheme } from '../types.js';

/** Verified financial, housing, and family-welfare schemes. */
export const CORE_WELFARE_SCHEMES: readonly WelfareScheme[] = [
  {
    id: 'ksb-penury-grant',
    title: 'KSB Financial Assistance for Penury Grant',
    category: 'financial',
    beneficiaries: ['veteran_family', 'veer_nari'],
    authority: 'Kendriya Sainik Board (KSB)',
    summary:
      'Monthly financial support from the Armed Forces Flag Day Fund for elderly non-pensioner ex-servicemen and Veer Naris facing severe financial hardship.',
    eligibilityRules: {
      beneficiaries: ['veteran_family', 'veer_nari'],
      requiresIncomeThreshold: true,
      notes: [
        'Applicable to non-pensioner Ex-Servicemen or widows aged 65+ without regular income.',
        'Recommended by Zila Sainik Board (ZSB) after verification of civilian income.',
      ],
    },
    requiredDocuments: [
      'Discharge Book / Service Record Copy',
      'ESM or Widow Identity Card from Zila Sainik Board',
      'Non-Pensioner & Income Declaration Certificate',
      'Aadhaar-linked Bank Passbook First Page',
    ],
    applicationSteps: [
      'Register online at the Kendriya Sainik Board portal using ESM/Widow identity details.',
      'Fill the Penury Grant form and upload supporting non-pension and income certificates.',
      'Submit physical verification copy to the local Zila Sainik Welfare Officer (ZSWO).',
      'Track ZSB and Rajya Sainik Board (RSB) approval status online.',
    ],
    sourceTitle: 'Kendriya Sainik Board — Welfare Schemes (AFFDF)',
    sourceUrl: 'https://ksb.gov.in/welfare-schemes.htm',
  },
  {
    id: 'ksb-daughter-marriage-grant',
    title: 'KSB Financial Assistance for Daughter Marriage',
    category: 'financial',
    beneficiaries: ['veteran_family', 'veer_nari'],
    authority: 'Kendriya Sainik Board (KSB)',
    summary:
      'One-time financial grant supporting up to two daughters of eligible Ex-Servicemen (up to Havildar/equivalent rank) and Veer Naris.',
    eligibilityRules: {
      beneficiaries: ['veteran_family', 'veer_nari'],
      requiresIncomeThreshold: true,
      notes: [
        'Available for up to two daughters (aged 18+ at marriage) of Havildar & below ESM or widows.',
        'Application must be submitted within 180 days of the marriage date.',
      ],
    },
    requiredDocuments: [
      'Discharge Book & ESM/Widow Identity Card',
      'Daughter Age Proof (Birth Certificate or Class 10 Marksheet)',
      'Official Marriage Certificate & Invitation Card',
      'Bank Account Details of Applicant',
    ],
    applicationSteps: [
      'Apply online on the KSB portal within 180 days of marriage.',
      'Upload marriage certificate, age proof, and ESM/Widow ID.',
      'Visit Zila Sainik Board with originals for ZSWO verification and forwarding.',
    ],
    sourceTitle: 'Kendriya Sainik Board — Daughter Marriage Grant',
    sourceUrl: 'https://ksb.gov.in/daughter-marriage-grant.htm',
  },
  {
    id: 'veer-nari-pension-family-support',
    title: 'Veer Nari Liberalised & Special Family Pension Support',
    category: 'financial',
    beneficiaries: ['veer_nari'],
    authority: 'Department of Ex-Servicemen Welfare (DESW)',
    summary:
      'Priority pensionary and ex-gratia welfare benefits ensuring full financial continuity, medical entitlement, and family rehabilitation for Veer Naris.',
    eligibilityRules: {
      beneficiaries: ['veer_nari'],
      notes: [
        'Covers widows/next-of-kin of personnel who laid down lives in operations or service-attributable causes.',
        'Processed via Service Record Office, PCDA (Pensions), and SPARSH portal.',
      ],
    },
    requiredDocuments: [
      'Pension Payment Order (PPO) / Corrigendum PPO',
      'Casualty Certificate / Service Record Extract',
      'Veer Nari / Widow Identity Card',
      'Joint or Single Bank Account Details',
    ],
    applicationSteps: [
      'Coordinate with the concerned Record Office / Zila Sainik Board Welfare Cell.',
      'Verify PPO and bank details on the SPARSH Defence Pension portal.',
      'Apply for linked State Government ex-gratia and KSB education/housing grants.',
    ],
    sourceTitle: 'Department of Ex-Servicemen Welfare — Pension & Benefits',
    sourceUrl: 'https://desw.gov.in/',
  },
  {
    id: 'awho-housing-priority-allotment',
    title: 'AWHO & Sainik Housing Priority Assistance',
    category: 'housing',
    beneficiaries: ['serving_family', 'veteran_family', 'veer_nari'],
    authority: 'Army Welfare Housing Organisation (AWHO) / Service Welfare Boards',
    summary:
      'Subsidized, non-profit residential dwelling allotment with dedicated priority reservations for Veer Naris, battle casualties, serving personnel, and veterans.',
    eligibilityRules: {
      beneficiaries: ['serving_family', 'veteran_family', 'veer_nari'],
      notes: [
        'Serving personnel, ESM, and Veer Naris qualify across demand-survey housing schemes.',
        'Veer Naris receive priority quota and concessional allotment consideration.',
      ],
    },
    requiredDocuments: [
      'Serving Status / ESM Discharge Certificate',
      'Veer Nari Priority Certificate (if applicable)',
      'PAN Card & Address Proof',
      'Demand Draft / Online Registration Receipt',
    ],
    applicationSteps: [
      'Check open residential projects on the official AWHO or respective service housing portal.',
      'Submit online project registration under the appropriate beneficiary category.',
      'Upload service/widow verification documents before the closing window.',
    ],
    sourceTitle: 'Ministry of Defence — Welfare Housing & Support',
    sourceUrl: 'https://mod.gov.in/',
  },
  {
    id: 'ksb-disabled-medical-grant',
    title: 'KSB Financial Assistance for Medical Treatment & Mobility',
    category: 'healthcare',
    beneficiaries: ['veteran_family', 'veer_nari'],
    authority: 'Kendriya Sainik Board (KSB)',
    summary:
      'Reimbursement support for non-ECHS emergency treatment, specialized mobility aids, and serious ailment expenses for eligible non-pensioner ESM and dependents.',
    eligibilityRules: {
      beneficiaries: ['veteran_family', 'veer_nari'],
      requiresMedicalNeed: true,
      notes: [
        'Targets non-pensioner ESM/widows not covered under ECHS for high-cost treatments.',
        'Covers serious illnesses and approved assistive/mobility equipment.',
      ],
    },
    requiredDocuments: [
      'ESM / Widow Identity Card',
      'Attending Specialist Prescription & Hospital Cost Estimate / Bills',
      'Non-ECHS Membership Declaration',
      'Bank Passbook Copy',
    ],
    applicationSteps: [
      'Obtain itemized treatment bills or hospital estimate countersigned by the treating doctor.',
      'Submit online application on the KSB Medical Grant portal.',
      'Complete Zila Sainik Board physical document scrutiny.',
    ],
    sourceTitle: 'Kendriya Sainik Board — Medical Treatment Grant',
    sourceUrl: 'https://ksb.gov.in/medical-treatment-grant.htm',
  },
];
