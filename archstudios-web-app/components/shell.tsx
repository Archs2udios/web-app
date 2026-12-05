"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useShortlist } from "@/lib/shortlist";
import { studio } from "@/lib/data";
import { Icon } from "./icon";

const links = [
  ["/work", "Work"],
  ["/services", "Services"],
  ["/studio", "Studio"],
  ["/journal", "Journal"],
  ["/contact", "Contact"],
] as const;
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const saved = useShortlist();
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="site-header">
      <Link
        href="/"
        className="wordmark"
        aria-label="Arch Studios home"
        onClick={() => setOpen(false)}
      >
        ARCH<span>STUDIOS</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([href, name]) => (
          <Link
            key={href}
            href={href}
            className={path.startsWith(href) ? "active" : ""}
            aria-current={path.startsWith(href) ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <Link
          className="shortlist-link"
          href="/shortlist"
          aria-label={`Shortlist, ${saved.length} saved projects`}
        >
          <Icon name="bookmark" size={17} />
          <span className="shortlist-word">Shortlist</span>
          <span className="saved-count">
            {saved.length.toString().padStart(2, "0")}
          </span>
        </Link>
        <Link href="/contact" className="header-contact">
          Start a project <Icon name="arrow-up" size={14} />
        </Link>
        <button
          className="icon-button menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Mobile navigation"
        >
          {[
            ...links,
            ["/shortlist", "Your shortlist"],
          ].map(([href, name], i) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              <span className="eyebrow">0{i + 1}</span>
              {name}
              <Icon name="arrow-up" />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  window.addEventListener("arch:motion", callback);
  window.addEventListener("storage", callback);
  return () => {
    query.removeEventListener("change", callback);
    window.removeEventListener("arch:motion", callback);
    window.removeEventListener("storage", callback);
  };
}
export function motionDisabled() {
  try {
    return (
      localStorage.getItem("arch:motion") === "off" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return true;
  }
}
export function Footer() {
  const off = useSyncExternalStore(subscribeMotion, motionDisabled, () => true);
  useEffect(() => {
    document.documentElement.dataset.motion = off ? "off" : "on";
  }, [off]);
  function toggleMotion() {
    try {
      localStorage.setItem("arch:motion", off ? "on" : "off");
      window.dispatchEvent(new Event("arch:motion"));
    } catch {
      /* System preference remains the fallback. */
    }
  }
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <p className="eyebrow">
            Every good space starts with a conversation.
          </p>
          <Link href="/contact" className="footer-cta">
            Tell us about your site.
            <Icon name="arrow-up" size={32} />
          </Link>
        </div>
        <div className="footer-contact">
          <a href={`mailto:${studio.email}`}>{studio.email}</a>
          <a href={`tel:${studio.phoneHref}`}>{studio.phone}</a>
          <span className="eyebrow">Kolkata, India · Working everywhere</span>
        </div>
      </div>
      <div className="footer-bottom">
        <Link className="wordmark" href="/">
          ARCH<span>STUDIOS</span>
        </Link>
        <span>© {new Date().getFullYear()} Arch Studios</span>
        <div className="footer-locations">
          <span>Newtown</span>
          <span>Gariahat</span>
        </div>
        <button
          className="motion-toggle"
          onClick={toggleMotion}
          aria-pressed={!off}
        >
          <span className={off ? "motion-dot" : "motion-dot on"} />
          Motion {off ? "off" : "on"}
        </button>
        <a href="#top" className="back-top">
          Back to top <Icon name="arrow-up" size={14} />
        </a>
      </div>
    </footer>
  );
}
export function MobileContactBar() {
  const path = usePathname();
  if (
    path === "/contact" ||
    !(path === "/" || path.startsWith("/work") || path === "/shortlist")
  )
    return null;
  return (
    <nav className="mobile-contact-bar" aria-label="Quick contact">
      <a
        href={`https://wa.me/${studio.whatsapp}`}
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp <Icon name="arrow-up" size={14} />
      </a>
      <a href={`tel:${studio.phoneHref}`}>
        <Icon name="phone" size={14} /> Call
      </a>
      <Link href="/contact">
        Enquire <Icon name="arrow" size={14} />
      </Link>
    </nav>
  );
}
