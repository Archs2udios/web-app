import { Suspense } from "react";
import { ShortlistView } from "@/components/shortlist-view";
import { pageMetadata } from "@/lib/seo";
export const metadata = {
  ...pageMetadata(
    "Your shortlist",
    "Collect the spaces that inspire you and share them with Arch Studios.",
    "/shortlist",
  ),
  robots: { index: false, follow: true },
};
export default function ShortlistPage() {
  return (
    <>
      <div className="page-heading page-gutter">
        <p className="eyebrow">Collected by you</p>
        <h1>
          A little inspiration.
          <br />A place to begin.
        </h1>
        <p className="page-lead">
          Keep your favourite projects together, share them with someone, or
          bring them into our first conversation.
        </p>
      </div>
      <section className="content-section page-gutter">
        <Suspense
          fallback={<p className="loading-state">Opening your shortlist…</p>}
        >
          <ShortlistView />
        </Suspense>
      </section>
    </>
  );
}
