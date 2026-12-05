import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/lib/use-auth";
import { S27_PROGRAMS } from "@/lib/s27-programs";
import { useCountdown } from "./use-countdown";
import {
  emptyHackerHouseAnswers, HACKER_HOUSE_SECTIONS, hackerHouseApplicationSchema,
  validateApplicationSection, type ApplicationField, type ApplicationValue, type HackerHouseAnswers,
} from "@/lib/hacker-house-application";
import { getMyHackerHouseApplication, submitHackerHouseApplication, type SavedHackerHouseApplication } from "@/lib/hacker-house.functions";

export function AnswerField({ field, value, error, onChange }: { field: ApplicationField; value: ApplicationValue | undefined; error?: string | undefined; onChange: (value: ApplicationValue) => void }) {
  const id = `hh-answer-${field.id}`;
  const label = <>{field.number}. {field.label}{field.required ? <span aria-hidden="true"> *</span> : null}</>;
  const text = typeof value === "string" ? value : "";
  const grouped = field.type === "multi" || field.type === "choice";
  const content = <>
    {field.helper ? <p className="hh-field-help" id={`${id}-help`}>{field.helper}</p> : null}
    {grouped ? <div className="hh-choice-list">{field.options?.map((option, index) => <label key={option} htmlFor={`${id}-${index}`}><input
      id={`${id}-${index}`} type={field.type === "multi" ? "checkbox" : "radio"} name={field.id} value={option}
      checked={field.type === "multi" ? Array.isArray(value) && value.includes(option) : value === option}
      aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}
      onChange={(event) => onChange(field.type === "multi" ? event.target.checked ? [...(Array.isArray(value) ? value : []), option] : (Array.isArray(value) ? value : []).filter((item) => item !== option) : option)}
    /><span>{option}</span></label>)}</div> : field.type === "confirm" ? <label className="hh-confirm-label" htmlFor={id}><input id={id} type="checkbox" checked={value === true} aria-required={field.required} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} onChange={(event) => onChange(event.target.checked)} /><span>{label}</span></label> : field.type === "textarea" ? <Textarea id={id} value={text} maxLength={field.max} rows={4} aria-required={field.required} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : field.helper ? `${id}-help` : undefined} onChange={(event) => onChange(event.target.value)} /> : <Input id={id} type={field.type === "phone" ? "tel" : field.type} value={text} maxLength={field.max} aria-required={field.required} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : field.helper ? `${id}-help` : undefined} autoComplete={field.id === "full_name" ? "name" : field.type === "email" ? "email" : field.type === "phone" ? "tel" : "off"} onChange={(event) => onChange(event.target.value)} />}
    {field.max && field.type === "textarea" ? <span className="hh-character-count">{text.length} / {field.max}</span> : null}
    {error ? <p id={`${id}-error`} className="hh-field-error" role="alert">{error}</p> : null}
  </>;
  return grouped ? <fieldset id={id} className={`hh-field ${error ? "hh-field--invalid" : ""}`}><legend>{label}</legend>{content}</fieldset> : <div className={`hh-field ${error ? "hh-field--invalid" : ""}`}>{field.type !== "confirm" ? <label htmlFor={id}>{label}</label> : null}{content}</div>;
}

function SubmittedApplication({ application }: { application: SavedHackerHouseApplication }) {
  return <div className="hh-submitted" role="status">
    <Check size={32} aria-hidden="true" /><h3>You're in the pile, and we read every one. 🙌</h3>
    <p>We review applications on a rolling basis. If there's a fit, we'll reach out to schedule an intro call. In the meantime, follow The Room on <a href="https://www.instagram.com/theroomcommunityofficial" target="_blank" rel="noopener noreferrer">[Instagram]</a> / [LinkedIn].</p>
    <p className="hh-field-help">{application.full_name} · {application.company_name} · {new Date(application.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
    <details className="hh-saved-answers"><summary>Your application</summary>{HACKER_HOUSE_SECTIONS.map((section) => <section key={section.title}><h4>{section.title}</h4><dl>{section.fields.map((field) => { const answer = application.answers[field.id]; return <div key={field.id}><dt>{field.number}. {field.label}</dt><dd>{Array.isArray(answer) ? answer.join(", ") || "—" : typeof answer === "boolean" ? answer ? "Yes" : "No" : answer || "—"}</dd></div>; })}</dl></section>)}</details>
  </div>;
}

export function HackerHouseApplication() {
  const { isSignedIn, userId, loading } = useAuth();
  const countdown = useCountdown(S27_PROGRAMS.hackerHouse.opensAt);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<HackerHouseAnswers>(emptyHackerHouseAnswers);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const submit = useServerFn(submitHackerHouseApplication);
  const getMine = useServerFn(getMyHackerHouseApplication);
  const saved = useQuery({ queryKey: ["hacker-house-application", userId], queryFn: () => getMine(), enabled: isSignedIn });
  const section = HACKER_HOUSE_SECTIONS[step];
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
    if (step < HACKER_HOUSE_SECTIONS.length - 1) { move(step + 1); return; }
    const result = hackerHouseApplicationSchema.safeParse(answers);
    if (!result.success) {
      const allErrors = Object.fromEntries(result.error.issues.map((issue) => [String(issue.path[0]), issue.message]));
      const invalidStep = HACKER_HOUSE_SECTIONS.findIndex((item) => item.fields.some((field) => allErrors[field.id]));
      setStep(Math.max(0, invalidStep)); setErrors(allErrors); focusError(allErrors); return;
    }
    setBusy(true); setSubmitError("");
    try { const application = await submit({ data: result.data }); saved.refetch(); setSubmitted(application); window.requestAnimationFrame(() => document.getElementById("hh-application")?.scrollIntoView({ block: "start", behavior: "instant" })); }
    catch (error) { setSubmitError(error instanceof Error ? error.message : "Your application could not be saved. Please try again."); }
    finally { setBusy(false); }
  };
  const [submitted, setSubmitted] = useState<SavedHackerHouseApplication | null>(null);
  useEffect(() => { setAnswers(emptyHackerHouseAnswers()); setStep(0); setErrors({}); setSubmitError(""); setSubmitted(null); }, [userId]);
  const application = saved.data ?? submitted;
  return <section id="hh-application" className="hh-application hh-content" aria-labelledby="hh-application-title">
    <header className="hh-application-header"><span className="hh-item-index">CLASS OF 2027 / APPLICATION</span><h2 id="hh-application-title">Apply to The Room Hacker House</h2><p>Apply to The Room Hacker House, Class of 2027. We're picking 7–9 founders to live and build together for one year. Be yourself, be specific, and keep it short. This takes about 20–30 minutes.</p></header>
    {loading || (isSignedIn && saved.isPending) ? <p role="status"><Loader2 className="hh-loading" aria-hidden="true" /> Loading…</p> : !countdown?.reached ? <p>Applications open December 1, 2026.</p> : !isSignedIn ? <div className="hh-sign-in"><Button asChild className="hh-apply-button" size="lg"><Link to="/auth" search={{ mode: "signup", next: "/hacker-house" }}>Create account to apply <ArrowRight aria-hidden="true" /></Link></Button><Button asChild variant="link"><Link to="/auth" search={{ mode: "signin", next: "/hacker-house" }}>Sign in</Link></Button></div> : saved.isError ? <div role="alert"><p>Your application could not be loaded.</p><Button variant="outline" onClick={() => saved.refetch()}>Try again</Button></div> : application ? <SubmittedApplication application={application} /> : section ? <form noValidate onSubmit={handleSubmit}>
      <nav className="hh-form-steps" aria-label="Application sections">{HACKER_HOUSE_SECTIONS.map((item, index) => <Button key={item.title} type="button" variant="ghost" disabled={index > step || busy} aria-current={index === step ? "step" : undefined} onClick={() => move(index)}><span>{index < step ? <Check size={14} aria-hidden="true" /> : String(index + 1).padStart(2, "0")}</span>{item.title}</Button>)}</nav>
      <div className="hh-form-section"><div className="hh-form-section-heading"><h3 id="hh-form-title">Section {step + 1}: {section.title}</h3><span>* = required</span></div>
        {section.fields.map((field) => <AnswerField key={field.id} field={field} value={answers[field.id]} error={errors[field.id]} onChange={(value) => { setAnswers((current) => ({ ...current, [field.id]: value })); setErrors((current) => { const next = { ...current }; delete next[field.id]; return next; }); }} />)}
        {step === HACKER_HOUSE_SECTIONS.length - 1 ? <details className="hh-review"><summary>Review your answers</summary>{HACKER_HOUSE_SECTIONS.slice(0, -1).map((item, index) => <section key={item.title}><h4>{item.title}<Button type="button" variant="link" size="sm" disabled={busy} onClick={() => move(index)}>Edit</Button></h4><dl>{item.fields.map((field) => <div key={field.id}><dt>{field.number}. {field.label}</dt><dd>{Array.isArray(answers[field.id]) ? (answers[field.id] as string[]).join(", ") || "—" : String(answers[field.id] || "—")}</dd></div>)}</dl></section>)}</details> : null}
      </div>
      {submitError ? <p className="hh-field-error" role="alert">{submitError}</p> : null}
      <div className="hh-form-actions"><Button type="button" variant="ghost" disabled={step === 0 || busy} onClick={() => move(step - 1)}><ArrowLeft aria-hidden="true" /> Back</Button><span>{step + 1} / {HACKER_HOUSE_SECTIONS.length}</span><Button type="submit" className="hh-apply-button" disabled={busy}>{busy ? <Loader2 className="hh-loading" aria-hidden="true" /> : null}{step === HACKER_HOUSE_SECTIONS.length - 1 ? "Submit Application" : "Continue"}{!busy ? <ArrowRight aria-hidden="true" /> : null}</Button></div>
    </form> : null}
  </section>;
}