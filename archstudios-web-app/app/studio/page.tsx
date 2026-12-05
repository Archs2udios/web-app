import Link from "next/link";
import { studio } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { Picture } from "@/components/picture";
import { Icon } from "@/components/icon";
export const metadata = pageMetadata(
  "The studio",
  "Meet Arch Studios, a Kolkata-based architecture, interior and landscape design practice with studios in Newtown and Gariahat.",
  "/studio",
);
export default function StudioPage() {
  return (
    <>
      <div className="page-heading page-gutter">
        <p className="eyebrow">A little about us</p>
        <div className="page-heading-row">
          <h1>
            Arch Studios
          </h1>
          <p className="page-lead">
            A multidisciplinary design studio with a simple belief: the best
            spaces are the ones that feel right for the people in them.
          </p>
        </div>
      </div>
      <div className="content-section page-gutter">
        <div className="studio-hero-image">
          <Picture
            id="ozark-hotels-forest-folklore-3"
            alt="Ozark’s built landscape at dusk, with winding paths and warmly illuminated outdoor spaces"
            priority
            sizes="100vw"
          />
        </div>
        <section className="studio-story">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 style={{ marginTop: 22 }}>
              Rooted in Kolkata.
              <br />
              Open in outlook.
            </h2>
          </div>
          <div>
            <p>
              Arch Studios brings architecture, interiors, landscapes and visual
              communication into one conversation. We work across scales,
              finding the connection between a big idea and the details that
              make it real.
            </p>
            <p>
              Our process is collaborative. We listen closely to the people we
              design for, study the places we work in, and keep asking how a
              space can make everyday life better.
            </p>
            <Link href="/services" className="text-link">
              Explore our practice <Icon name="arrow-up" size={17} />
            </Link>
          </div>
        </section>
        <div className="studio-values">
          {[
            {
              title: "People first.",
              text: "A building is more than its form. We begin with the routines, ambitions and practical needs of the people who will use it.",
            },
            {
              title: "Context matters.",
              text: "Climate, local character and the natural qualities of a site shape our decisions, from orientation to materials and planting.",
            },
            {
              title: "Care, throughout.",
              text: "We value a clear process and considered details. From the first sketch to coordination on site, the design intent stays in focus.",
            },
          ].map((value, i) => (
            <div className="studio-value" key={value.title}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </div>
          ))}
        </div>
        <section className="studio-story">
          <div>
            <p className="eyebrow">Designing for the longer view</p>
            <h2 style={{ marginTop: 22 }}>
              Less excess.
              <br />
              More intention.
            </h2>
          </div>
          <div>
            <p>
              We look for useful ways to work with daylight, ventilation and
              landscape. Durable material choices, efficient layouts and
              sensitivity to local conditions help a design stay relevant beyond
              its first impression.
            </p>
            <p>
              Our architects, designers and collaborators bring different
              perspectives to the same table. That exchange helps us see each
              project as a whole.
            </p>
            <Link href="/contact" className="text-link">
              Meet us over a conversation <Icon name="arrow-up" size={17} />
            </Link>
          </div>
        </section>
        <section>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Find us in Kolkata</p>
              <h2>
                Two studios.
                <br />
                Always a warm welcome.
              </h2>
            </div>
            <p className="section-description">
              Visits by appointment.
              <br />
              Monday – Friday, 10 am – 7 pm.
            </p>
          </div>
          <div className="address-grid">
            {studio.addresses.map((address, i) => (
              <div className="address-card" key={address.name}>
                <span className="eyebrow">0{i + 1} / Kolkata</span>
                <h3>{address.name}</h3>
                <p>{address.address}</p>
                <a
                  className="text-link"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Arch Studios ${address.address}`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Find the studio <Icon name="arrow-up" size={16} />
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
