import Link from "next/link";
import { projects, journals, services } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Picture } from "@/components/picture";
import { Icon } from "@/components/icon";
import { ProjectCard } from "@/components/project-card";
import { ExpandableHero } from "@/components/expandable-hero";
import {
  CompareSlider,
  ProjectAtlas,
  TypologySpotlight,
} from "@/components/home-interactions";

export const metadata = pageMetadata(
  "Architecture, interiors & landscape in Kolkata",
  "Arch Studios is a multidisciplinary design practice in Kolkata. Explore thoughtful architecture, interiors and landscapes, drawn with purpose and crafted with care.",
  "/",
);
export default function Home() {
  return (
    <>
      <ExpandableHero />
      <section className="intro-section page-gutter">
        <span className="eyebrow section-index">The studio</span>
        <div>
          <h2>
            Good design starts with listening.
            <br />
            <span className="muted">Great spaces start with you.</span>
          </h2>
          <div className="intro-bottom">
            <p>
              We are Arch Studios, a Kolkata-based practice working across
              architecture, interiors and landscape. We bring curiosity, clarity
              and care to the spaces you call your own.
            </p>
            <Link href="/studio" className="text-link">
              A little about us <Icon name="arrow-up" size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section id="selected-work" className="selected-section page-gutter">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2>
              From first line to finished room.
            </h2>
          </div>
          <Link href="/work" className="text-link">
            View all {projects.length} projects{" "}
            <Icon name="arrow-up" size={18} />
          </Link>
        </div>
        <div className="selected-grid">
          {[projects[9], projects[6], projects[13], projects[11], projects[7], projects[4], projects[14], projects[12]].map(
            (project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ),
          )}
        </div>
        <div className="selected-footnote">
          <span className="eyebrow">
            Different scales. One considered approach.
          </span>
          <Link href="/shortlist">
            See something you love? Save it to your shortlist{" "}
            <Icon name="bookmark" size={15} />
          </Link>
        </div>
      </section>
      <TypologySpotlight />
      <section className="process-section page-gutter">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / From possibility to place</p>
            <h2>
              A line. A vision.
              <br />A lived experience.
            </h2>
          </div>
          <p className="section-description">
            We stay curious at every stage.
            <br />
            Because the details make the difference.
          </p>
        </div>
        <div className="process-grid">
          {[
            {
              n: "01",
              title: "Drawn.",
              text: "We listen, ask questions and explore. Your brief becomes a considered plan, rooted in how you want to live.",
              label: "Discover & define",
            },
            {
              n: "02",
              title: "Rendered.",
              text: "Ideas become tangible. We explore light, proportion and materials so you can see the possibilities.",
              label: "Explore & refine",
            },
            {
              n: "03",
              title: "Built.",
              text: "Drawings become spaces. We coordinate the details and help carry the design intent through to site.",
              label: "Resolve & realise",
            },
          ].map((step) => (
            <div className="process-step" key={step.n}>
              <div className="process-step-top">
                <span className="eyebrow">{step.n}</span>
                <Icon name="plus" size={16} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className="eyebrow">{step.label}</span>
            </div>
          ))}
        </div>
        <div className="comparison-section">
          <div>
            <p className="eyebrow">A closer look / Rudrani Apartments</p>
            <h3>
              One building. Two atmospheres.
            </h3>
            <p>
              Move the divider between day and night. The same architecture,
              seen in a different light.
            </p>
            <Link href="/work/rudrani-apartments" className="text-link">
              Inside the project <Icon name="arrow-up" size={18} />
            </Link>
          </div>
          <CompareSlider before="small-kitchen-design-ideas-0" after="small-kitchen-design-ideas-2" beforeLabel="Day render" afterLabel="Night render" />
        </div>
      </section>
      <section className="services-strip page-gutter">
        <div>
          <p className="eyebrow">A practice without silos</p>
          <h2>
            One studio.
            <br />
            Many perspectives.
          </h2>
          <Link href="/services" className="text-link">
            Explore our services <Icon name="arrow-up" size={18} />
          </Link>
        </div>
        <div>
          {services.slice(0, 4).map((service) => (
            <Link
              className="service-row"
              href={`/services/${service.slug}`}
              key={service.slug}
            >
              <span className="eyebrow">{service.number}</span>
              <span>{service.title}</span>
              <Icon name="arrow-up" size={22} />
            </Link>
          ))}
        </div>
      </section>
      <section className="atlas-section page-gutter">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 / Grounded in our city</p>
            <h2>
              Mostly Kolkata.
              <br />Sometimes much further.
            </h2>
          </div>
          <Link href="/work?view=map" className="text-link">
            Explore the project atlas <Icon name="arrow-up" size={18} />
          </Link>
        </div>
        <ProjectAtlas />
      </section>
      <section className="studio-numbers page-gutter">
        <div>
          <strong>15</strong>
          <span className="eyebrow">Projects to explore</span>
        </div>
        <div>
          <strong>07</strong>
          <span className="eyebrow">Creative disciplines</span>
        </div>
        <div>
          <strong>02</strong>
          <span className="eyebrow">Kolkata studios</span>
        </div>
        <div>
          <strong>01</strong>
          <span className="eyebrow">Thoughtful approach</span>
        </div>
      </section>
      <section className="testimonial page-gutter">
        <p className="eyebrow">In our clients’ words</p>
        <span className="quote-mark">“</span>
        <blockquote>
          Very professional service from the team. Would love to work with them
          again.
        </blockquote>
        <div>
          <span>Arpan Banerjee</span>
          <span className="eyebrow">New Delhi</span>
        </div>
      </section>
      <section className="clients-section page-gutter">
        <p className="eyebrow">Good work begins with good relationships</p>
        <div className="client-names">
          <span>
            OZARK<span className="client-sub">HOTELS</span>
          </span>
          <span>
            Ganapati<span className="client-sub">CONSTRUCTIONS</span>
          </span>
          <span className="client-serif">Vedanta Villa</span>
          <span>G.S. ENTERPRISE</span>
          <span className="client-serif">Rudrani</span>
        </div>
      </section>
      <section className="journal-section page-gutter">
        <div className="section-heading">
          <div>
            <p className="eyebrow">05 / From the notebook</p>
            <h2>Ideas worth sharing.</h2>
          </div>
          <Link href="/journal" className="text-link">
            Visit the journal <Icon name="arrow-up" size={18} />
          </Link>
        </div>
        <div className="journal-grid">
          {journals.map((post) => (
            <article className="journal-card" key={post.slug}>
              <Link href={`/journal/${post.slug}`} className="journal-image">
                <Picture id={post.image} alt={post.title} />
                <span className="project-image-arrow">
                  <Icon name="arrow-up" size={24} />
                </span>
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
