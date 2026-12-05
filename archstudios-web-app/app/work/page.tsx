import { Suspense } from "react";
import { WorkIndex } from "@/components/work-index";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Our work",
  "Explore 15 architecture, interior, landscape and hospitality projects by Arch Studios. Filter by discipline and save your favourites.",
  "/work",
);
export default function WorkPage() {
  return (
    <>
      <div className="page-heading page-gutter">
        <p className="eyebrow">The portfolio / 15 projects</p>
        <div className="page-heading-row">
          <h1>
            Work.<sup>15</sup>
          </h1>
          <p className="page-lead">
            A collection of places, possibilities and the stories behind them.
            Find what speaks to you.
          </p>
        </div>
      </div>
      <section
        className="content-section page-gutter"
        aria-label="Project portfolio"
      >
        <Suspense
          fallback={<p className="loading-state">Preparing the portfolio…</p>}
        >
          <WorkIndex />
        </Suspense>
      </section>
    </>
  );
}
