"use client";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/data";
import { Picture } from "./picture";
import { Icon } from "./icon";
export default function Lightbox({
  images,
  index,
  onChange,
  onClose,
}: {
  images: Project["images"];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  const current = images[index];
  function move(direction: number) {
    onChange((index + direction + images.length) % images.length);
  }
  return (
    <dialog
      className="lightbox"
      ref={ref}
      aria-label="Project image gallery"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-top">
          <span className="eyebrow">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
          <button
            autoFocus
            className="icon-button"
            onClick={onClose}
            aria-label="Close gallery"
          >
            <Icon name="close" size={26} />
          </button>
        </div>
        <Picture id={current.id} alt={current.caption} sizes="100vw" priority />
        <div className="lightbox-bottom">
          <p>{current.caption}</p>
          <div className="lightbox-controls">
            <button
              className="round-button"
              aria-label="Previous image"
              onClick={() => move(-1)}
            >
              <Icon name="arrow" style={{ transform: "rotate(180deg)" }} />
            </button>
            <button
              className="round-button"
              aria-label="Next image"
              onClick={() => move(1)}
            >
              <Icon name="arrow" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
