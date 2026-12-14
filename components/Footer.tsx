import Link from "next/link";

const legal = [
  ["disclosure", "Disclosure"],
  ["about", "About"],
  ["contact", "Contact"],
  ["privacy", "Privacy Policy"],
  ["terms", "Terms of Use"],
  ["editorial", "Editorial Policy"],
] as const;

export function Footer() {
  return (
    <footer className="mt-20 border-t border-edge bg-white">
      <div className="mx-auto max-w-5xl px-5 py-10">
        <nav className="flex justify-center gap-6 text-sm text-navy" aria-label="Footer">
          <Link href="/" className="hover:text-brand">Browse all</Link>
          <Link href="/blog" className="hover:text-brand">Articles</Link>
        </nav>
        <div className="mt-6 border-t border-edge pt-6 text-xs leading-relaxed text-muted">
          <p>&copy; {new Date().getFullYear()} LoanLens. Add your company name and registration details here.</p>
          <p className="mt-3 italic">
            LoanLens is an independent information site. We are not a lender or a bank, we do not process loan
            applications and we cannot guarantee approval. Rates and terms are indicative and set by each lender, so
            confirm them with the lender before you borrow. We may earn a commission when you click through to a
            lender. Only borrow what you can afford to repay.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {legal.map(([slug, label]) => (
              <li key={slug}><Link href={`/legal/${slug}`} className="hover:text-navy">{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
