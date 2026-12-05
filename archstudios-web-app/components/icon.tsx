import type { CSSProperties } from "react";
export function Icon({
  name = "arrow",
  size = 20,
  className = "",
  style,
}: {
  name?:
    | "arrow"
    | "arrow-up"
    | "bookmark"
    | "plus"
    | "minus"
    | "close"
    | "menu"
    | "grid"
    | "list"
    | "map"
    | "chevron"
    | "check"
    | "sun"
    | "phone"
    | "mail";
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const paths: Record<string, React.ReactNode> = {
    arrow: (
      <>
        <path d="M4 12h16M13 5l7 7-7 7" />
      </>
    ),
    "arrow-up": (
      <>
        <path d="M5 19 19 5M5 5h14v14" />
      </>
    ),
    bookmark: <path d="M6 4h12v17l-6-4-6 4V4Z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M3 7h18M3 16h18" />,
    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" />
        <rect x="14" y="4" width="6" height="6" />
        <rect x="4" y="14" width="6" height="6" />
        <rect x="14" y="14" width="6" height="6" />
      </>
    ),
    list: <path d="M4 6h16M4 12h16M4 18h16" />,
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6ZM9 3v15M15 6v15" />
      </>
    ),
    chevron: <path d="m8 5 7 7-7 7" />,
    check: <path d="m4 12 5 5L20 6" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2" />
      </>
    ),
    phone: (
      <path d="m8 3 3 5-3 3c1 3 2 4 5 5l3-3 5 3c-1 4-3 6-7 4C8 18 5 15 3 9 1 5 4 3 8 3Z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" />
        <path d="m3 5 9 8 9-8" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
