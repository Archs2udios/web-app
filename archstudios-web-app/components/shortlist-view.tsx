"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { cleanSlugs, saveShortlist, useShortlist } from "@/lib/shortlist";
import { projects } from "@/lib/data";
import { ProjectCard } from "./project-card";
import { Icon } from "./icon";
export function ShortlistView() {
  const search = useSearchParams();
  const saved = useShortlist();
  const shared = search.has("p");
  const sharedSlugs = cleanSlugs((search.get("p") || "").split(","));
  const [removed, setRemoved] = useState<string[]>([]);
  const slugs = shared
    ? sharedSlugs.filter((slug) => !removed.includes(slug))
    : saved;
  const items = slugs.flatMap(
    (slug) => projects.find((project) => project.slug === slug) || [],
  );
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState("");
  async function share() {
    const url = `${window.location.origin}/shortlist?p=${slugs.join(",")}`;
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Share link copied.");
      setFallback("");
    } catch {
      setFallback(url);
      setMessage("Copy the link below to share your shortlist.");
    }
  }
  function saveShared() {
    try {
      saveShortlist([...saved, ...slugs]);
      setMessage("Shared projects saved to your shortlist.");
    } catch {
      setMessage(
        "Your browser could not save these projects. Allow site storage and try again.",
      );
    }
  }
  return (
    <>
      {shared && (
        <div className="shortlist-notice">
          <p>
            You’re viewing a shared collection. Save it to keep these projects
            in your own shortlist.
          </p>
          <button
            className="button secondary"
            onClick={saveShared}
            disabled={!slugs.length}
          >
            Save shared list <Icon name="plus" size={16} />
          </button>
        </div>
      )}
      {items.length ? (
        <>
          <div className="shortlist-toolbar">
            <span className="eyebrow">
              {String(items.length).padStart(2, "0")} saved projects
            </span>
            <div>
              <button className="button secondary" onClick={share}>
                Copy share link <Icon name="arrow-up" size={16} />
              </button>
              <Link href={`/contact?p=${slugs.join(",")}`} className="button">
                Send to the studio <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
          <p className="inline-status" role="status">
            {message}
          </p>
          {fallback && (
            <textarea
              className="copy-fallback"
              aria-label="Shortlist share link"
              readOnly
              value={fallback}
              onFocus={(event) => event.target.select()}
            />
          )}
          <div className="work-grid">
            {items.map((project) => (
              <div key={project.slug}>
                <ProjectCard project={project} />
                {shared && (
                  <button
                    className="clear-filters"
                    onClick={() => setRemoved([...removed, project.slug])}
                  >
                    Remove from this collection
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <Icon name="bookmark" size={34} />
          <h2>
            {shared
              ? "No projects in this shared list."
              : "Make room for inspiration."}
          </h2>
          <p>
            {shared
              ? "This link does not contain any available projects. Explore the portfolio to create a new collection."
              : "Save the projects that speak to you. Your shortlist is a starting point for a conversation with our studio."}
          </p>
          <Link href="/work" className="button">
            Explore our work <Icon name="arrow" size={17} />
          </Link>
        </div>
      )}
    </>
  );
}
