import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/use-auth";
import { S27_PROGRAMS } from "@/lib/s27-programs";
import { useCountdown } from "./use-countdown";
import { validateApplicationSection, type HackerHouseAnswers } from "@/lib/hacker-house-application";
import { emptyDaliAnswers, DALI_SECTIONS, daliApplicationSchema } from "@/lib/dali-application";
import { AnswerField } from "./HackerHouseApplication";
import { getMyDaliApplication, submitDaliApplication, type SavedDaliApplication } from "@/lib/dali.functions";

function SubmittedApplication({ application }: { application: SavedDaliApplication }) {
  return <div className="hh-submitted" role="status">
    <Check size={32} aria-hidden="true" /><h3>Thanks for applying to The Room Dali Hacker House! 🏔</h3>
    <p>We review applications on a rolling basis until June 15. If there's a fit, we'll reach out to set up a short intro call. In the meantime, check what you need to enter China so you're ready to go. Follow The Room on <a href="https://www.instagram.com/theroomcommunityofficial" target="_blank" rel="noopener noreferrer">[Instagram]</a> / [LinkedIn].</p>
    <p className="hh-field-help">{application.full_name} · {application.company_name} · {new Date(application.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
    <details className="hh-saved-answers"><summary>Your application</summary>{DALI_SECTIONS.map((section) => <section key={section.title}><h4>{section.title}</h4><dl>{section.fields.map((field) => { const answer = application.answers[field.id]; return <div key={field.id}><dt>{field.number}. {field.label}</dt><dd>{Array.isArray(answer) ? answer.join(", ") || "—" : typeof answer === "boolean" ? answer ? "Yes" : "No" : answer || "—"}</dd></div>; })}</dl></section>)}</details>
  </div>;
}

export function DaliApplication() {
  const { isSignedIn, userId, loading } = useAuth();
  const countdown = useCountdown(S27_PROGRAMS.dali.opensAt);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<HackerHouseAnswers>(emptyDaliAnswers);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const submit = useServerFn(submitDaliApplication);
  const getMine = useServerFn(getMyDaliApplication);
  const saved = useQuery({ queryKey: ["dali-application", userId], queryFn: () => getMine(), enabled: isSignedIn && countdown?.reached === true });
  const section = DALI_SECTIONS[step];
  const focusError = (nextErrors: Record<string, string>) => {
    const first = Object.keys(nextErrors)[0];
    if (!first) return;
    window.requestAnimationFrame(() => { const element = document.getElementById(`hh-answer-${first}`); element?.scrollIntoView({ block: "center", behavior: "instant" }); if (element instanceof HTMLFieldSetElement) element.querySelector("input")?.focus({ preventScroll: true }); else element?.focus({ preventScroll: true }); });
  };
  const move = (next: number) => {
    setStep(next); setErrors({}); setSubmitError("");
    window.requestAnimationFrame(() => document.getElementById("hh-form-title")?.scrollIntoView({ block: "start", behavior: "instant" }));
  };
  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!section || busy) return;
    const nextErrors = validateApplicationSection(section, answers);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { focusError(nextErrors); return; }
    if (step < DALI_SECTIONS.length - 1) { move(step + 1); return; }
    const result = daliApplicationSchema.safeParse(answers);
    if (!result.success) {
      const allErrors = Object.fromEntries(result.error.issues.map((issue) => [String(issue.path[0]), issue.message]));
      const invalidStep = DALI_SECTIONS.findIndex((item) => item.fields.some((field) => allErrors[field.id]));
      setStep(Math.max(0, invalidStep)); setErrors(allErrors); focusError(allErrors); return;
    }
    setBusy(true); setSubmitError("");
    try { const application = await submit({ data: result.data }); saved.refetch(); setSubmitted(application); window.requestAnimationFrame(() => document.getElementById("dali-application")?.scrollIntoView({ block: "start", behavior: "instant" })); }
    catch (error) { setSubmitError(error instanceof Error ? error.message : "Your application could not be saved. Please try again."); }
    finally { setBusy(false); }
  };
  const [submitted, setSubmitted] = useState<SavedDaliApplication | null>(null);
  useEffect(() => { setAnswers(emptyDaliAnswers()); setStep(0); setErrors({}); setSubmitError(""); setSubmitted(null); }, [userId]);
  const application = saved.data ?? submitted;
  return <section id="dali-application" className="hh-application hh-content" aria-labelledby="dali-application-title">
    <header className="hh-application-header"><span className="hh-item-index">DALI / JULY 1–15, 2027</span><h2 id="dali-application-title">Apply to The Room Dali Hacker House</h2><p>Apply to The Room Dali Hacker House, July 1–15, 2027. We're picking 10 founders from around the world to live and work together in Dali. Be specific and keep it short. This takes about 15–20 minutes. Deadline: June 15, 2027.</p></header>
    {loading || (isSignedIn && countdown?.reached && saved.isPending) ? <p role="status"><Loader2 className="hh-loading" aria-hidden="true" /> Loading…</p> : !countdown?.reached ? <p>Applications open February 1, 2027.</p> : !isSignedIn ? <div className="hh-sign-in"><Button asChild className="hh-apply-button" size="lg"><Link to="/auth" search={{ mode: "signup", next: "/dali" }}>Create account to apply <ArrowRight aria-hidden="true" /></Link></Button><Button asChild variant="link"><Link to="/auth" search={{ mode: "signin", next: "/dali" }}>Sign in</Link></Button></div> : saved.isError ? <div role="alert"><p>Your application could not be loaded.</p><Button variant="outline" onClick={() => saved.refetch()}>Try again</Button></div> : application ? <SubmittedApplication application={application} /> : section ? <form noValidate onSubmit={handleSubmit}>
      <nav className="hh-form-steps" aria-label="Application sections">{DALI_SECTIONS.map((item, index) => <Button key={item.title} type="button" variant="ghost" disabled={index > step || busy} aria-current={index === step ? "step" : undefined} onClick={() => move(index)}><span>{index < step ? <Check size={14} aria-hidden="true" /> : String(index + 1).padStart(2, "0")}</span>{item.title}</Button>)}</nav>
      <div className="hh-form-section"><div className="hh-form-section-heading"><h3 id="hh-form-title">Section {step + 1}: {section.title}</h3><span>* = required</span></div>
        {section.fields.map((field) => <AnswerField key={field.id} field={field} value={answers[field.id]} error={errors[field.id]} onChange={(value) => { setAnswers((current) => ({ ...current, [field.id]: value })); setErrors((current) => { const next = { ...current }; delete next[field.id]; return next; }); }} />)}
        {step === DALI_SECTIONS.length - 1 ? <details className="hh-review"><summary>Review your answers</summary>{DALI_SECTIONS.slice(0, -1).map((item, index) => <section key={item.title}><h4>{item.title}<Button type="button" variant="link" size="sm" disabled={busy} onClick={() => move(index)}>Edit</Button></h4><dl>{item.fields.map((field) => <div key={field.id}><dt>{field.number}. {field.label}</dt><dd>{Array.isArray(answers[field.id]) ? (answers[field.id] as string[]).join(", ") || "—" : String(answers[field.id] || "—")}</dd></div>)}</dl></section>)}</details> : null}
      </div>
      {submitError ? <p className="hh-field-error" role="alert">{submitError}</p> : null}
      <div className="hh-form-actions"><Button type="button" variant="ghost" disabled={step === 0 || busy} onClick={() => move(step - 1)}><ArrowLeft aria-hidden="true" /> Back</Button><span>{step + 1} / {DALI_SECTIONS.length}</span><Button type="submit" className="hh-apply-button" disabled={busy}>{busy ? <Loader2 className="hh-loading" aria-hidden="true" /> : null}{step === DALI_SECTIONS.length - 1 ? "Submit Application" : "Continue"}{!busy ? <ArrowRight aria-hidden="true" /> : null}</Button></div>
    </form> : null}
  </section>;
}