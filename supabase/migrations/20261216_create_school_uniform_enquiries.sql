-- TeesZone School Uniform Quotation Enquiries
-- Migration: Create school_uniform_enquiries table with strict RLS (anonymous INSERT-only)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.school_uniform_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  institution_name TEXT NOT NULL,
  contact_person TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT NOT NULL,
  city_district TEXT NOT NULL,
  apparel_requirements TEXT[] NOT NULL,
  student_strength TEXT NOT NULL,
  additional_information TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.school_uniform_enquiries ENABLE ROW LEVEL SECURITY;

-- Minimum required permissions: revoke all from anon, grant INSERT only
REVOKE ALL ON TABLE public.school_uniform_enquiries FROM anon;
REVOKE ALL ON TABLE public.school_uniform_enquiries FROM authenticated;
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT ON TABLE public.school_uniform_enquiries TO anon;

-- Anonymous INSERT-only policy for public quotation submissions
DROP POLICY IF EXISTS "Allow anonymous quotation insert" ON public.school_uniform_enquiries;
CREATE POLICY "Allow anonymous quotation insert"
  ON public.school_uniform_enquiries
  FOR INSERT
  TO anon
  WITH CHECK (
    status = 'new'
    AND char_length(trim(institution_name)) >= 2
    AND char_length(trim(contact_person)) >= 2
    AND char_length(trim(mobile_number)) >= 10
    AND char_length(trim(email)) >= 5
    AND char_length(trim(city_district)) >= 2
    AND array_length(apparel_requirements, 1) >= 1
    AND char_length(trim(student_strength)) >= 1
  );

-- Optional index for admin sorting by newest enquiries
CREATE INDEX IF NOT EXISTS idx_school_uniform_enquiries_created_at
  ON public.school_uniform_enquiries (created_at DESC);
