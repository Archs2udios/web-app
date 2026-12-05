"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import type { Project, Stage } from "@/lib/data";
import { Picture } from "./picture";
import { Icon } from "./icon";
const Lightbox = dynamic(() => import("./lightbox"), { ssr: false });
export function ProjectMedia({
  project,
  gallery = false,
}: {
  project: Project;
  gallery?: boolean;
}) {
  const stages = (["Drawn", "Rendered", "Built"] as Stage[]).filter((stage) =>
    project.images.some((item) => item.stage === stage),
  );
  const [stage, setStage] = useState<Stage>(
    project.images.find((item) => item.id === project.cover)?.stage ||
      stages[0],
  );
  const [index, setIndex] = useState<number | null>(null);
  const selected =
    project.images.find(
      (item) => item.id === project.cover && item.stage === stage,
    ) || project.images.find((item) => item.stage === stage)!;
  return (
    <>
      {gallery ? (
        <div className="project-gallery">
          {project.images.map((item, i) => (
            <button
              className="gallery-item"
              key={item.id}
              onClick={() => setIndex(i)}
              aria-label={`Open image ${i + 1}: ${item.caption}`}
            >
              <Picture id={item.id} alt={item.caption} />
              <span className="eyebrow">
                {String(i + 1).padStart(2, "0")} / {item.caption}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <div
            id="stage-panel"
            className="stage-display"
            role="tabpanel"
            aria-labelledby={`stage-${stage}`}
          >
            <button
              onClick={() => setIndex(project.images.indexOf(selected))}
              aria-label={`View ${selected.caption} full size`}
            >
              <Picture
                id={selected.id}
                alt={selected.caption}
                priority
                sizes="100vw"
              />
            </button>
          </div>
          <div className="stage-toolbar">
            <div
              className="stage-tabs"
              role="tablist"
              aria-label="Available project stages"
            >
              {stages.map((item, i) => (
                <button
                  key={item}
                  id={`stage-${item}`}
                  role="tab"
                  tabIndex={stage === item ? 0 : -1}
                  aria-selected={stage === item}
                  aria-controls="stage-panel"
                  onClick={() => setStage(item)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "ArrowLeft" ||
                      event.key === "ArrowRight"
                    ) {
                      event.preventDefault();
                      const next =
                        stages[
                          (i +
                            (event.key === "ArrowRight" ? 1 : -1) +
                            stages.length) %
                            stages.length
                        ];
                      setStage(next);
                      document.getElementById(`stage-${next}`)?.focus();
                    }
                  }}
                >
                  {item}
                  <span aria-hidden="true">.</span>
                </button>
              ))}
            </div>
            <span className="eyebrow">A project, in perspective</span>
          </div>
          <div className="stage-caption eyebrow">
            <span>{selected.caption}</span>
            <span>
              Click to view full size <Icon name="plus" size={11} />
            </span>
          </div>
        </>
      )}
      {index !== null && (
        <Lightbox
          images={project.images}
          index={index}
          onChange={setIndex}
          onClose={() => setIndex(null)}
        />
      )}
    </>
  );
}
