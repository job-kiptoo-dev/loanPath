import Link from "next/link";
import { loans, type Category } from "@/data/loans";
import { LoanCard } from "@/components/LoanCard";
import { categoryLabel } from "@/lib/format";
import { posts } from "@/lib/posts";

type Search = { q?: string; loan_type?: string };

const steps = [
  ["Define", "Pick the loan type you need"],
  ["Compare", "Read published rates side by side"],
  ["Decide", "Choose the lender that fits you"],
  ["Apply", "Go directly to the lender"],
] as const;

// Extra words people search for, so "car loan" finds auto loans and "house" finds home loans.
const keywords: Record<Category, string> = {
  personal: "personal salary cash unsecured",
  auto: "car vehicle auto",
  mortgage: "home house housing mortgage property",
};

const chips: [Category, string][] = [
  ["personal", "Personal loans"],
  ["mortgage", "Home loans"],
  ["auto", "Auto loans"],
];

export default async function Home({ searchParams }: { searchParams: Promise<Search> }) {
  const { q = "", loan_type = "" } = await searchParams;
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);

  const results = loans.filter((l) => {
    if (loan_type && l.category !== loan_type) return false;
    const blob = `${l.name} ${l.lender} ${categoryLabel[l.category]} ${keywords[l.category]} ${l.summary}`.toLowerCase();
    return words.every((w) => blob.includes(w));
  });
  const isFiltering = Boolean(q || loan_type);

  return (
    <>
      <section className="mx-auto max-w-5xl px-5 pb-12 pt-12">
        <div className="grid gap-10 md:grid-cols-[230px_1fr]">
          <ol aria-label="How it works" className="relative hidden space-y-6 md:block">
            {steps.map(([title, text]) => (
              <li key={title} className="flex gap-3">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-gold" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-navy">{title}</p>
                  <p className="mt-0.5 text-xs text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div>
            <div className="mb-4 h-1 w-10 rounded bg-gold" aria-hidden="true" />
            <h1 className="max-w-xl font-display text-4xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">
              Compare loans. Choose with confidence.
            </h1>
            <p className="mt-4 max-w-md text-muted">
              Published rates, limits and requirements from Kenyan lenders, side by side.
            </p>

            <form action="/" method="get" className="mt-7 flex max-w-xl items-center gap-2 rounded-xl border border-edge bg-white p-2 shadow-sm">
              {loan_type && <input type="hidden" name="loan_type" value={loan_type} />}
              <label htmlFor="q" className="sr-only">Search loans</label>
              <input
                id="q"
                name="q"
                defaultValue={q}
                placeholder="e.g. car loan, home loan, salary loan"
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm placeholder:text-muted focus:outline-none"
              />
              <button type="submit" className="rounded-lg bg-gold px-5 py-2.5 text-sm font-bold text-white hover:bg-gold-dark">
                Compare
              </button>
            </form>

            <nav aria-label="Loan type" className="mt-5 grid max-w-xl gap-3 sm:grid-cols-3">
              {chips.map(([value, label]) => {
                const active = loan_type === value;
                const href = active ? (q ? `/?q=${encodeURIComponent(q)}` : "/") : `/?loan_type=${value}${q ? `&q=${encodeURIComponent(q)}` : ""}#results`;
                return (
                  <Link
                    key={value}
                    href={href}
                    aria-current={active ? "true" : undefined}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm ${active ? "border-navy bg-navy text-white" : "border-edge bg-white text-ink hover:border-navy/40"}`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-gold" : "bg-gold/60"}`} aria-hidden="true" />
                      {label}
                    </span>
                    <span aria-hidden="true" className="text-muted">&rsaquo;</span>
                  </Link>
                );
              })}
            </nav>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
              <li>Independent comparison</li>
              <li>Free to use</li>
              <li>Dates shown on every review</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="results" className="mx-auto max-w-5xl scroll-mt-20 border-t border-edge px-5 pt-10">
        <h2 className="font-display text-lg font-bold text-navy">
          {isFiltering ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "Recently added"}
        </h2>

        {results.length === 0 ? (
          <div className="mt-5 rounded-xl border border-edge bg-white p-8 text-center">
            <p className="font-medium">No loans match your search.</p>
            <p className="mt-1 text-sm text-muted">Try different words, or clear the filters.</p>
            <Link href="/" className="mt-4 inline-block rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-soft">
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => <LoanCard key={l.id} loan={l} />)}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-5xl border-t border-edge px-5 pt-10 mt-14">
        <h2 className="font-display text-lg font-bold text-navy">Latest from the blog</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-xl border border-edge bg-white p-5 hover:border-navy/30">
              <h3 className="font-display text-sm font-bold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
