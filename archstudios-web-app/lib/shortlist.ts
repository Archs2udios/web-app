"use client";
import { useSyncExternalStore } from "react";
import { projects } from "./data";
const key = "arch:shortlist";
const valid = new Set(projects.map((project) => project.slug));
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("arch:shortlist-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("arch:shortlist-change", callback);
  };
}
function snapshot() {
  try {
    return localStorage.getItem(key) || "[]";
  } catch {
    return "[]";
  }
}
export function cleanSlugs(value: unknown): string[] {
  return Array.isArray(value)
    ? [
        ...new Set(
          value.filter(
            (slug): slug is string =>
              typeof slug === "string" && valid.has(slug),
          ),
        ),
      ].slice(0, 30)
    : [];
}
export function useShortlist() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  let slugs: string[] = [];
  try {
    slugs = cleanSlugs(JSON.parse(raw));
  } catch {
    /* Malformed saved data is treated as an empty list. */
  }
  return slugs;
}
export function saveShortlist(slugs: string[]) {
  localStorage.setItem(key, JSON.stringify(cleanSlugs(slugs)));
  window.dispatchEvent(new Event("arch:shortlist-change"));
}
