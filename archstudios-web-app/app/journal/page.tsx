import Link from "next/link";
import { journals } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Picture } from "@/components/picture";
export const metadata = pageMetadata(
  "The journal",
  "Notes on architecture, interiors, landscapes and the details that make spaces feel right.",
  "/journal",
);
export default function JournalPage() {
  return (
    <>
      <div className="page-heading page-gutter">
        <p className="eyebrow">The journal / Notes from the studio</p>
        <h1>Notes from the studio.</h1>
        <p className="page-lead">
          Ideas, observations and a closer look at the way we think about
          spaces.
        </p>
      </div>
      <section className="content-section page-gutter">
        <div className="journal-grid">
          {journals.map((post) => (
            <article className="journal-card" key={post.slug}>
              <Link href={`/journal/${post.slug}`} className="journal-image">
                <Picture id={post.image} alt={post.title} />
              </Link>
              <div className="journal-meta eyebrow">
                <span>{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h3>
                <Link href={`/journal/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
