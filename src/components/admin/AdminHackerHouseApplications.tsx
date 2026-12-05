import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HACKER_HOUSE_SECTIONS } from "@/lib/hacker-house-application";
import { listHackerHouseApplications } from "@/lib/hacker-house.functions";

export function AdminHackerHouseApplications() {
  const [page, setPage] = useState(0);
  const list = useServerFn(listHackerHouseApplications);
  const query = useQuery({ queryKey: ["admin-hacker-house-applications", page], queryFn: () => list({ data: { page } }), refetchInterval: 30_000 });
  return <section className="space-y-6">
    <header><h2 className="font-display text-2xl">Hacker House applications</h2><p className="mt-2 text-sm text-muted-foreground">{query.data ? `${query.data.total} submitted` : "Class of 2027"}</p></header>
    {query.isPending ? <p role="status">Loading applications…</p> : query.isError ? <div role="alert"><p>Applications could not be loaded.</p><Button variant="outline" onClick={() => query.refetch()}>Try again</Button></div> : !query.data.applications.length ? <p>No applications yet.</p> : <div className="divide-y divide-border">{query.data.applications.map((application) => <details key={application.id} className="py-5">
      <summary className="cursor-pointer break-words font-medium">{application.full_name} · {application.company_name}<span className="mt-1 block text-sm text-muted-foreground">{application.email} · {new Date(application.created_at).toLocaleDateString()}</span></summary>
      <div className="mt-6 space-y-8">{HACKER_HOUSE_SECTIONS.map((section) => <section key={section.title}><h3 className="font-semibold">{section.title}</h3><dl className="mt-3 space-y-4">{section.fields.map((field) => { const answer = application.answers[field.id]; return <div key={field.id}><dt className="text-sm text-muted-foreground">{field.number}. {field.label}</dt><dd className="mt-1 whitespace-pre-wrap break-words text-sm">{Array.isArray(answer) ? answer.join(", ") || "—" : typeof answer === "boolean" ? answer ? "Yes" : "No" : answer || "—"}</dd></div>; })}</dl></section>)}</div>
    </details>)}</div>}
    <div className="flex items-center justify-between gap-4"><Button variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}><ArrowLeft /> Previous</Button><span className="text-sm">Page {page + 1}</span><Button variant="outline" disabled={!query.data || (page + 1) * 25 >= query.data.total} onClick={() => setPage(page + 1)}>Next <ArrowRight /></Button></div>
  </section>;
}