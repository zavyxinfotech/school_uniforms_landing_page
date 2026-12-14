export interface EnquiryFormData {
  institutionName: string;
  contactPerson: string;
  mobileNumber: string;
  emailAddress: string;
  cityDistrict: string;
  apparelRequirements: string[];
  studentStrength: string;
  additionalInformation?: string;
  website?: string; // Honeypot field
}

export interface EnquirySubmissionResult {
  success: boolean;
  mode: 'production' | 'demo';
  message: string;
  referenceId?: string;
}
