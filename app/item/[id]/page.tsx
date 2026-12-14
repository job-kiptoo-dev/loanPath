import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLoan, loans } from "@/data/loans";
import { CategoryTag, LoanCard } from "@/components/LoanCard";
import { amountLabel, aprLabel, formatDate, termLabel } from "@/lib/format";
import { guidance } from "@/lib/copy";
import { posts } from "@/lib/posts";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return loans.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loan = getLoan((await params).id);
  return loan ? { title: loan.name, description: loan.summary } : {};
}

export default async function LoanPage({ params }: Props) {
  const loan = getLoan((await params).id);
  if (!loan) notFound();

  const g = guidance(loan);
  const similar = loans.filter((l) => l.category === loan.category && l.id !== loan.id).slice(0, 3);
  const host = new URL(loan.applyUrl).hostname.replace(/^www\./, "");
  const go = `/go?item_id=${loan.id}`;

  return (
    <div className="mx-auto max-w-3xl px-5 pb-6 pt-8">
      <Link href="/" className="text-sm text-muted hover:text-ink">&larr; Back</Link>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed">{loan.summary}</p>
      <p className="mt-3 border-t border-edge pt-3 text-xs text-muted">
        Last checked on {formatDate(loan.lastChecked)}. We may earn a commission when you click through.
      </p>

      {!loan.verified && (
        <p role="note" className="mt-4 rounded-lg border border-warn-edge bg-warn-bg px-4 py-3 text-sm text-warn-fg">
          Sample data. Confirm the current rate, limits and terms with the lender before you rely on them.
        </p>
      )}

      <section aria-label="Representative rate" className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-navy to-brand px-5 py-4 text-white">
        <dl className="flex items-center gap-5">
          <div>
            <dt className="text-[11px] uppercase tracking-wide text-white/75">Representative APR</dt>
            <dd className="font-display text-2xl font-extrabold">{aprLabel(loan)}</dd>
          </div>
          <div className="border-l border-white/25 pl-5">
            <dt className="text-[11px] uppercase tracking-wide text-white/75">Amount</dt>
            <dd className="text-sm font-bold">{amountLabel(loan)}</dd>
          </div>
        </dl>
        <a href={go} target="_blank" rel="sponsored noopener noreferrer" className="rounded-md bg-white px-5 py-2.5 text-sm font-bold text-navy hover:bg-page">
          Check eligibility &rarr;
        </a>
      </section>
      <p className="mt-2 text-xs text-muted">No obligation to apply. You will be taken to <strong className="text-ink/70">{host}</strong>.</p>

      <div className="mt-6"><CategoryTag category={loan.category} /></div>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{loan.name}</h1>
      <p className="mt-1 text-sm text-muted">{loan.lender}</p>

      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["APR", aprLabel(loan)],
          ["Loan amount", amountLabel(loan, true)],
          ["Term", termLabel(loan)],
          ["Decision time", loan.decision],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-edge bg-white p-3.5">
            <dt className="text-[10px] font-semibold uppercase tracking-wide text-muted">{k}</dt>
            <dd className="mt-1 text-sm font-bold text-navy">{v}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-6 rounded-xl border border-edge bg-verdict p-5">
        <h2 className="font-display text-sm font-bold text-navy">Our verdict</h2>
        <p className="mt-2 text-sm leading-relaxed">{g.verdict}</p>
      </section>

      <section className="mt-4 rounded-xl border border-edge bg-white p-5">
        <h2 className="font-display text-sm font-bold text-navy">Best for</h2>
        <p className="mt-2 text-sm leading-relaxed">{g.bestFor}</p>
      </section>

      <section className="mt-4 rounded-xl border border-warn-edge bg-warn-bg p-5">
        <h2 className="font-display text-sm font-bold text-warn-fg">Watch out</h2>
        <p className="mt-2 text-sm leading-relaxed text-warn-fg">{g.watchOut}</p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-lg font-bold text-navy">Our analysis</h2>
        <div className="mt-3 max-w-prose space-y-4 text-sm leading-7">
          {g.analysis.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-display text-sm font-bold text-navy">Requirements</h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {loan.requirements.map((r) => (
            <li key={r} className="rounded-md bg-tag-bg px-2.5 py-1 text-xs text-tag-fg">{r}</li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-6">
        <p className="max-w-xs text-xs text-muted">
          Rates shown are representative. Your actual rate may differ based on your circumstances.
        </p>
        <a href={go} target="_blank" rel="sponsored noopener noreferrer" className="rounded-md bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-soft">
          Check eligibility &rarr;
        </a>
        <p className="text-[11px] text-muted">You will be taken to <strong>{host}</strong></p>
      </div>

      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-lg font-bold text-navy">Similar options</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((l) => <LoanCard key={l.id} loan={l} />)}
          </div>
        </section>
      )}

      <section className="mt-12">
        <h2 className="font-display text-lg font-bold text-navy">Related articles</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-xl border border-edge bg-white p-5 hover:border-navy/30">
              <h3 className="font-display text-sm font-bold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
