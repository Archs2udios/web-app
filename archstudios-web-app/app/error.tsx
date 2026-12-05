"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="not-found page-gutter">
      <span className="eyebrow">Something interrupted this page</span>
      <h1>Let’s try that again.</h1>
      <p>
        The page could not be loaded. Your saved projects are still in your
        browser.
      </p>
      <div className="form-actions">
        <button className="button" onClick={reset}>
          Try again
        </button>
        <Link href="/" className="button secondary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
