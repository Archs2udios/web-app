import Link from "next/link";
import { notFound } from "next/navigation";
import { services, projects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Icon } from "@/components/icon";
import { ProjectCard } from "@/components/project-card";
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service
    ? pageMetadata(service.title, service.summary, `/services/${service.slug}`)
    : {};
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const related = projects
    .filter((project) => project.type === service.type)
    .slice(0, 2);
  return (
    <>
      <div className="page-heading page-gutter">
        <div className="breadcrumb eyebrow">
          <Link href="/services">Our services</Link>
          <span>/</span>
          <span>{service.number}</span>
        </div>
        <h1>
          {service.title}
          <span className="muted">.</span>
        </h1>
        <p className="page-lead">{service.summary}</p>
      </div>
      <div className="content-section page-gutter">
        <div className="service-detail">
          <div>
            <p>{service.description}</p>
            <Link href={`/contact?service=${service.slug}`} className="button">
              Let’s discuss your project <Icon name="arrow-up" size={17} />
            </Link>
          </div>
          <div>
            <p className="eyebrow">What we can help with</p>
            <ul className="deliverables">
              {service.deliverables.map((item) => (
                <li key={item}>
                  <Icon name="plus" size={14} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="process-grid">
          {[
            {
              title: "Listen.",
              text: "We start by understanding your priorities, context and ambitions.",
            },
            {
              title: "Explore.",
              text: "We develop ideas together, making the possibilities clear and tangible.",
            },
            {
              title: "Resolve.",
              text: "We refine the chosen direction into a coordinated set of deliverables.",
            },
          ].map((step, index) => (
            <div className="process-step" key={step.title}>
              <span className="eyebrow">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
        <section className="related-work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The approach, in practice</p>
              <h2>Explore related work.</h2>
            </div>
          </div>
          <div className="work-grid">
            {related.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
        <div className="faq-section">
          <h2>Before we begin.</h2>
          <div>
            <details>
              <summary>What should I bring to our first conversation?</summary>
              <p>
                Your ideas are enough to start. If available, site information,
                existing plans, reference images and an indicative budget help
                us understand the scope.
              </p>
            </details>
            <details>
              <summary>How long will the design take?</summary>
              <p>
                The timeline depends on the project’s size and complexity. We’ll
                discuss the stages, review points and expected deliverables
                before work begins.
              </p>
            </details>
            <details>
              <summary>Can you share a pricing guide?</summary>
              <p>
                We prepare fees around an agreed scope. Send us a short brief
                and we can discuss a tailored proposal with clear deliverables
                and stages.
              </p>
            </details>
          </div>
        </div>
      </div>
    </>
  );
}
