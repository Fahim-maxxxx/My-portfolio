import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-6">
      <div className="raised max-w-[460px] p-9 text-center">
        <h1 className="mb-3 text-[32px]">Page not found</h1>
        <p className="mb-6 text-[var(--mu)]">
          That address does not exist on this site.
        </p>
        <Link href="/" className="neu-btn neu-btn-primary">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
