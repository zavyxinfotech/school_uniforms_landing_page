import type { EnquiryFormData, EnquirySubmissionResult } from '../types/enquiry';

/**
 * Submits a school uniform quotation enquiry.
 *
 * Production mode:
 *   Set `VITE_ENQUIRY_API_URL` in `.env` to your backend endpoint (e.g. serverless API,
 *   Formspree, or CRM webhook). This function sends a JSON POST request with the
 *   validated enquiry payload.
 *
 * Demo mode (when `VITE_ENQUIRY_API_URL` is not configured):
 *   Validates the payload client-side, simulates a brief network request, and returns
 *   a clearly labeled demo confirmation so no fake production submission is implied.
 */
export async function submitSchoolEnquiry(
  payload: EnquiryFormData
): Promise<EnquirySubmissionResult> {
  // Honeypot spam check: silently reject bots without calling backend
  if (payload.website && payload.website.trim().length > 0) {
    return {
      success: false,
      mode: 'demo',
      message: 'Submission rejected by spam protection.',
    };
  }

  const apiUrl = (import.meta.env.VITE_ENQUIRY_API_URL || '').trim();

  const { website: _honeypot, ...sanitizedPayload } = payload;

  if (!apiUrl) {
    await new Promise((resolve) => setTimeout(resolve, 650));

    if (import.meta.env.DEV) {
      console.info('[TeesZone Demo Mode] Enquiry payload validated:', sanitizedPayload);
    }

    return {
      success: true,
      mode: 'demo',
      message:
        'Demo Mode: Your enquiry passed validation, but no backend API endpoint (VITE_ENQUIRY_API_URL) is configured yet. Please configure VITE_ENQUIRY_API_URL or contact TeesZone directly at 7550067704.',
      referenceId: `DEMO-${Date.now().toString().slice(-6)}`,
    };
  }

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...sanitizedPayload,
      campaign: 'School Uniforms 2027-28',
      submittedAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    let errorDetail = `Server responded with status ${response.status}.`;
    try {
      const data = (await response.json()) as { message?: string; error?: string };
      if (data.message || data.error) {
        errorDetail = data.message || data.error || errorDetail;
      }
    } catch {
      // Ignore JSON parse failures on non-JSON error responses
    }
    throw new Error(errorDetail);
  }

  let referenceId: string | undefined;
  try {
    const data = (await response.json()) as { referenceId?: string; id?: string };
    referenceId = data.referenceId || data.id;
  } catch {
    // Response may be empty 200/204
  }

  return {
    success: true,
    mode: 'production',
    message:
      'Thank you! Your school uniform quotation enquiry has been submitted. Our institutional apparel team will contact you shortly.',
    referenceId,
  };
}
