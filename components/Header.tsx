import Link from "next/link";
import { LogoMark } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-navy" aria-label="LoanLens home">
          <LogoMark />
          <span className="hidden sm:inline">LoanLens</span>
        </Link>
        <div className="flex items-center gap-4">
          <form action="/" method="get" role="search" className="hidden sm:block">
            <label htmlFor="header-q" className="sr-only">Compare rates</label>
            <input
              id="header-q"
              name="q"
              type="search"
              placeholder="Compare rates…"
              className="h-9 w-56 rounded-lg border border-edge bg-page px-3 text-sm placeholder:text-muted"
            />
          </form>
          <Link href="/blog" className="text-sm text-navy hover:text-brand">Blog</Link>
        </div>
      </div>
    </header>
  );
}
