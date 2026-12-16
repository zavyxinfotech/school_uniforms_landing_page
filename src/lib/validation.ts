import { z } from 'zod';

export const APPAREL_REQUIREMENT_OPTIONS = [
  'Customised School Uniforms',
  'Sports Uniforms',
  'House Uniforms',
  'School Event T-Shirts',
  'Custom Designs & Branding',
  'Other',
] as const;

export const STUDENT_STRENGTH_OPTIONS = [
  'Below 250 Students',
  '250–500 Students',
  '501–1,000 Students',
  '1,001–2,000 Students',
  '2,001–5,000 Students',
  'Above 5,000 Students',
] as const;

export const enquirySchema = z.object({
  institutionName: z
    .string()
    .trim()
    .min(2, 'Please enter your school or institution name.')
    .max(150, 'Institution name is too long.'),
  contactPerson: z
    .string()
    .trim()
    .min(2, 'Please enter the contact person name.')
    .max(100, 'Contact person name is too long.'),
  mobileNumber: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, '');
        return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
      },
      { message: 'Please enter a valid 10-digit Indian mobile number.' }
    ),
  emailAddress: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  cityDistrict: z
    .string()
    .trim()
    .min(2, 'Please enter your city or district.')
    .max(100, 'City / District is too long.'),
  apparelRequirements: z
    .array(z.string())
    .min(1, 'Please select at least one apparel requirement.'),
  studentStrength: z
    .string()
    .trim()
    .min(1, 'Please select an approximate student strength range.'),
  additionalInformation: z
    .string()
    .trim()
    .max(1000, 'Additional information cannot exceed 1000 characters.')
    .optional(),
  website: z.string().max(0).optional(), // Honeypot anti-spam trap
});

export type EnquirySchemaInput = z.infer<typeof enquirySchema>;
