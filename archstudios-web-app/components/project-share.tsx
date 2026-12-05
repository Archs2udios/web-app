"use client";
import { useState } from "react";
import { Icon } from "./icon";
export function ProjectShare({ title }: { title: string }) {
  const [status, setStatus] = useState("");
  const [fallback, setFallback] = useState("");
  async function share() {
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      if (navigator.share) await navigator.share({ title: `${title} · Arch Studios`, url });
      else { await navigator.clipboard.writeText(url); setStatus("Link copied"); }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setFallback(url); setStatus("Copy this project link");
    }
  }
  return <div className="project-share"><button className="button secondary" onClick={share}>Share <Icon name="arrow-up" size={14} /></button><span role="status">{status}</span>{fallback && <input aria-label="Project link" readOnly value={fallback} onFocus={event=>event.target.select()} />}</div>;
}
