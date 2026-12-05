"use client";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/data";
import { saveShortlist, useShortlist } from "@/lib/shortlist";
import { Icon } from "./icon";
import { Picture } from "./picture";

export function ShortlistButton({
  slug,
  title,
  withLabel = false,
}: {
  slug: string;
  title: string;
  withLabel?: boolean;
}) {
  const slugs = useShortlist();
  const saved = slugs.includes(slug);
  const [error, setError] = useState("");
  function toggle() {
    try {
      saveShortlist(
        saved ? slugs.filter((item) => item !== slug) : [...slugs, slug],
      );
      setError("");
    } catch {
      setError(
        "Your browser could not save this project. Allow site storage and try again.",
      );
    }
  }
  return (
    <>
      <button
        onClick={toggle}
        className={`bookmark-button ${saved ? "is-saved" : ""} ${withLabel ? "with-label" : ""}`}
        aria-pressed={saved}
        aria-label={`${saved ? "Remove" : "Save"} ${title}${saved ? " from" : " to"} shortlist`}
      >
        <Icon name={saved ? "check" : "bookmark"} size={18} />
        {withLabel && (
          <span>{saved ? "Saved to shortlist" : "Save project"}</span>
        )}
      </button>
      {error && (
        <span role="alert" className="save-error">
          {error}
        </span>
      )}
    </>
  );
}
export function ProjectCard({
  project,
  index,
  className = "",
}: {
  project: Project;
  index?: number;
  className?: string;
}) {
  return (
    <article className={`project-card ${className}`}>
      <div className="project-card-image">
        <Link
          href={`/work/${project.slug}`}
          aria-label={`Explore ${project.title}`}
        >
          <Picture
            id={project.cover}
            alt={`${project.title} — ${project.type.toLowerCase()} by Arch Studios`}
          />
          <span className="project-image-arrow">
            <Icon name="arrow-up" size={26} />
          </span>
        </Link>
        <span className="project-stage eyebrow">
          {project.status === "Built" ? <span className="status-dot" /> : null}
          {project.status}
        </span>
        <ShortlistButton slug={project.slug} title={project.title} />
      </div>
      <div className="project-card-caption">
        <div>
          <span className="eyebrow">
            {project.type} <span className="label-separator">/</span>{" "}
            {project.location === "Location on request"
              ? "Design collection"
              : project.location.split(",")[0]}
          </span>
          <h3>
            <Link href={`/work/${project.slug}`}>{project.title}</Link>
          </h3>
        </div>
        <span className="project-index eyebrow">
          {index !== undefined
            ? String(index + 1).padStart(2, "0")
            : project.year}
        </span>
      </div>
    </article>
  );
}
