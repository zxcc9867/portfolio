import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found shell">
      <p className="eyebrow">404 / Not Found</p>
      <h1>Requested page was not found.</h1>
      <Link className="button button-primary" href="/ja">Return to portfolio</Link>
    </main>
  );
}
