import Link from "next/link";
import { Icon } from "@/components/icon";
export default function NotFound() {
  return (
    <section className="not-found page-gutter">
      <span className="eyebrow">404 / A little off plan</span>
      <h1>
        A space yet
        <br />
        to be imagined.
      </h1>
      <p>We couldn’t find that page. There’s plenty more to explore.</p>
      <Link href="/work" className="button">
        Explore our work <Icon name="arrow" size={18} />
      </Link>
    </section>
  );
}
