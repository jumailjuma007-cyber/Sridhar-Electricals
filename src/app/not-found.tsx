import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[var(--bg)] px-4 py-20 text-center text-[var(--fg)]">
      <h1 className="font-display text-4xl font-bold text-[var(--fg-strong)]">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[var(--muted)]">
        The page you requested could not be found. Return to Sridhar Electrical Professional Work Shop.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-2xl bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--dark-green)]"
      >
        Back to Home
      </Link>
    </main>
  );
}
