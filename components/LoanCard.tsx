import Link from "next/link";
import type { Loan } from "@/data/loans";
import { amountLabel, aprLabel, categoryLabel, termLabel } from "@/lib/format";

export function CategoryTag({ category }: { category: Loan["category"] }) {
  return (
    <span className="inline-block rounded bg-tag-bg px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-tag-fg">
      {categoryLabel[category]}
    </span>
  );
}

export function LoanCard({ loan }: { loan: Loan }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-edge bg-white shadow-sm">
      <div className="flex items-center justify-between bg-gradient-to-r from-navy to-brand px-4 py-2.5 text-white">
        <span className="text-xs text-white/80">APR</span>
        <span className="font-display text-lg font-extrabold">{aprLabel(loan)}</span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-sm font-bold leading-snug text-navy">
          <Link href={`/item/${loan.id}`} className="hover:text-brand">{loan.name}</Link>
        </h3>
        <div className="mt-1.5"><CategoryTag category={loan.category} /></div>

        <dl className="mt-4 space-y-2 text-[13px]">
          <div className="flex justify-between gap-4"><dt className="text-muted">Amount</dt><dd className="text-right font-semibold">{amountLabel(loan)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">Term</dt><dd className="text-right font-semibold">{termLabel(loan)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">Decision</dt><dd className="text-right font-semibold text-steel">{loan.decision}</dd></div>
        </dl>

        <div className="mt-auto pt-5">
          <Link
            href={`/item/${loan.id}`}
            className="block rounded-md bg-navy px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-navy-soft"
          >
            Read review &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
