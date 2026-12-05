CREATE TABLE public.hacker_house_applications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
 company_name text NOT NULL CHECK (char_length(company_name) BETWEEN 1 AND 150),
 answers jsonb NOT NULL CHECK (jsonb_typeof(answers) = 'object' AND octet_length(answers::text) <= 50000),
 mailing_list_consent boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now(),
 CONSTRAINT hacker_house_one_application_per_account UNIQUE (user_id)
);
GRANT SELECT ON public.hacker_house_applications TO authenticated;
GRANT ALL ON public.hacker_house_applications TO service_role;
ALTER TABLE public.hacker_house_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Applicants and admins read Hacker House applications" ON public.hacker_house_applications FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE INDEX hacker_house_applications_created_at_idx ON public.hacker_house_applications(created_at DESC);
COMMENT ON TABLE public.hacker_house_applications IS 'Private residency applications. Writes are validated by authenticated TanStack server functions; not membership applications.';