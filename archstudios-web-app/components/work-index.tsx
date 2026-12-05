"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { projects, types } from "@/lib/data";
import { ProjectCard, ShortlistButton } from "./project-card";
import { ProjectAtlas } from "./home-interactions";
import { Picture } from "./picture";
import { Icon } from "./icon";

export function WorkIndex() {
  const search = useSearchParams();
  const path = usePathname();
  const type = search.get("type") || "All";
  const status = search.get("status") || "All";
  const view = ["list", "map"].includes(search.get("view") || "")
    ? search.get("view")
    : "grid";
  const filtered = projects.filter(
    (project) =>
      (type === "All" || project.type.toLowerCase() === type.toLowerCase()) &&
      (status === "All" ||
        project.status.toLowerCase() === status.toLowerCase()),
  );
  function update(key: string, value: string) {
    const next = new URLSearchParams(search.toString());
    if (value === "All" || value === "grid") next.delete(key);
    else next.set(key, value);
    window.history.pushState(
      null,
      "",
      `${path}${next.size ? `?${next.toString()}` : ""}`,
    );
  }
  function clear() {
    window.history.pushState(
      null,
      "",
      view !== "grid" ? `${path}?view=${view}` : path,
    );
  }
  return (
    <>
      <div className="filter-bar">
        <div
          className="filter-types"
          role="group"
          aria-label="Filter projects by type"
        >
          {["All", ...types].map((item) => (
            <button
              key={item}
              onClick={() => update("type", item)}
              aria-pressed={type.toLowerCase() === item.toLowerCase()}
            >
              {item === "All" ? "All work" : item}
            </button>
          ))}
        </div>
        <div className="filter-tools">
          <select
            aria-label="Filter by project stage"
            value={status}
            onChange={(event) => update("status", event.target.value)}
          >
            <option value="All">All stages</option>
            <option value="Built">Built</option>
            <option value="Rendered">Rendered</option>
            {!["All", "Built", "Rendered"].includes(status) && (
              <option value={status}>{status}</option>
            )}
          </select>
          <div className="view-switch" role="group" aria-label="Portfolio view">
            {(["grid", "list", "map"] as const).map((item) => (
              <button
                key={item}
                onClick={() => update("view", item)}
                aria-label={`${item[0].toUpperCase() + item.slice(1)} view`}
                aria-pressed={view === item}
              >
                <Icon name={item} size={17} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="results-label">
        <span className="eyebrow" aria-live="polite">
          {String(filtered.length).padStart(2, "0")} projects /{" "}
          {type === "All" ? "All disciplines" : type}
        </span>
        {(type !== "All" || status !== "All") && (
          <button className="clear-filters" onClick={clear}>
            Clear filters
          </button>
        )}
      </div>
      {!filtered.length ? (
        <div className="empty-state">
          <Icon name="grid" size={30} />
          <h2>No projects in this view.</h2>
          <p>
            Try a different discipline or project stage to discover more of our
            work.
          </p>
          <button className="button" onClick={clear}>
            Clear all filters <Icon name="arrow" size={17} />
          </button>
        </div>
      ) : view === "map" ? (
        <ProjectAtlas filtered={filtered} />
      ) : view === "list" ? (
        <div className="work-list">
          {filtered.map((project) => (
            <article className="work-list-row" key={project.slug}>
              <Picture id={project.cover} alt={project.title} />
              <div>
                <span className="eyebrow">{project.type}</span>
                <h3>
                  <Link href={`/work/${project.slug}`}>{project.title}</Link>
                </h3>
              </div>
              <span className="eyebrow">{project.location}</span>
              <span className="eyebrow">{project.status}</span>
              <ShortlistButton slug={project.slug} title={project.title} />
              <Link
                href={`/work/${project.slug}`}
                aria-label={`Explore ${project.title}`}
              >
                <Icon name="arrow-up" size={20} />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="work-grid">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </>
  );
}
