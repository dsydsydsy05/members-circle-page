CREATE TABLE public.dali_applications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
 company_name text NOT NULL CHECK (char_length(company_name) BETWEEN 1 AND 150),
 answers jsonb NOT NULL CHECK (jsonb_typeof(answers) = 'object' AND octet_length(answers::text) <= 50000),
 mailing_list_consent boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now(),
 CONSTRAINT dali_one_application_per_account UNIQUE (user_id)
);
GRANT SELECT ON public.dali_applications TO authenticated;
GRANT ALL ON public.dali_applications TO service_role;
ALTER TABLE public.dali_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Applicants and admins read Dali applications" ON public.dali_applications FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE INDEX dali_applications_created_at_idx ON public.dali_applications(created_at DESC);
COMMENT ON TABLE public.dali_applications IS 'Private Dali residency applications, including sensitive travel and health answers. Authenticated validated server-only writes; owner/admin reads.';