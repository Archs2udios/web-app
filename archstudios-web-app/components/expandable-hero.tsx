"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Picture } from "./picture";
import { Icon } from "./icon";

const scenes = [
  { word: "Drawn.", image: "ozark-hotels-forest-folklore-0", title: "A place begins with a line.", project: "Ozark · The landscape plan", slug: "ozark-forest-and-folklore", label: "01 / The first idea", alt: "Landscape masterplan for Ozark Hotels, showing the arrangement of gardens, paths and buildings", position: "35% center" },
  { word: "Rendered.", image: "all-white-interior-design-0", title: "See what a space can become.", project: "Warm Living Rooms · Interior design", slug: "warm-living-rooms", label: "02 / The possibility", alt: "Arch Studios interior visualisation with a warm material palette and soft lighting", position: "center" },
  { word: "Built.", image: "ozark-hotels-forest-folklore-3", title: "And then, it becomes a place.", project: "Ozark · Forest & Folklore", slug: "ozark-forest-and-folklore", label: "03 / The lived experience", alt: "Completed Ozark landscape at dusk, with illuminated winding pathways and thatched pavilions", position: "center" },
];

export function ExpandableHero() {
  const [active, setActive] = useState<number | null>(null);
  const lastPointer = useRef(0);
  function select(index: number) { setActive(index); }
  return <section className={`expandable-hero ${active !== null ? "has-active" : ""}`} aria-label="Drawn, rendered, built — explore three perspectives" onPointerLeave={(event) => { if (event.pointerType === "mouse") setActive(null); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setActive(null); }} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); setActive(null); } }}>
    <h1 className="sr-only">Drawn. Rendered. Built.</h1>
    <div className="hero-panels">
      {scenes.map((scene, index) => <div key={scene.word} className={`hero-panel ${active === index ? "is-active" : ""} ${active !== null && active !== index ? "is-collapsed" : ""}`} style={{ "--scene-position": scene.position } as React.CSSProperties}>
        <button className="hero-panel-trigger" tabIndex={active !== null && active !== index ? -1 : 0} aria-label={`Expand ${scene.word.replace('.', '')} image`} aria-expanded={active === index} aria-controls={`hero-detail-${index}`} onPointerEnter={(event) => { if (event.pointerType === "mouse") { lastPointer.current = Date.now(); select(index); } }} onFocus={() => { if (Date.now() - lastPointer.current > 100) select(index); }} onClick={() => select(index)}>
          <Picture id={scene.image} alt={scene.alt} priority sizes="100vw" />
          <span className="hero-panel-shade" />
          <span className="hero-panel-eyebrow eyebrow">{scene.label}</span>
          <span className="hero-panel-word" aria-hidden="true">{scene.word}</span>
          <span className="hero-panel-open"><Icon name="arrow-up" size={23} /></span>
        </button>
        <div id={`hero-detail-${index}`} className="hero-expanded-detail" aria-hidden={active !== index} inert={active !== index}>
          <p>{scene.title}</p><Link href={`/work/${scene.slug}`} className="hero-detail-link">{scene.project}<Icon name="arrow-up" size={18} /></Link>
        </div>
      </div>)}
    </div>
    <div className="hero-topline"><span className="eyebrow">Arch Studios — Kolkata</span><span className="eyebrow hero-instruction">Hover or select a frame</span></div>
    <div className="hero-bottomline"><p>Architecture, interiors and landscape.<br />Every project shows the idea, and where it leads.</p><div className="hero-scene-controls" role="group" aria-label="Choose a hero image">{scenes.map((scene, index) => <button key={scene.word} aria-label={`Show ${scene.word.replace('.', '')} image`} aria-pressed={active === index} onClick={() => select(index)}>{String(index + 1).padStart(2, "0")}</button>)}<button className="hero-reset" aria-label="Show all three images" onClick={() => setActive(null)}><Icon name="grid" size={15} /></button></div></div>
    <a href="#selected-work" className="hero-scroll eyebrow">Scroll to explore <span>↓</span></a>
  </section>;
}
