import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { Icon } from "@/components/icon";
import { studio } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Start a conversation",
  "Tell Arch Studios about your next architecture, interior or landscape project. Visit our Newtown and Gariahat studios in Kolkata.",
  "/contact",
);
export default function ContactPage() {
  return (
    <>
      <div className="page-heading page-gutter">
        <p className="eyebrow">Let’s make something meaningful</p>
        <h1>
          It starts with
          <br />a conversation.
        </h1>
        <p className="page-lead">
          An idea, a question, a site you’ve fallen in love with.
          <br />
          We’d like to hear about it.
        </p>
      </div>
      <div className="contact-layout content-section page-gutter">
        <section aria-label="Project brief builder">
          <Suspense
            fallback={<p className="loading-state">Preparing your brief…</p>}
          >
            <EnquiryForm />
          </Suspense>
        </section>
        <aside className="contact-aside">
          <div>
            <p className="eyebrow">Say hello</p>
            <a href={`mailto:${studio.email}`}>{studio.email}</a>
            <a href={`tel:${studio.phoneHref}`}>{studio.phone}</a>
            <a
              href={`https://wa.me/${studio.whatsapp}`}
              className="text-link"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp <Icon name="arrow-up" size={15} />
            </a>
          </div>
          {studio.addresses.map((address) => (
            <div key={address.name}>
              <p className="eyebrow">Visit us / By appointment</p>
              <h3>{address.name}</h3>
              <p>{address.address}</p>
              <a
                className="text-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Arch Studios ${address.address}`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Find the studio <Icon name="arrow-up" size={15} />
              </a>
            </div>
          ))}
          <div>
            <p className="eyebrow">Studio hours</p>
            <p>
              Monday – Friday
              <br />
              10:00 am – 7:00 pm IST
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
