import Link from "next/link";
import { notFound } from "next/navigation";
import { journals, media } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Picture } from "@/components/picture";
import { Icon } from "@/components/icon";
export const dynamicParams = false;
export function generateStaticParams() {
  return journals.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = journals.find((item) => item.slug === slug);
  return post
    ? pageMetadata(
        post.title,
        post.summary,
        `/journal/${post.slug}`,
        media[post.image].src,
      )
    : {};
}
export default async function JournalPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = journals.find((item) => item.slug === slug);
  if (!post) notFound();
  return (
    <article className="page-gutter">
      <div className="page-heading article-heading">
        <p className="eyebrow">
          {post.category} <span className="label-separator">/</span>{" "}
          {post.readTime}
        </p>
        <h1>{post.title}</h1>
        <p className="page-lead">{post.summary}</p>
      </div>
      <div className="article-cover">
        <Picture id={post.image} alt={post.title} priority sizes="100vw" />
      </div>
      <div className="article-body">
        {post.blocks.map((block, i) =>
          block.type === "list" ? (
            <ul key={i}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : block.type === "heading" ? (
            <h2 key={i}>{block.text}</h2>
          ) : block.type === "quote" ? (
            <blockquote key={i}>{block.text}</blockquote>
          ) : (
            <p key={i}>{block.text}</p>
          ),
        )}
        <Link href="/journal" className="text-link">
          Back to the journal <Icon name="arrow" size={17} />
        </Link>
      </div>
    </article>
  );
}
