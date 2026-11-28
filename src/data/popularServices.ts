export interface ServiceHubOption {
  serviceId: string;
  label: string;
  badge: string;
  description: string;
  highlights?: string[];
}

export interface PopularServiceHub {
  id: string;
  visualServiceId: string;
  name: string;
  category: string;
  shortDescription: string;
  conciseFee: string;
  conciseProcessingTime: string;
  documentCountDisplay: string;
  hasConditionalDocs: boolean;
  dialogQuestion: string;
  dialogSubtitle: string;
  options: ServiceHubOption[];
}

/**
 * The 5 core citizen services featured in the Home Popular Services section.
 * Fees, processing times, and document links map to verified entries in
 * src/data/servicesData.ts and src/data/services.ts.
 */
export const POPULAR_SERVICE_HUBS: PopularServiceHub[] = [
  {
    id: 'aadhaar',
    visualServiceId: 'aadhaar-enrolment',
    name: 'Aadhaar',
    category: 'Identity',
    shortDescription:
      'Enrol for a new 12-digit Aadhaar or update address, mobile number, biometrics, and demographic details.',
    conciseFee: 'Free (New) · ₹50 - ₹100 (Update)',
    conciseProcessingTime: '5 - 30 days',
    documentCountDisplay: '3 - 5',
    hasConditionalDocs: true,
    dialogQuestion: 'What do you want to do?',
    dialogSubtitle:
      'Choose whether you need a first-time Aadhaar enrolment or want to update an existing Aadhaar card.',
    options: [
      {
        serviceId: 'aadhaar-enrolment',
        label: 'New Aadhaar',
        badge: 'First-Time Enrolment',
        description:
          'View eligibility, POI/POA/DOB proofs, free ₹0 fee, processing time, and step-by-step enrolment checklist.',
      },
      {
        serviceId: 'aadhaar-update',
        label: 'Update Aadhaar',
        badge: 'Existing Aadhaar',
        description:
          'Update Address, Mobile number, Biometrics (photo, fingerprints, iris), or other demographic details.',
        highlights: [
          'Address',
          'Mobile number',
          'Biometrics',
          'Other demographic details',
        ],
      },
    ],
  },
  {
    id: 'passport',
    visualServiceId: 'passport-application',
    name: 'Passport',
    category: 'Travel & Immigration',
    shortDescription:
      'Apply for a fresh Indian Passport or renew and re-issue an expiring, full, or damaged passport booklet.',
    conciseFee: '₹1,500 (Normal) · ₹3,500 (Tatkaal)',
    conciseProcessingTime: '10 - 25 days',
    documentCountDisplay: '4 - 5',
    hasConditionalDocs: true,
    dialogQuestion: 'How can we help with Passport?',
    dialogSubtitle:
      'Choose a fresh passport application or passport renewal / re-issue to open the official document checklist.',
    options: [
      {
        serviceId: 'passport-application',
        label: 'Fresh Passport',
        badge: 'New Application',
        description:
          'Apply for a new 36-page or 60-page Indian Passport with PSK appointment and police verification steps.',
      },
      {
        serviceId: 'passport-renewal',
        label: 'Passport Renewal / Re-issue',
        badge: 'Renewal / Re-issue',
        description:
          'Re-issue an expiring or expired passport, replace full visa pages, or update passport particulars.',
      },
    ],
  },
  {
    id: 'driving-licence',
    visualServiceId: 'dl-permanent',
    name: 'Driving Licence',
    category: 'Transport',
    shortDescription:
      'Apply for a Learner’s Licence, permanent Smart Card DL, licence renewal, or duplicate card via Parivahan.',
    conciseFee: '₹200 (LL) · ₹400 - ₹1,000 (DL)',
    conciseProcessingTime: '1 - 15 days',
    documentCountDisplay: '5 - 6',
    hasConditionalDocs: true,
    dialogQuestion: 'How can we help with Driving Licence?',
    dialogSubtitle:
      'Select the Sarathi Parivahan driving licence service you need to view requirements and RTO steps.',
    options: [
      {
        serviceId: 'dl-learners',
        label: 'Learner’s Licence',
        badge: 'Initial Permit',
        description:
          'Apply for an initial 6-month Learner’s Licence (LL) with online Aadhaar e-KYC test guidance.',
      },
      {
        serviceId: 'dl-permanent',
        label: 'New Driving Licence',
        badge: 'Permanent Smart Card',
        description:
          'Apply for a permanent Driving Licence after holding a valid Learner’s Licence for 30 days.',
      },
      {
        serviceId: 'dl-renewal',
        label: 'Renewal / Related Services',
        badge: 'DL Renewal',
        description:
          'Renew an expired or expiring Driving Licence with Form 2 and Form 1A medical fitness guidance.',
      },
      {
        serviceId: 'dl-duplicate',
        label: 'Duplicate Driving Licence',
        badge: 'Lost / Damaged DL',
        description:
          'Request a replacement smart-card DL for a lost, stolen, or damaged driving licence.',
      },
    ],
  },
  {
    id: 'pan-card',
    visualServiceId: 'pan-card-services',
    name: 'PAN Card',
    category: 'Taxation',
    shortDescription:
      'Apply for a new 10-digit PAN card via Aadhaar e-KYC or request name, DOB, and card corrections.',
    conciseFee: '₹72 (e-PAN) · ₹107 - ₹110 (Card)',
    conciseProcessingTime: '7 - 10 days',
    documentCountDisplay: '3 - 4',
    hasConditionalDocs: false,
    dialogQuestion: 'How can we help with PAN Card?',
    dialogSubtitle:
      'Choose a new PAN application (Form 49A) or PAN correction / reprint.',
    options: [
      {
        serviceId: 'pan-new',
        label: 'New PAN',
        badge: 'Form 49A',
        description:
          'Apply for a fresh 10-digit PAN via paperless Aadhaar OTP e-KYC or standard document proofs.',
      },
      {
        serviceId: 'pan-correction',
        label: 'PAN Correction / Update',
        badge: 'Correction / Reprint',
        description:
          'Correct name, father’s name, date of birth, or request a reprint with OCR pre-check support.',
      },
    ],
  },
  {
    id: 'voter-id',
    visualServiceId: 'voter-id-new',
    name: 'Voter ID',
    category: 'Identity',
    shortDescription:
      'Register as a new voter (Form 6) or update your address, personal details, and EPIC card (Form 8).',
    conciseFee: 'Free',
    conciseProcessingTime: '15 - 30 days',
    documentCountDisplay: '3',
    hasConditionalDocs: true,
    dialogQuestion: 'How can we help with Voter ID?',
    dialogSubtitle:
      'Choose new voter registration (Form 6) or correction / address transfer (Form 8) on the ECI portal.',
    options: [
      {
        serviceId: 'voter-id-new',
        label: 'New Voter ID',
        badge: 'Form 6',
        description:
          'Register on the electoral roll for citizens aged 18+ and download your free digital e-EPIC.',
      },
      {
        serviceId: 'voter-id-update',
        label: 'Correction / Update',
        badge: 'Form 8',
        description:
          'Shift constituency address, update name/DOB/photo, or request a replacement EPIC card.',
      },
    ],
  },
];
