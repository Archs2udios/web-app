"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/data";
import { Icon } from "./icon";
import { Picture } from "./picture";
import { motionDisabled } from "./shell";

export function IntroHeading() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const heading = ref.current;
    if (!heading || motionDisabled()) return;
    try {
      if (sessionStorage.getItem("arch:intro")) return;
      sessionStorage.setItem("arch:intro", "seen");
    } catch {
      return;
    }
    const animations = [...heading.children].map((child, i) =>
      child.animate(
        [
          { opacity: 0.2, transform: "translateY(16px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 650,
          delay: i * 260,
          easing: "ease-out",
          fill: "backwards",
        },
      ),
    );
    const skip = () => animations.forEach((animation) => animation.finish());
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      animations.forEach((animation) => animation.cancel());
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);
  return (
    <h1 ref={ref} className="home-title">
      <span>Drawn.</span> <span>Rendered.</span>{" "}
      <span>
        Built<span className="title-period">.</span>
      </span>
    </h1>
  );
}

export function CompareSlider({
  before = "exterior-0",
  after = "exterior-1",
  beforeLabel = "Design study",
  afterLabel = "Refined proposal",
}: {
  before?: string;
  after?: string;
  beforeLabel?: string;
  afterLabel?: string;
}) {
  const [value, setValue] = useState(50);
  return (
    <div className="compare">
      <Picture id={after} alt={afterLabel} />
      <div
        className="compare-before"
        style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
      >
        <Picture id={before} alt={beforeLabel} />
      </div>
      <div className="compare-line" style={{ left: `${value}%` }}>
        <span>
          ‹<span />›
        </span>
      </div>
      <div className="compare-labels">
        <span className="eyebrow">{beforeLabel}</span>
        <span className="eyebrow">{afterLabel}</span>
      </div>
      <input
        aria-label="Compare design views"
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        aria-valuetext={`${value}% ${beforeLabel}, ${100 - value}% ${afterLabel}`}
      />
    </div>
  );
}

const spotlights = [
  { type: "Villas", title: "Serenity Villa", description: "A home with room for light, landscape and everyday life. Architecture that finds its own quiet character.", image: "serenity-villa-dhulaghar-0", slug: "serenity-villa", location: "Dhulagarh, West Bengal" },
  { type: "Apartments", title: "Rudrani Apartments", description: "A considered street presence, generous openings and a balance between the shared and the personal.", image: "small-kitchen-design-ideas-0", slug: "rudrani-apartments", location: "Residential architecture" },
  { type: "Interiors", title: "IAS Residency", description: "The atmosphere of a room is built from small decisions. Light, material and proportion, working together.", image: "importance-of-lighting-in-interior-design-0", slug: "ias-residency", location: "Newtown, Kolkata" },
  { type: "Public", title: "Panchayat Samiti · Bangaon", description: "Spaces for the work of a community. A clear architectural language, shaped around the people it serves.", image: "bdo-0", slug: "panchayat-samiti-bangaon", location: "Bangaon, West Bengal" },
  { type: "Hospitality", title: "Ozark · Forest & Folklore", description: "Winding paths, warm light and places to pause. A landscape experience rooted in the character of Purulia.", image: "ozark-hotels-forest-folklore-3", slug: "ozark-forest-and-folklore", location: "Purulia, West Bengal" },
  { type: "Landscape", title: "JIMSH Landscape", description: "A connection to the outdoors, drawn into the everyday. Planting and pathways bring a site into focus.", image: "landscape-0", slug: "jimsh-landscape", location: "Sodepur, West Bengal" },
];
export function TypologySpotlight() {
  const [active, setActive] = useState(0);
  const touch = useRef<number | null>(null);
  const item = spotlights[active];
  function move(direction: number) {
    setActive(value => (value + direction + spotlights.length) % spotlights.length);
  }
  return <section className="typology-section page-gutter" aria-label="Explore project typologies">
    <div className="section-heading"><div><p className="eyebrow">02 / Different ways of living</p><h2>A practice across scales.</h2></div><span className="eyebrow muted">Six perspectives. One studio.</span></div>
    <div className="typology-stage" onTouchStart={event => { touch.current = event.touches[0].clientX; }} onTouchEnd={event => { if(touch.current !== null) { const delta = event.changedTouches[0].clientX - touch.current; if(Math.abs(delta) > 70) move(delta < 0 ? 1 : -1); } touch.current = null; }}>
      <div className="typology-image" key={item.image}><Picture id={item.image} alt={`${item.title} by Arch Studios`} /></div>
      <div id="spotlight-panel" className="typology-copy" role="tabpanel" aria-labelledby={`spotlight-tab-${active}`}>
        <p className="typology-number eyebrow">0{active + 1} / 06</p><h3>{item.type}</h3><div className="typology-project" key={item.slug}><p className="eyebrow muted">{item.location}</p><h4>{item.title}</h4><p>{item.description}</p><Link href={`/work/${item.slug}`} className="button secondary">Open project <Icon name="arrow-up" size={15} /></Link></div>
      </div>
    </div>
    <div className="typology-bottom"><div className="typology-tabs" role="tablist" aria-label="Project types">{spotlights.map((entry,i)=><button id={`spotlight-tab-${i}`} key={entry.type} role="tab" aria-selected={i === active} aria-controls="spotlight-panel" tabIndex={i === active ? 0 : -1} onClick={()=>setActive(i)} onKeyDown={event=>{if(event.key === 'ArrowRight' || event.key === 'ArrowLeft'){event.preventDefault();const next=(i+(event.key === 'ArrowRight'?1:-1)+spotlights.length)%spotlights.length;setActive(next);document.getElementById(`spotlight-tab-${next}`)?.focus();}}}>{entry.type}</button>)}</div><div className="typology-arrows"><button className="round-button" aria-label="Previous project type" onClick={()=>move(-1)}><Icon name="arrow" size={17} style={{transform:'rotate(180deg)'}} /></button><button className="round-button" aria-label="Next project type" onClick={()=>move(1)}><Icon name="arrow" size={17} /></button></div></div>
  </section>;
}

export function ProjectAtlas({
  filtered = projects,
}: {
  filtered?: typeof projects;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const locations = [
    { label: "Newtown", x: 74, y: 30, term: "Newtown" },
    { label: "Sonarpur", x: 65, y: 81, term: "Sonarpur" },
    { label: "Sodepur", x: 45, y: 16, term: "Sodepur" },
    { label: "Dhulagarh", x: 21, y: 66, term: "Dhulagarh" },
  ];
  const located = locations.flatMap((location) =>
    filtered
      .filter((project) => project.location.includes(location.term))
      .map((project, i) => ({
        ...location,
        x: location.x + (i % 2) * 7,
        y: location.y + Math.floor(i / 2) * 11,
        project,
      })),
  );
  const current = located.find((item) => item.project.slug === selected);
  return (
    <div className="atlas">
      <div className="atlas-map">
        <svg
          viewBox="0 0 800 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="map-grid"
              width="37"
              height="37"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M37 0H0V37"
                fill="none"
                stroke="#d6d6cb"
                strokeWidth=".65"
              />
            </pattern>
          </defs>
          <rect width="800" height="500" fill="#f4f1ec" />
          <rect width="800" height="500" fill="url(#map-grid)" />
          <path
            d="M215-30c110 100-40 155 44 237S410 306 337 540"
            fill="none"
            stroke="#d1d3ca"
            strokeWidth="45"
          />
          <g fill="none" stroke="#f9f8f3" strokeWidth="9">
            <path d="m-40 100 850 270M0 440 800 20M480 0 640 510M95 0 85 510M320 0 720 510M0 260 820 170" />
          </g>
          <g fill="none" stroke="#d7d5cd" strokeWidth="2">
            <path d="m-40 100 850 270M0 440 800 20M480 0 640 510M95 0 85 510M320 0 720 510M0 260 820 170" />
          </g>
        </svg>
        <span className="map-city eyebrow">Kolkata</span>
        <span className="map-river eyebrow">Hooghly</span>
        <span className="map-compass">N ↑</span>
        {located.map(({ project, x, y }, i) => (
          <button
            key={project.slug}
            className={`map-pin ${selected === project.slug ? "selected" : ""}`}
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-label={`Preview ${project.title}. Activate again to open.`}
            onClick={() => {
              if (selected === project.slug)
                router.push(`/work/${project.slug}`);
              else setSelected(project.slug);
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
        <span className="map-note">
          Neighbourhood overview · Locations are approximate
        </span>
      </div>
      <div className="atlas-info" aria-live="polite">
        {current ? (
          <>
            <Picture id={current.project.cover} alt={current.project.title} />
            <p className="eyebrow">{current.project.location}</p>
            <h3>{current.project.title}</h3>
            <Link className="text-link" href={`/work/${current.project.slug}`}>
              Explore project
              <Icon name="arrow-up" size={16} />
            </Link>
          </>
        ) : (
          <>
            <span className="eyebrow">A sense of place</span>
            <h3>
              Our city.
              <br />
              Our canvas.
            </h3>
            <p>
              Discover our work in and around Kolkata. Select a marker to take a
              closer look.
            </p>
            <span className="eyebrow">
              {located.length} projects in this overview
            </span>
          </>
        )}
        <p className="atlas-footnote">
          Projects elsewhere are available in the grid and list.
        </p>
      </div>
    </div>
  );
}
