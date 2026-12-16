import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Info,
  Loader2,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { trackEvent } from '../../lib/analytics';
import { cn } from '../../lib/utils';
import { enquirySchema, type EnquirySchemaInput } from '../../lib/validation';
import { submitSchoolEnquiry } from '../../services/enquiryService';
import type { EnquirySubmissionResult } from '../../types/enquiry';
import { ApparelRequirementsDropdown } from './ApparelRequirementsDropdown';
import { FormField } from './FormField';
import { StudentStrengthDropdown } from './StudentStrengthDropdown';

interface SchoolEnquiryFormProps {
  isVisible?: boolean;
}

const inputWithIconClass =
  'min-h-[44px] w-full rounded-lg border border-[#DDE1EC] bg-white pl-10 pr-3.5 py-2.5 text-[13.5px] font-normal text-[#10234B] placeholder:text-[#66718A]/75 transition-all duration-200 hover:border-[#B8C1D9] focus:border-[#09265A] focus:outline-none focus:ring-2 focus:ring-[#09265A]/15';

export function SchoolEnquiryForm({ isVisible = true }: SchoolEnquiryFormProps) {
  const [submissionResult, setSubmissionResult] = useState<EnquirySubmissionResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquirySchemaInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      institutionName: '',
      contactPerson: '',
      mobileNumber: '',
      emailAddress: '',
      cityDistrict: '',
      apparelRequirements: [],
      studentStrength: '',
      additionalInformation: '',
      website: '',
    },
  });

  const selectedRequirements = watch('apparelRequirements');
  const selectedStrength = watch('studentStrength');

  const onSubmit = async (data: EnquirySchemaInput) => {
    setSubmitError(null);
    setSubmissionResult(null);

    try {
      const result = await submitSchoolEnquiry(data);
      setSubmissionResult(result);
      trackEvent('school_enquiry_submit', { mode: result.mode });
      if (result.success) {
        reset();
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit enquiry right now. Please try again or call 7550067704.'
      );
    }
  };

  return (
    <div
      className={`flex h-full flex-col justify-between rounded-[20px] bg-white p-5 transition-all duration-700 ease-out sm:p-7 lg:rounded-none lg:rounded-r-[24px] lg:p-9 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      }`}
    >
      <div>
        {/* Form Header */}
        <div className="mb-5">
          <h3 className="relative inline-block text-[22px] font-light tracking-[-0.015em] text-[#10234B] sm:text-[26px]">
            <span>Request a School Uniform Quotation</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 28 24"
              fill="none"
              className="pointer-events-none absolute -right-6 -top-2.5 hidden h-5 w-6 sm:block"
            >
              <path
                d="M4 16 L8 6 M13 18 L21 11 M16 22 L24 20"
                stroke="#FFD522"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </h3>
          <p className="mt-1 text-[13.5px] font-normal text-[#66718A] sm:text-[14px]">
            Submit your requirements and our team will contact you.
          </p>
        </div>

        {submissionResult?.success && (
          <div
            role="status"
            className={cn(
              'mb-5 flex items-start gap-3 rounded-xl border p-4 text-[13.5px]',
              submissionResult.mode === 'production'
                ? 'border-success/30 bg-success/10 text-[#10234B]'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            )}
          >
            {submissionResult.mode === 'production' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
            ) : (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            )}
            <div>
              <p className="font-medium">
                {submissionResult.mode === 'production'
                  ? 'Enquiry Submitted Successfully'
                  : 'Demo Mode — Validation Passed'}
              </p>
              <p className="mt-1 leading-relaxed">{submissionResult.message}</p>
              {submissionResult.referenceId && (
                <p className="mt-1 text-xs font-medium opacity-80">
                  Reference: {submissionResult.referenceId}
                </p>
              )}
            </div>
          </div>
        )}

        {submitError && (
          <div
            role="alert"
            className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[13.5px] text-red-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="font-medium">Submission Error</p>
              <p className="mt-0.5">{submitError}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          {/* Honeypot anti-spam field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website-field">Website</label>
            <input
              id="website-field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register('website')}
            />
          </div>

          <FormField
            label="Institution Name"
            htmlFor="institutionName"
            required
            error={errors.institutionName?.message}
          >
            <div className="relative">
              <Building2
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.6] text-[#66718A]"
                aria-hidden="true"
              />
              <input
                id="institutionName"
                type="text"
                placeholder="e.g. Sri Vidya Model Matriculation School"
                aria-invalid={Boolean(errors.institutionName)}
                className={cn(inputWithIconClass, errors.institutionName && 'border-red-500')}
                {...register('institutionName')}
              />
            </div>
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              label="Contact Person"
              htmlFor="contactPerson"
              required
              error={errors.contactPerson?.message}
            >
              <div className="relative">
                <User
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.6] text-[#66718A]"
                  aria-hidden="true"
                />
                <input
                  id="contactPerson"
                  type="text"
                  placeholder="Principal / Administrator Name"
                  aria-invalid={Boolean(errors.contactPerson)}
                  className={cn(inputWithIconClass, errors.contactPerson && 'border-red-500')}
                  {...register('contactPerson')}
                />
              </div>
            </FormField>

            <FormField
              label="Mobile Number"
              htmlFor="mobileNumber"
              required
              error={errors.mobileNumber?.message}
            >
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.6] text-[#66718A]"
                  aria-hidden="true"
                />
                <input
                  id="mobileNumber"
                  type="tel"
                  inputMode="tel"
                  placeholder="+91 10-digit mobile number"
                  aria-invalid={Boolean(errors.mobileNumber)}
                  className={cn(inputWithIconClass, errors.mobileNumber && 'border-red-500')}
                  {...register('mobileNumber')}
                />
              </div>
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              label="Email Address"
              htmlFor="emailAddress"
              required
              error={errors.emailAddress?.message}
            >
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.6] text-[#66718A]"
                  aria-hidden="true"
                />
                <input
                  id="emailAddress"
                  type="email"
                  inputMode="email"
                  placeholder="office@school.edu.in"
                  aria-invalid={Boolean(errors.emailAddress)}
                  className={cn(inputWithIconClass, errors.emailAddress && 'border-red-500')}
                  {...register('emailAddress')}
                />
              </div>
            </FormField>

            <FormField
              label="City / District"
              htmlFor="cityDistrict"
              required
              error={errors.cityDistrict?.message}
            >
              <div className="relative">
                <MapPin
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.6] text-[#66718A]"
                  aria-hidden="true"
                />
                <input
                  id="cityDistrict"
                  type="text"
                  placeholder="e.g. Erode, Tamil Nadu"
                  aria-invalid={Boolean(errors.cityDistrict)}
                  className={cn(inputWithIconClass, errors.cityDistrict && 'border-red-500')}
                  {...register('cityDistrict')}
                />
              </div>
            </FormField>
          </div>

          <FormField
            label="Apparel Requirements"
            htmlFor="apparelRequirements"
            required
            error={errors.apparelRequirements?.message}
          >
            <ApparelRequirementsDropdown
              value={selectedRequirements || []}
              onChange={(next) => setValue('apparelRequirements', next, { shouldValidate: true })}
              error={errors.apparelRequirements?.message}
            />
          </FormField>

          <FormField
            label="Approximate Student Strength"
            htmlFor="studentStrength"
            required
            error={errors.studentStrength?.message}
          >
            <StudentStrengthDropdown
              value={selectedStrength || ''}
              onChange={(next) => setValue('studentStrength', next, { shouldValidate: true })}
              error={errors.studentStrength?.message}
            />
          </FormField>

          <FormField
            label="Additional Information"
            htmlFor="additionalInformation"
            error={errors.additionalInformation?.message}
          >
            <div className="relative">
              <Pencil
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 stroke-[1.6] text-[#66718A]"
                aria-hidden="true"
              />
              <textarea
                id="additionalInformation"
                rows={3}
                placeholder="Share preferred colours, fabric requirements, or timeline..."
                className={cn(inputWithIconClass, 'min-h-[88px] resize-y py-2.5')}
                {...register('additionalInformation')}
              />
            </div>
          </FormField>

          <div className="pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#FFD522] px-6 py-3 text-[15px] font-medium text-[#09265A] shadow-[0_4px_14px_rgba(255,213,34,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFE047] hover:shadow-[0_8px_22px_rgba(255,213,34,0.4)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#09265A] focus-visible:ring-offset-2 sm:w-auto sm:min-w-[210px]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Submitting Request...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  <span>Submit Request</span>
                  <ArrowRight
                    className="h-4 w-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
