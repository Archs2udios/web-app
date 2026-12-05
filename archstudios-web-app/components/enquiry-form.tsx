"use client";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { getProject, services, studio, types } from "@/lib/data";
import { cleanSlugs, useShortlist } from "@/lib/shortlist";
import { Icon } from "./icon";
type Fields = {
  name: string;
  phone: string;
  email: string;
  type: string;
  site: string;
  budget: string;
  message: string;
};
export function EnquiryForm() {
  const search = useSearchParams();
  return (
    <BriefBuilder
      key={search.toString()}
      projectSlug={search.get("project") || ""}
      serviceSlug={search.get("service") || ""}
      initialType={search.get("type") || ""}
      shared={search.get("p")}
    />
  );
}
function BriefBuilder({
  projectSlug,
  serviceSlug,
  initialType,
  shared,
}: {
  projectSlug: string;
  serviceSlug: string;
  initialType: string;
  shared: string | null;
}) {
  const saved = useShortlist();
  const shortlist = shared !== null ? cleanSlugs(shared.split(",")) : saved;
  const project = getProject(projectSlug);
  const service = services.find((entry) => entry.slug === serviceSlug);
  const initial =
    types.find((type) => type.toLowerCase() === initialType.toLowerCase()) ||
    project?.type ||
    service?.type ||
    "";
  const [fields, setFields] = useState<Fields>({
    name: "",
    phone: "",
    email: "",
    type: initial,
    site: "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [brief, setBrief] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [includeSaved, setIncludeSaved] = useState(true);
  const preview = useRef<HTMLDivElement>(null);
  function update(key: keyof Fields, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  }
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<Fields> = {};
    if (!fields.name.trim()) next.name = "Please tell us your name.";
    if (
      !/^[+\d\s().-]+$/.test(fields.phone) ||
      fields.phone.replace(/\D/g, "").length < 7 ||
      fields.phone.replace(/\D/g, "").length > 15
    )
      next.phone = "Enter a valid phone number, including your country code.";
    if (!types.includes(fields.type) && fields.type !== "Other")
      next.type = "Choose a project type.";
    if (
      fields.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())
    )
      next.email = "Enter a valid email address, or leave this blank.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`field-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    const lines = [
      "Hello Arch Studios,",
      "",
      "I would like to discuss a project.",
      "",
      `Name: ${fields.name.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      `Project type: ${fields.type}`,
    ];
    if (fields.email.trim()) lines.push(`Email: ${fields.email.trim()}`);
    if (fields.site.trim())
      lines.push(`Site / location: ${fields.site.trim()}`);
    if (fields.budget) lines.push(`Indicative budget: ${fields.budget}`);
    if (service) lines.push(`Service: ${service.title}`);
    if (project)
      lines.push(
        `Project inspiration: ${project.title}`,
        `${window.location.origin}/work/${project.slug}`,
      );
    if (fields.message.trim()) lines.push("", fields.message.trim());
    if (includeSaved && shortlist.length) {
      lines.push("", "My shortlist:");
      shortlist.forEach((slug) => {
        const item = getProject(slug);
        if (item)
          lines.push(`${item.title}: ${window.location.origin}/work/${slug}`);
      });
      lines.push(
        `${window.location.origin}/shortlist?p=${shortlist.join(",")}`,
      );
    }
    setBrief(lines.join("\n"));
    setCopyStatus("");
    requestAnimationFrame(() => {
      preview.current?.focus();
      preview.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyStatus("Brief copied.");
    } catch {
      setCopyStatus("Select the brief below and copy it manually.");
    }
  }
  function input(
    key: keyof Fields,
    label: string,
    placeholder: string,
    options: {
      required?: boolean;
      type?: string;
      autoComplete?: string;
      maxLength?: number;
    } = {},
  ) {
    return (
      <div className="form-field">
        <label htmlFor={`field-${key}`}>
          {label} {options.required ? <span>*</span> : <span>(optional)</span>}
        </label>
        <input
          id={`field-${key}`}
          name={key}
          type={options.type || "text"}
          autoComplete={options.autoComplete}
          required={options.required}
          value={fields[key]}
          placeholder={placeholder}
          maxLength={options.maxLength || 150}
          onChange={(event) => update(key, event.target.value)}
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? `error-${key}` : undefined}
        />
        {errors[key] && (
          <span id={`error-${key}`} className="field-error">
            {errors[key]}
          </span>
        )}
      </div>
    );
  }
  return (
    <>
      {brief ? (
        <div className="brief-success" ref={preview} tabIndex={-1}>
          <Icon name="check" size={32} />
          <h2>Your brief is ready.</h2>
          <p>
            Review your message, then open WhatsApp or your email app. You’ll
            send it from there.
          </p>
          <pre
            className="brief-preview"
            tabIndex={0}
            aria-label="Your project brief"
          >
            {brief}
          </pre>
          <div className="form-actions">
            <a
              className="button"
              href={`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(brief)}`}
              target="_blank"
              rel="noreferrer"
            >
              Open WhatsApp <Icon name="arrow-up" size={17} />
            </a>
            <a
              className="button secondary"
              href={`mailto:${studio.email}?subject=${encodeURIComponent(`Project enquiry · ${fields.type} · ${fields.name}`)}&body=${encodeURIComponent(brief)}`}
            >
              Open email <Icon name="mail" size={17} />
            </a>
            <button className="text-link" onClick={copy}>
              Copy brief <Icon name="plus" size={15} />
            </button>
            <button className="text-link" onClick={() => setBrief("")}>
              Edit your brief <Icon name="arrow" size={15} />
            </button>
          </div>
          <p role="status" className="inline-status">
            {copyStatus}
          </p>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <div className="form-intro">
            <h2>Tell us a little about it.</h2>
            <p>
              A few details are all we need to start. Fields marked * are
              required.
            </p>
          </div>
          {(service || project) && (
            <div className="brief-context">
              {service && (
                <p>
                  Interested in: <strong>{service.title}</strong>
                </p>
              )}
              {project && (
                <p>
                  Inspired by: <strong>{project.title}</strong>
                </p>
              )}
            </div>
          )}
          <div className="form-grid">
            {input("name", "Your name", "How should we address you?", {
              required: true,
              autoComplete: "name",
              maxLength: 100,
            })}
            {input("phone", "Phone number", "+91", {
              required: true,
              type: "tel",
              autoComplete: "tel",
              maxLength: 30,
            })}
            {input("email", "Email address", "you@example.com", {
              type: "email",
              autoComplete: "email",
            })}
            <div className="form-field">
              <label htmlFor="field-type">
                Project type <span>*</span>
              </label>
              <select
                id="field-type"
                name="type"
                value={fields.type}
                required
                onChange={(event) => update("type", event.target.value)}
                aria-invalid={!!errors.type}
                aria-describedby={errors.type ? "error-type" : undefined}
              >
                <option value="">Select a project type</option>
                {[...types, "Other"].map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
              {errors.type && (
                <span id="error-type" className="field-error">
                  {errors.type}
                </span>
              )}
            </div>
            {input("site", "Project location", "City, neighbourhood or site")}
            <div className="form-field">
              <label htmlFor="field-budget">
                Indicative budget <span>(optional)</span>
              </label>
              <select
                id="field-budget"
                value={fields.budget}
                onChange={(event) => update("budget", event.target.value)}
              >
                <option value="">Let’s discuss</option>
                <option>Under ₹10 lakh</option>
                <option>₹10–25 lakh</option>
                <option>₹25–50 lakh</option>
                <option>₹50 lakh–1 crore</option>
                <option>Above ₹1 crore</option>
              </select>
            </div>
            <div className="form-field full">
              <label htmlFor="field-message">
                What are you imagining? <span>(optional)</span>
              </label>
              <textarea
                id="field-message"
                value={fields.message}
                onChange={(event) => update("message", event.target.value)}
                maxLength={2000}
                placeholder="A new home, a space to grow, an idea you’ve been thinking about…"
              />
            </div>
          </div>
          {shortlist.length > 0 && (
            <label className="shortlist-checkbox">
              <input
                type="checkbox"
                checked={includeSaved}
                onChange={(event) => setIncludeSaved(event.target.checked)}
              />{" "}
              Include my {shortlist.length} shortlisted project
              {shortlist.length === 1 ? "" : "s"}
            </label>
          )}
          <div className="form-actions">
            <button className="button" type="submit">
              Create my project brief <Icon name="arrow" size={18} />
            </button>
          </div>
          <p className="form-privacy">
            Your details stay in this browser until you choose to send your
            brief through WhatsApp or email. Nothing is submitted automatically.
          </p>
        </form>
      )}
    </>
  );
}
