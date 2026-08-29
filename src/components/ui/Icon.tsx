import type { SVGProps } from "react";
import type { IconName } from "@/content/services";

/**
 * Small inline icon set (stroke-based, 24px grid). Decorative by default
 * (aria-hidden); pass `title` to make an icon meaningful.
 */
const paths: Record<IconName, React.ReactNode> = {
  ledger: (
    <>
      <path d="M5 4.5h11.5A1.5 1.5 0 0 1 18 6v14H6.5A1.5 1.5 0 0 1 5 18.5v-14Z" />
      <path d="M5 17.5A1.5 1.5 0 0 1 6.5 16H18" />
      <path d="M9 8.5h5M9 11.5h5" />
    </>
  ),
  declaration: (
    <>
      <path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z" />
      <path d="M14 3.5v4h4" />
      <path d="M8.5 12h7M8.5 15h7M8.5 9h2.5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.5a3 3 0 0 1 0 5.5" />
      <path d="M17.5 14.2a5.5 5.5 0 0 1 3 4.8" />
    </>
  ),
  building: (
    <>
      <path d="M4 20.5h16" />
      <path d="M6 20.5V5.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v15" />
      <path d="M14 9.5h3a1 1 0 0 1 1 1v10" />
      <path d="M9 8h2M9 11h2M9 14h2M9 17h2" />
    </>
  ),
  stamp: (
    <>
      <path d="M12 3.5a3 3 0 0 0-3 3c0 1.6.8 2.4 1.2 3.7.2.6.1 1.3-.4 1.3H8a2 2 0 0 0-2 2v1h12v-1a2 2 0 0 0-2-2h-1.8c-.5 0-.6-.7-.4-1.3.4-1.3 1.2-2.1 1.2-3.7a3 3 0 0 0-3-3Z" />
      <path d="M5 18.5h14" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.2 8.8-1.7 4.7-4.7 1.7 1.7-4.7 4.7-1.7Z" />
    </>
  ),
  phone: (
    <path d="M5.5 4.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.5 1.5A15 15 0 0 1 4 6a1.5 1.5 0 0 1 1.5-1.5Z" />
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="m4 7 8 5.5L20 7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.5-6.5-11a6.5 6.5 0 0 1 13 0c0 5.5-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 5 6v5.5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-2.5Z" />
      <path d="m9 12 2 2 4-4.5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
  title?: string;
}

export function Icon({ name, size = 20, title, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      className={className}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
