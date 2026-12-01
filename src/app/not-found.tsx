import Link from "next/link";

export default function NotFound() {
  return (
    <main className="gutter section-y flex flex-1 flex-col items-center justify-center text-center">
      <p className="eyebrow text-muted">Error 404</p>
      <h1 className="mt-4 text-3xl display md:text-5xl">This page could not be found</h1>
      <p className="mt-6 max-w-sm text-muted">
        The piece you are looking for may have moved or is no longer available.
      </p>
      <Link href="/" className="btn btn-primary mt-10 w-full sm:w-auto">Return Home</Link>
    </main>
  );
}
