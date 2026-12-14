import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { trackEvent } from '../../lib/analytics';
import { cn } from '../../lib/utils';
import {
  APPAREL_REQUIREMENT_OPTIONS,
  STUDENT_STRENGTH_OPTIONS,
  enquirySchema,
  type EnquirySchemaInput,
} from '../../lib/validation';
import { submitSchoolEnquiry } from '../../services/enquiryService';
import type { EnquirySubmissionResult } from '../../types/enquiry';
import { Button } from '../ui/Button';
import { FormField } from './FormField';

const inputBaseClass =
  'w-full rounded-lg border border-border bg-background/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/15 min-h-[44px]';

export function SchoolEnquiryForm() {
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

  const toggleRequirement = (option: string) => {
    const current = selectedRequirements || [];
    const next = current.includes(option)
      ? current.filter((item) => item !== option)
      : [...current, option];
    setValue('apparelRequirements', next, { shouldValidate: true });
  };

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
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-7">
      <div className="mb-5">
        <h3 className="text-xl font-extrabold text-primary sm:text-2xl">
          Request a School Uniform Quotation
        </h3>
        <p className="mt-1 text-sm text-ink-muted">
          Submit your requirements and our team will contact you.
        </p>
      </div>

      {submissionResult?.success && (
        <div
          role="status"
          className={cn(
            'mb-5 flex items-start gap-3 rounded-xl border p-4 text-sm',
            submissionResult.mode === 'production'
              ? 'border-success/30 bg-success/10 text-ink'
              : 'border-amber-300 bg-amber-50 text-amber-950'
          )}
        >
          {submissionResult.mode === 'production' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
          ) : (
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          )}
          <div>
            <p className="font-semibold">
              {submissionResult.mode === 'production'
                ? 'Enquiry Submitted Successfully'
                : 'Demo Mode — Validation Passed'}
            </p>
            <p className="mt-1 leading-relaxed">{submissionResult.message}</p>
            {submissionResult.referenceId && (
              <p className="mt-1 text-xs font-semibold opacity-80">
                Reference: {submissionResult.referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Submission Error</p>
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
          <input
            id="institutionName"
            type="text"
            placeholder="e.g., Sri Vidya Mandir Matriculation School"
            aria-invalid={Boolean(errors.institutionName)}
            className={cn(inputBaseClass, errors.institutionName && 'border-red-500')}
            {...register('institutionName')}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            label="Contact Person"
            htmlFor="contactPerson"
            required
            error={errors.contactPerson?.message}
          >
            <input
              id="contactPerson"
              type="text"
              placeholder="Principal / Administrator Name"
              aria-invalid={Boolean(errors.contactPerson)}
              className={cn(inputBaseClass, errors.contactPerson && 'border-red-500')}
              {...register('contactPerson')}
            />
          </FormField>

          <FormField
            label="Mobile Number"
            htmlFor="mobileNumber"
            required
            error={errors.mobileNumber?.message}
          >
            <input
              id="mobileNumber"
              type="tel"
              inputMode="tel"
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(errors.mobileNumber)}
              className={cn(inputBaseClass, errors.mobileNumber && 'border-red-500')}
              {...register('mobileNumber')}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            label="Email Address"
            htmlFor="emailAddress"
            required
            error={errors.emailAddress?.message}
          >
            <input
              id="emailAddress"
              type="email"
              inputMode="email"
              placeholder="office@school.edu.in"
              aria-invalid={Boolean(errors.emailAddress)}
              className={cn(inputBaseClass, errors.emailAddress && 'border-red-500')}
              {...register('emailAddress')}
            />
          </FormField>

          <FormField
            label="City / District"
            htmlFor="cityDistrict"
            required
            error={errors.cityDistrict?.message}
          >
            <input
              id="cityDistrict"
              type="text"
              placeholder="e.g., Erode, Tamil Nadu"
              aria-invalid={Boolean(errors.cityDistrict)}
              className={cn(inputBaseClass, errors.cityDistrict && 'border-red-500')}
              {...register('cityDistrict')}
            />
          </FormField>
        </div>

        <fieldset className="space-y-2">
          <legend className="text-xs font-semibold text-primary sm:text-[13px]">
            Apparel Requirements{' '}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {APPAREL_REQUIREMENT_OPTIONS.map((option) => {
              const checked = selectedRequirements?.includes(option) ?? false;
              return (
                <label
                  key={option}
                  className={cn(
                    'flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:text-[13px]',
                    checked
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border bg-background/40 text-ink hover:border-primary/30'
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleRequirement(option)}
                    className="h-4 w-4 rounded border-border text-primary accent-primary focus:ring-primary"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
          {errors.apparelRequirements?.message && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {errors.apparelRequirements.message}
            </p>
          )}
        </fieldset>

        <FormField
          label="Approximate Student Strength"
          htmlFor="studentStrength"
          required
          error={errors.studentStrength?.message}
        >
          <select
            id="studentStrength"
            aria-invalid={Boolean(errors.studentStrength)}
            className={cn(inputBaseClass, errors.studentStrength && 'border-red-500')}
            {...register('studentStrength')}
          >
            <option value="">Select approximate student strength</option>
            {STUDENT_STRENGTH_OPTIONS.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Additional Information"
          htmlFor="additionalInformation"
          error={errors.additionalInformation?.message}
        >
          <textarea
            id="additionalInformation"
            rows={3}
            placeholder="Share preferred colours, fabric requirements, or timeline..."
            className={cn(inputBaseClass, 'min-h-[88px] resize-y py-2.5')}
            {...register('additionalInformation')}
          />
        </FormField>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full tracking-wide"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>SUBMITTING ENQUIRY...</span>
            </>
          ) : (
            <span>SEND MY ENQUIRY</span>
          )}
        </Button>
      </form>
    </div>
  );
}
