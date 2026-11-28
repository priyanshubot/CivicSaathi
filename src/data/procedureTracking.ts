export interface ProcedureTrackingGuide {
  trackingIdName: string;
  trackingPortalUrl: string;
  trackingSteps: string[];
  requiresPhysicalVisit: boolean;
  submissionChannels: 'online' | 'offline' | 'both';
}

export const PROCEDURE_TRACKING_MAP: Record<string, ProcedureTrackingGuide> = {
  'aadhaar-enrolment': {
    trackingIdName: '28-digit Enrolment ID (EID)',
    trackingPortalUrl: 'https://myaadhaar.uidai.gov.in/CheckAadhaarStatus',
    requiresPhysicalVisit: true,
    submissionChannels: 'offline',
    trackingSteps: [
      'Locate the 14-digit Enrolment Number and 14-digit Date/Time stamp on your acknowledgement slip.',
      'Open myaadhaar.uidai.gov.in and select "Check Enrolment & Update Status".',
      'Enter the 28-digit EID and captcha to view generation status and download e-Aadhaar.',
    ],
  },
  'aadhaar-update': {
    trackingIdName: 'Update Request Number (URN) or EID',
    trackingPortalUrl: 'https://myaadhaar.uidai.gov.in/CheckAadhaarStatus',
    requiresPhysicalVisit: true,
    submissionChannels: 'both',
    trackingSteps: [
      'Keep the URN (from online myAadhaar) or 28-digit EID slip (from Aadhaar Seva Kendra).',
      'Visit myaadhaar.uidai.gov.in and choose "Check Enrolment & Update Status".',
      'Enter your URN/EID to check approval status; download updated e-Aadhaar once approved.',
    ],
  },
  'passport-application': {
    trackingIdName: '15-digit File Number',
    trackingPortalUrl: 'https://www.passportindia.gov.in/AppOnlineProject/statusTracker/trackStatusInpNew',
    requiresPhysicalVisit: true,
    submissionChannels: 'both',
    trackingSteps: [
      'Find the 15-digit File Number on your PSK acknowledgement letter.',
      'Visit passportindia.gov.in and click "Track Application Status".',
      'Select Application Type, enter File Number and Date of Birth to view Police Verification and Speed Post dispatch status.',
    ],
  },
  'passport-renewal': {
    trackingIdName: '15-digit File Number',
    trackingPortalUrl: 'https://www.passportindia.gov.in/AppOnlineProject/statusTracker/trackStatusInpNew',
    requiresPhysicalVisit: true,
    submissionChannels: 'both',
    trackingSteps: [
      'Locate the 15-digit File Number on your PSK re-issue acknowledgement slip.',
      'Visit passportindia.gov.in and click "Track Application Status".',
      'Enter File Number and Date of Birth to track printing, police verification (if applicable), and Speed Post dispatch.',
    ],
  },
  'cg-domicile-certificate': {
    trackingIdName: 'e-District Application Reference Number',
    trackingPortalUrl: 'https://edistrict.cgstate.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Note the Application Reference Number printed on your Lok Seva Kendra or e-District receipt.',
      'Visit edistrict.cgstate.gov.in and select "Track Application Status".',
      'Enter the Reference Number to view Tehsildar verification status and download the signed PDF.',
    ],
  },
  'cg-caste-scst': {
    trackingIdName: 'e-District Application Reference Number',
    trackingPortalUrl: 'https://edistrict.cgstate.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Keep your Lok Seva Kendra or e-District Application Reference Number handy.',
      'Open edistrict.cgstate.gov.in and choose "Track Application Status".',
      'Check Patwari/Tehsildar inquiry progress and download the digitally signed certificate once issued.',
    ],
  },
  'cg-caste-obc': {
    trackingIdName: 'e-District Application Reference Number',
    trackingPortalUrl: 'https://edistrict.cgstate.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Use the Application Reference Number from your submission receipt.',
      'Go to edistrict.cgstate.gov.in and open "Track Application Status".',
      'Verify approval status and download the QR-verified OBC certificate.',
    ],
  },
  'cg-pension-ignoaps': {
    trackingIdName: 'Pension Application / Sanction ID',
    trackingPortalUrl: 'https://nsap.nic.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Save your Janpad Panchayat, Municipal Corporation, or Sewa Setu application receipt.',
      'Check sanction status on edistrict.cgstate.gov.in or via Beneficiary Search on nsap.nic.in.',
      'Verify monthly DBT credit in your Aadhaar-linked bank or post office passbook.',
    ],
  },
  'cg-pension-ignwps': {
    trackingIdName: 'Pension Application / Sanction ID',
    trackingPortalUrl: 'https://nsap.nic.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Retain the acknowledgement number from your Gram Panchayat, ULB, or Sewa Setu filing.',
      'Track verification status on edistrict.cgstate.gov.in or check sanctioned list on nsap.nic.in.',
      'Confirm monthly pension transfer in your linked savings account.',
    ],
  },
  'cg-pension-igndps': {
    trackingIdName: 'Pension Application / Sanction ID',
    trackingPortalUrl: 'https://nsap.nic.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Note your Sewa Setu / Social Welfare application reference number.',
      'Check application progress on edistrict.cgstate.gov.in or beneficiary details on nsap.nic.in.',
      'Monitor DBT pension credit in your registered bank account.',
    ],
  },
  'dl-learners': {
    trackingIdName: 'Sarathi Application Number',
    trackingPortalUrl: 'https://sarathi.parivahan.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Keep your Sarathi Application Number and Date of Birth.',
      'Visit sarathi.parivahan.gov.in, select your State, and click "Application Status".',
      'View document scrutiny, test status, and download your Learner Licence PDF.',
    ],
  },
  'dl-permanent': {
    trackingIdName: 'Sarathi Application Number',
    trackingPortalUrl: 'https://sarathi.parivahan.gov.in',
    requiresPhysicalVisit: true,
    submissionChannels: 'both',
    trackingSteps: [
      'Note your Sarathi Application Number generated when booking the RTO driving test.',
      'Open sarathi.parivahan.gov.in, select your State, and choose "Application Status".',
      'Track driving test result, smart-card printing, and Speed Post dispatch details.',
    ],
  },
  'dl-renewal': {
    trackingIdName: 'Sarathi Application Number',
    trackingPortalUrl: 'https://sarathi.parivahan.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Keep your Sarathi Renewal Application Number and Date of Birth.',
      'Visit sarathi.parivahan.gov.in -> select State -> "Application Status".',
      'Check RTO verification and smart-card dispatch status.',
    ],
  },
  'dl-duplicate': {
    trackingIdName: 'Sarathi Application Number',
    trackingPortalUrl: 'https://sarathi.parivahan.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Keep your Duplicate DL Application Number from the Parivahan portal.',
      'Go to sarathi.parivahan.gov.in -> select State -> "Application Status".',
      'Track approval and Speed Post delivery of the duplicate smart card.',
    ],
  },
  'pan-new': {
    trackingIdName: '15-digit Acknowledgement Number',
    trackingPortalUrl: 'https://tin.tin.nsdl.com/pantan/StatusTrack.html',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Save the 15-digit Acknowledgement Number issued after submitting Form 49A.',
      'Open tin.tin.nsdl.com/pantan/StatusTrack.html (or UTIITSL tracking page).',
      'Select "PAN - New/Change Request" and enter your Acknowledgement Number to view e-PAN issuance and card dispatch.',
    ],
  },
  'pan-correction': {
    trackingIdName: '15-digit Acknowledgement Number',
    trackingPortalUrl: 'https://tin.tin.nsdl.com/pantan/StatusTrack.html',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Locate the 15-digit Acknowledgement Number sent by email/SMS after fee payment.',
      'Visit tin.tin.nsdl.com/pantan/StatusTrack.html (or UTIITSL tracking page if applied via UTIITSL).',
      'Select "PAN - New/Change Request", enter the Acknowledgement Number, and view dispatch status.',
    ],
  },
  'voter-id-new': {
    trackingIdName: 'ECI Form 6 Reference ID',
    trackingPortalUrl: 'https://voters.eci.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Note the Reference ID generated after submitting Form 6 on voters.eci.gov.in.',
      'Sign in at voters.eci.gov.in and click "Track Application Status".',
      'Enter your Reference ID and State to track BLO field verification and EPIC generation.',
    ],
  },
  'voter-id-update': {
    trackingIdName: 'ECI Form 8 Reference ID',
    trackingPortalUrl: 'https://voters.eci.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Keep the Reference ID generated after submitting Form 8.',
      'Log in on voters.eci.gov.in and select "Track Application Status".',
      'Enter your Reference ID and State to check ERO approval and updated e-EPIC availability.',
    ],
  },
  'national-scholarship-portal': {
    trackingIdName: 'OTR / NSP Application ID',
    trackingPortalUrl: 'https://scholarships.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'online',
    trackingSteps: [
      'Log in on scholarships.gov.in using your One-Time Registration (OTR) ID.',
      'Open "Track Your Payment" / Application Status on your dashboard.',
      'Confirm Institute Nodal Officer (INO) and State/District verification before DBT credit.',
    ],
  },
  'rte-admission': {
    trackingIdName: 'RTE Registration Number',
    trackingPortalUrl: 'https://dsel.education.gov.in',
    requiresPhysicalVisit: true,
    submissionChannels: 'both',
    trackingSteps: [
      'Save your RTE registration number from your state RTE admission portal.',
      'Check lottery allotment results and school verification status using your registration number.',
      'Download the allotment letter to present at the allotted school.',
    ],
  },
  'pm-evidya': {
    trackingIdName: 'No tracking ID needed (Open Access)',
    trackingPortalUrl: 'https://diksha.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'online',
    trackingSteps: [
      'Visit diksha.gov.in or open the DIKSHA mobile app directly without waiting for approvals.',
      'Optional: Sign in to save course progress and completion certificates.',
    ],
  },
  'ayushman-bharat-pmjay': {
    trackingIdName: 'PM-JAY Beneficiary / Aadhaar Reference',
    trackingPortalUrl: 'https://beneficiary.nha.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Visit beneficiary.nha.gov.in or open the Ayushman App and verify via mobile OTP.',
      'Search by Aadhaar or Ration Card / Family ID to check e-KYC approval status.',
      'Download your Golden Card PDF once e-KYC status shows Approved.',
    ],
  },
  'pm-janaushadhi': {
    trackingIdName: 'Over-the-counter purchase (No tracking needed)',
    trackingPortalUrl: 'https://janaushadhi.gov.in',
    requiresPhysicalVisit: true,
    submissionChannels: 'offline',
    trackingSteps: [
      'No online application tracking is required; medicines are purchased directly at Janaushadhi Kendras.',
      'Use the Jan Aushadhi Sugam app or janaushadhi.gov.in to check nearby Kendra locations and medicine MRP.',
    ],
  },
  'immunization-mcp-card': {
    trackingIdName: 'RCH Identification Number',
    trackingPortalUrl: 'https://nhm.gov.in',
    requiresPhysicalVisit: true,
    submissionChannels: 'offline',
    trackingSteps: [
      'Keep the RCH ID printed on your physical Mother & Child Protection (MCP) card.',
      'Check antenatal and JSY installment status with your ASHA/Anganwadi worker or PHC desk.',
    ],
  },
  'pm-kisan-samman-nidhi': {
    trackingIdName: 'Aadhaar / PM-KISAN Registration Number',
    trackingPortalUrl: 'https://pmkisan.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Open pmkisan.gov.in and click "Know Your Status" under Farmers Corner.',
      'Enter your PM-KISAN Registration Number and verify via OTP.',
      'Check Land Seeding, e-KYC, Aadhaar Bank Seeding, and installment credit dates.',
    ],
  },
  'social-pensions': {
    trackingIdName: 'NSAP Sanction Order / Application ID',
    trackingPortalUrl: 'https://nsap.nic.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Open nsap.nic.in and navigate to "Report" -> "Beneficiary Search".',
      'Select your State and District or enter your Sanction Order Number to confirm approval and payment history.',
    ],
  },
  'pm-suraksha-bima': {
    trackingIdName: 'Bank Account / Policy Certificate Number',
    trackingPortalUrl: 'https://financialservices.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Check your bank NetBanking/mobile app under "Social Security Schemes" or "Insurance".',
      'Verify annual ₹20 auto-debit entry in your passbook before May 31 and download your Certificate of Insurance.',
    ],
  },
  'pmay-urban': {
    trackingIdName: 'PMAY-U Assessment ID',
    trackingPortalUrl: 'https://pmaymis.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Open pmaymis.gov.in and select "Citizen Assessment" -> "Track Your Assessment Status".',
      'Track by Assessment ID or by Name, Father’s Name, and Mobile Number.',
    ],
  },
  'pmay-gramin': {
    trackingIdName: 'PMAY-G Registration Number',
    trackingPortalUrl: 'https://pmayg.nic.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'offline',
    trackingSteps: [
      'Visit pmayg.nic.in and select "Stakeholders" -> "IAY/PMAYG Beneficiary".',
      'Enter your PMAY-G Registration Number to view sanction order, geo-tag stage, and FTO tranche credits.',
    ],
  },
  'ncs-job-seeker': {
    trackingIdName: '16-character NCS ID',
    trackingPortalUrl: 'https://ncs.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'online',
    trackingSteps: [
      'Sign in at ncs.gov.in with your NCS ID or registered email/mobile.',
      'Open "Applied Jobs" and "Interview Schedule" on your dashboard to track employer responses.',
    ],
  },
  'pmegp-subsidy': {
    trackingIdName: 'PMEGP Application ID',
    trackingPortalUrl: 'https://kviconline.gov.in/pmegpeportal',
    requiresPhysicalVisit: false,
    submissionChannels: 'online',
    trackingSteps: [
      'Visit kviconline.gov.in/pmegpeportal and click "Login" for Registered Applicants.',
      'View District Task Force status, bank sanction progress, EDP training schedule, and margin money claim.',
    ],
  },
  'mgnrega-job-card': {
    trackingIdName: 'MGNREGA Job Card Number',
    trackingPortalUrl: 'https://nrega.nic.in',
    requiresPhysicalVisit: true,
    submissionChannels: 'offline',
    trackingSteps: [
      'Visit nrega.nic.in and select your State, District, Block, and Gram Panchayat.',
      'Search using your Job Card Number to inspect muster roll attendance and FTO wage payments.',
    ],
  },
  'pm-surya-ghar': {
    trackingIdName: 'Consumer Number / Application ID',
    trackingPortalUrl: 'https://pmsuryaghar.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'online',
    trackingSteps: [
      'Log in at pmsuryaghar.gov.in with your registered mobile number.',
      'Track DISCOM Technical Feasibility Approval (TFR), net-meter installation, and central subsidy disbursal.',
    ],
  },
  'pm-ujjwala-yojana': {
    trackingIdName: 'LPG Application Reference / Consumer No.',
    trackingPortalUrl: 'https://pmuy.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Check application status on your Oil Marketing Company portal (Indane, Bharatgas, HP Gas) or at pmuy.gov.in.',
      'Enter your application reference number or registered mobile number to track KYC approval and cylinder delivery.',
    ],
  },
  'jal-jeevan-mission': {
    trackingIdName: 'Village / Household Tap Registration',
    trackingPortalUrl: 'https://jaljeevanmission.gov.in',
    requiresPhysicalVisit: true,
    submissionChannels: 'offline',
    trackingSteps: [
      'Confirm tap connection scheduling with your Gram Panchayat / Pani Samiti.',
      'View village-level Functional Household Tap Connection (FHTC) coverage on jaljeevanmission.gov.in.',
    ],
  },
};

export function getProcedureTrackingGuide(
  serviceId: string,
  fallbackUrl?: string
): ProcedureTrackingGuide {
  if (PROCEDURE_TRACKING_MAP[serviceId]) {
    return PROCEDURE_TRACKING_MAP[serviceId];
  }
  return {
    trackingIdName: 'Application Reference Number',
    trackingPortalUrl: fallbackUrl || 'https://india.gov.in',
    requiresPhysicalVisit: false,
    submissionChannels: 'both',
    trackingSteps: [
      'Save the acknowledgement or reference number generated after submitting your application.',
      'Visit the official portal link above and open its Application Status / Track section.',
      'Enter your reference number and date of birth/mobile OTP to view current progress.',
    ],
  };
}
