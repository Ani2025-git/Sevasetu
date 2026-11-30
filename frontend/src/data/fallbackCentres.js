/**
 * Verified Offline Fallback BSK Centres Directory
 * Ensures zero-downtime availability for citizens even when the backend is cold-starting or offline.
 */
export const FALLBACK_CENTRES = [
  {
    id: 1,
    name: 'Bangla Sahayata Kendra — Bhangar I BDO Office',
    centre_type: 'Bangla Sahayata Kendra',
    district: 'South 24 Parganas',
    block: 'Bhangar I',
    address: 'Block Development Office Complex, Bhangar I Block, South 24 Parganas, West Bengal 743502',
    opening_hours: 'Monday - Saturday: 10:00 AM - 5:00 PM',
    weekly_holidays: 'Sunday & Gazetted Government Holidays',
    contact_details: 'Toll-Free Helpline: 1800-345-5555 (Govt. of West Bengal)',
    official_source_url: 'https://bsk.wb.gov.in',
    is_active: true,
    service_count: 6,
    queue_summary: {
      status: 'UNKNOWN',
      status_label: 'No Status Published',
      display_banner: 'No Recent Update — Please confirm with the centre.',
      is_stale: true,
      reliability_note: 'No recent update — please confirm operating conditions directly with the centre.'
    }
  },
  {
    id: 2,
    name: 'Bangla Sahayata Kendra — Barasat I Municipality',
    centre_type: 'Bangla Sahayata Kendra',
    district: 'North 24 Parganas',
    block: 'Barasat I',
    address: 'Barasat Municipal Office Compound, Rishi Bankim Chandra Road, North 24 Parganas, West Bengal 700124',
    opening_hours: 'Monday - Friday: 10:00 AM - 5:30 PM',
    weekly_holidays: 'Saturday, Sunday & State Holidays',
    contact_details: 'Toll-Free Helpline: 1800-345-5555',
    official_source_url: 'https://bsk.wb.gov.in',
    is_active: true,
    service_count: 6,
    queue_summary: {
      status: 'UNKNOWN',
      status_label: 'No Status Published',
      display_banner: 'No Recent Update — Please confirm with the centre.',
      is_stale: true,
      reliability_note: 'No recent update — please confirm operating conditions directly with the centre.'
    }
  },
  {
    id: 3,
    name: 'Bangla Sahayata Kendra — Alipore SDO Office',
    centre_type: 'Bangla Sahayata Kendra',
    district: 'South 24 Parganas',
    block: 'Alipore (Sadar)',
    address: 'Sub-Divisional Office Compound, 17 Belvedere Road, Alipore, Kolkata, West Bengal 700027',
    opening_hours: 'Monday - Friday: 10:00 AM - 5:00 PM',
    weekly_holidays: 'Saturday, Sunday & State Holidays',
    contact_details: 'Helpdesk: 033-2479-1111 / Toll-Free: 1800-345-5555',
    official_source_url: 'https://bsk.wb.gov.in',
    is_active: true,
    service_count: 6,
    queue_summary: {
      status: 'UNKNOWN',
      status_label: 'No Status Published',
      display_banner: 'No Recent Update — Please confirm with the centre.',
      is_stale: true,
      reliability_note: 'No recent update — please confirm operating conditions directly with the centre.'
    }
  }
];

export const FALLBACK_CENTRE_SERVICES = [
  {
    id: 1,
    name: 'Income Certificate (e-District)',
    category: 'Income Certificate',
    department: 'Department of Personnel & Administrative Reforms / Revenue',
    description: 'Official Income Certificate issued by competent Sub-Divisional Officer (SDO) or Block Development Officer (BDO) for educational scholarship, loan, and welfare scheme eligibility.',
    expected_processing_time: '7 to 15 Working Days',
    fees: 'Free of Cost (BSK counters provide this service without charges)',
    online_apply_url: 'https://edistrict.wb.gov.in',
    required_documents: [
      'Proof of Identity: Aadhaar Card / Voter ID (EPIC) / PAN Card',
      'Residential Proof: Ration Card / Electricity Bill / Land Tax Receipt',
      'Proof of Income: Salary Slip OR IT Return OR Panchayat/Councillor Certificate',
      'Passport-sized photographs (2 recent color copies)'
    ]
  },
  {
    id: 2,
    name: 'Caste Certificate (SC / ST / OBC)',
    category: 'Caste Certificate',
    department: 'Backward Classes Welfare Department, Govt. of West Bengal',
    description: 'Issuance of Scheduled Caste (SC), Scheduled Tribe (ST), or Other Backward Class (OBC-A / OBC-B) certificate for educational reservation, civil employment, and welfare allowances.',
    expected_processing_time: '30 to 45 Days (Requires field verification by Welfare Inspector)',
    fees: 'Free of Cost',
    online_apply_url: 'https://castcertificatewb.gov.in',
    required_documents: [
      'Proof of Date of Birth: Birth Certificate / Madhyamik Admit Card',
      'Proof of Identity: Voter Card (EPIC) / Aadhaar Card',
      'Proof of Residence: Residential certificate / Land Title deed',
      'Caste lineage evidence: Blood relation certificate from father side OR 2 local witness statements'
    ]
  },
  {
    id: 3,
    name: 'Residential / Domicile Certificate',
    category: 'Residence Certificate',
    department: 'Home & Hill Affairs / Revenue Department, Govt. of West Bengal',
    description: 'Certifies permanent or continuous residence within West Bengal. Required for state quota educational admissions (WBJEE/NEET), state civil services, and government employment.',
    expected_processing_time: '10 to 20 Working Days',
    fees: 'Free of Cost at BSK',
    online_apply_url: 'https://edistrict.wb.gov.in',
    required_documents: [
      'Applicant Birth Certificate or School Admit Card',
      'Continuous 10-year residence proof: Land deed (Parcha) / Electricity bills',
      'Parents Voter ID or Aadhaar Card',
      'Residential Certificate from local Gram Panchayat Pradhan / Municipal Councillor'
    ]
  },
  {
    id: 4,
    name: 'Birth Certificate (Janma-Mrityu Tathya)',
    category: 'Birth Certificate',
    department: 'Department of Health & Family Welfare, Govt. of West Bengal',
    description: 'Official registration and issuance of digital Birth Certificate with QR-coded authenticity under the Registration of Births and Deaths Act.',
    expected_processing_time: '7 to 21 Working Days',
    fees: 'Free within 21 days of birth; statutory late fee applies after 21 days',
    online_apply_url: 'https://janmamrityutathya.wb.gov.in',
    required_documents: [
      'Discharge Certificate / Birth report slip from Hospital or Nursing Home',
      'Aadhaar / Voter ID of both parents',
      'Marriage Certificate of parents (if available)',
      'Delayed registration (>21 days) requires Affidavit and BDO/SDO approval'
    ]
  },
  {
    id: 5,
    name: 'Death Certificate (Janma-Mrityu Tathya)',
    category: 'Death Certificate',
    department: 'Department of Health & Family Welfare, Govt. of West Bengal',
    description: 'Statutory death record certificate for insurance settlement, legal succession, pension claims, and municipal registry records.',
    expected_processing_time: '7 to 15 Working Days',
    fees: 'Free within 21 days of occurrence',
    online_apply_url: 'https://janmamrityutathya.wb.gov.in',
    required_documents: [
      'Medical Certificate of Cause of Death (MCCD) issued by attending doctor',
      'Cremation / Burial ground receipt (original with counterfoil)',
      'Aadhaar Card / Voter ID of the deceased',
      'Identity proof and address proof of the applicant / nearest relative'
    ]
  },
  {
    id: 6,
    name: 'Digital Ration Card Services (Food & Supplies)',
    category: 'Other Verified Services',
    department: 'Department of Food & Supplies, Govt. of West Bengal',
    description: 'Linking Aadhaar with digital ration card, surname or address correction, addition of newborn family members, and non-subsidized card applications.',
    expected_processing_time: '15 to 30 Days',
    fees: 'Free of Cost',
    online_apply_url: 'https://food.wb.gov.in',
    required_documents: [
      'Existing Ration Card number/barcode',
      'Aadhaar cards of all existing family members',
      'Active Aadhaar-linked mobile number for OTP verification',
      'Address change proof (if updating block/municipality)'
    ]
  }
];
