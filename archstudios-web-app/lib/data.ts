import seed from "@/content/seed.json";
import manifest from "@/content/media.json";

export type Stage = "Drawn" | "Rendered" | "Built";
export type Project = Omit<(typeof seed.projects)[number], "images"> & {
  images: { id: string; caption: string; stage: Stage }[];
};
export const projects = seed.projects as Project[];
export const studio = seed.studio;
export const media = manifest as Record<
  string,
  { src: string; width: number; height: number; source: string }
>;
export const types = [...new Set(projects.map((project) => project.type))];
export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
export const services = seed.services;
export type JournalBlock =
  | { type: "paragraph" | "heading" | "quote"; text: string }
  | { type: "list"; items: string[] };
export type Journal = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  summary: string;
  blocks: JournalBlock[];
};
export const journals = seed.journals as Journal[];
