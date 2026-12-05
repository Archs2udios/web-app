import Link from "next/link";
import { services } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Icon } from "@/components/icon";
export const metadata = pageMetadata(
  "Our services",
  "Seven creative disciplines, one considered approach. Architecture, interiors, landscape, visualisation, project management, urban design and graphics.",
  "/services",
);
export default function ServicesPage() {
  return (
    <>
      <div className="page-heading page-gutter">
        <p className="eyebrow">What we do / Seven disciplines</p>
        <div className="page-heading-row">
          <h1>
            Services.
          </h1>
          <p className="page-lead">
            From the scale of a neighbourhood to the detail of a room. We
            connect the dots to make your vision feel whole.
          </p>
        </div>
      </div>
      <section className="content-section page-gutter">
        <div className="service-index">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="service-index-card"
            >
              <span className="eyebrow muted">{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.summary}</p>
              <Icon name="arrow-up" size={25} />
            </Link>
          ))}
        </div>
        <div className="faq-section">
          <h2>
            A few things
            <br />
            you might wonder.
          </h2>
          <div>
            <details>
              <summary>Where do we begin?</summary>
              <p>
                Start with a conversation. Tell us about your site, your
                priorities and the kind of space you have in mind. We’ll help
                define the scope and suggest a way forward.
              </p>
            </details>
            <details>
              <summary>
                Can I work with you on just one part of my project?
              </summary>
              <p>
                Yes. We can discuss a focused service, such as a visualisation
                or interior design brief, as well as a wider scope across
                multiple disciplines.
              </p>
            </details>
            <details>
              <summary>How are fees worked out?</summary>
              <p>
                Every project has a different scale, site and level of detail.
                After an initial discussion, we can outline the scope,
                deliverables and a tailored fee proposal.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
