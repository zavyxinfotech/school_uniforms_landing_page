import { getSupabaseClient } from '../lib/supabase';
import type { EnquiryFormData, EnquirySubmissionResult } from '../types/enquiry';

let isRequestInFlight = false;
let lastSubmittedSignature = '';
let lastSubmittedAt = 0;

const DUPLICATE_WINDOW_MS = 15_000;

function generateEnquiryId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Fallback RFC4122 v4 UUID generator
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Submits a validated school uniform quotation enquiry directly to Supabase
 * (`public.school_uniform_enquiries` with anonymous INSERT-only RLS).
 */
export async function submitSchoolEnquiry(
  payload: EnquiryFormData
): Promise<EnquirySubmissionResult> {
  // Honeypot anti-spam check
  if (payload.website && payload.website.trim().length > 0) {
    throw new Error('Submission rejected by spam protection.');
  }

  if (isRequestInFlight) {
    throw new Error('Your enquiry is already being submitted. Please wait a moment.');
  }

  const sanitized = {
    institution_name: payload.institutionName.trim(),
    contact_person: payload.contactPerson.trim(),
    mobile_number: payload.mobileNumber.trim(),
    email: payload.emailAddress.trim().toLowerCase(),
    city_district: payload.cityDistrict.trim(),
    apparel_requirements: payload.apparelRequirements.map((item) => item.trim()).filter(Boolean),
    student_strength: payload.studentStrength.trim(),
    additional_information: payload.additionalInformation?.trim() || null,
  };

  const signature = JSON.stringify(sanitized);
  const now = Date.now();
  if (signature === lastSubmittedSignature && now - lastSubmittedAt < DUPLICATE_WINDOW_MS) {
    throw new Error(
      'This enquiry was just submitted. Please wait a moment before submitting again.'
    );
  }

  isRequestInFlight = true;
  try {
    const supabase = getSupabaseClient();
    const enquiryId = generateEnquiryId();

    const { error } = await supabase.from('school_uniform_enquiries').insert({
      id: enquiryId,
      ...sanitized,
      status: 'new',
    });

    if (error) {
      throw new Error(
        `Unable to save your enquiry right now (${error.message}). Please try again or call 7550067704.`
      );
    }

    lastSubmittedSignature = signature;
    lastSubmittedAt = Date.now();

    return {
      success: true,
      message:
        'Thank you! Your school uniform quotation enquiry has been submitted. Our institutional apparel team will contact you shortly.',
      referenceId: `TZ-${enquiryId.slice(0, 8).toUpperCase()}`,
    };
  } finally {
    isRequestInFlight = false;
  }
}
