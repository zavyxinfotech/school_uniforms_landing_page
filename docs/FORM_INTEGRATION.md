# School Uniform Enquiry Form Integration

The quotation form in `src/components/forms/SchoolEnquiryForm.tsx` validates inputs client-side with **React Hook Form** and **Zod** (`src/lib/validation.ts`), then delegates submission to `submitSchoolEnquiry` in `src/services/enquiryService.ts`.

## Modes of Operation

### 1. Demo Mode (Default when `VITE_ENQUIRY_API_URL` is empty)
- Validates all required fields, mobile number format (10-digit Indian mobile or `+91` prefix), email address, and apparel requirement selection.
- Simulates a brief request delay and displays an amber **Demo Mode — Validation Passed** banner stating that no backend endpoint is configured yet.
- Never fabricates a production submission.

### 2. Production Mode (`VITE_ENQUIRY_API_URL` configured)
Set `VITE_ENQUIRY_API_URL` in your `.env` or hosting provider environment variables to a `POST` JSON endpoint (for example, a Vercel Serverless Function, Formspree endpoint, or CRM webhook).

#### Request Payload
```json
{
  "institutionName": "Example Public School",
  "contactPerson": "Principal Name",
  "mobileNumber": "9876543210",
  "emailAddress": "office@school.edu.in",
  "cityDistrict": "Erode, Tamil Nadu",
  "apparelRequirements": ["Customised School Uniforms", "Sports Uniforms"],
  "studentStrength": "500 – 1,000 Students",
  "additionalInformation": "Optional notes",
  "campaign": "School Uniforms 2027-28",
  "submittedAt": "2026-12-14T16:30:00.000Z"
}
```

#### Expected Response
- Any `2xx` HTTP response is treated as success.
- Optional JSON fields `referenceId` or `id` are displayed to the user if returned.
- Non-`2xx` responses display the returned `message`/`error` or HTTP status error.
