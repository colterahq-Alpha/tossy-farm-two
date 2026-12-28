import type { SVGProps } from "react";

/**
 * Custom line icons for the farm's operations (lucide has no pig, goat or grasscutter).
 * 32px grid, 1.5 stroke, round joins: drawn to sit alongside lucide icons.
 */
export type FarmIcon = (props: SVGProps<SVGSVGElement>) => React.JSX.Element;

function Base({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export const PigIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M6 17c0-4.4 4-7.5 9.5-7.5 3.6 0 6.4 1.2 8 3.2l2.5-.2c.8 0 1.5.7 1.5 1.5v3c0 .8-.7 1.5-1.5 1.5h-1.4c-.7 1.6-2 2.9-3.6 3.7V25h-3v-2.2c-.8.1-1.6.2-2.5.2s-1.7-.1-2.5-.2V25h-3v-3.4C7.4 20.3 6 18.8 6 17Z" />
    <path d="M18.6 10.1 20 6.8l2.4 4" />
    <path d="M6.2 15.4c-1.7 0-2.6-1.3-1.8-2.3.7-.9 2-.1 1.3.9" />
    <path d="M21.2 13.6h.01" />
    <path d="M26.4 14.6h.01" />
  </Base>
);

export const HenIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M9.6 5.9c.3-1 1.6-1.3 2.1-.4.5-.8 1.8-.6 1.9.4" />
    <path d="M8.2 9.2 6 10l2.3.8" />
    <path d="M13.6 10.6c.9 1.5 2.6 2.4 4.9 2.4 2 0 3.6-.6 4.8-1.8L27 8.5l-.8 6.2C25.5 20 22 24 16.5 24 11.8 24 8 21 8 16.5c0-2 .5-3.4 1.2-4.3" />
    <path d="M8.3 12.2C7.7 11.6 8 7.5 11 7.5c1.6 0 2.6 1.3 2.6 3.1" />
    <path d="M11 9.4h.01" />
    <path d="M13 17.2c1.5 2 4.5 2.6 7 1.4" />
    <path d="M14 24v3m4-3v3m-5.5 0h3m1 0h3" />
  </Base>
);

export const CatfishIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M4 16c3-4.5 7.5-7 13-7 4.5 0 8 2.2 10 5l3-3v10l-3-3c-2 2.8-5.5 5-10 5-5.5 0-10-2.5-13-7Z" />
    <path d="M9.8 14.4h.01" />
    <path d="M13 12c1 2.6 1 5.4 0 8" />
    <path d="M5.6 17.6 2.8 20.4" />
    <path d="M7 18.8 6 22" />
  </Base>
);

export const GrasscutterIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M4.5 18.5c.6-3.5 3.6-6 7.5-6.2C13.3 10.3 15.8 9 18.8 9 23.4 9 27 12.6 27 17.2V20c0 1.7-1.3 3-3 3H9.2C6.4 23 4.2 21 4.5 18.5Z" />
    <path d="M11.2 12.5c-.5-1.7.3-3.2 1.7-3.4 1.2-.2 2.1.8 2 2.1" />
    <path d="M9.6 16.2h.01" />
    <path d="M4.6 18.6H2.4" />
    <path d="M4.9 20.1 2.8 21" />
    <path d="M10.5 23v2m12-2v2" />
    <path d="M27 20.4c1.6.2 2.6 1 2.6 2.1" />
  </Base>
);

export const GoatIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M12.2 9.2C11.2 6.2 8.7 4.6 6 5c2 .8 3.3 2.6 3.6 5.2" />
    <path d="M19.8 9.2c1-3 3.5-4.6 6.2-4.2-2 .8-3.3 2.6-3.6 5.2" />
    <path d="M10.4 12.3 5.5 12.6c.8 1.6 2.8 2.3 5.2 2" />
    <path d="M21.6 12.3l4.9.3c-.8 1.6-2.8 2.3-5.2 2" />
    <path d="M10 10.5C10 9.1 12.7 8 16 8s6 1.1 6 2.5c0 3.8-1.6 9.5-3.5 11.8-.6.8-1.5 1.2-2.5 1.2s-1.9-.4-2.5-1.2C11.6 20 10 14.3 10 10.5Z" />
    <path d="M14.8 23.4 16 27.5l1.2-4.1" />
    <path d="M13.4 14h.01M18.6 14h.01" />
    <path d="M14.9 20.2h.01M17.1 20.2h.01" />
  </Base>
);

export const SnailIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M3.5 24.5h17.8c3.2 0 5.7-2.6 5.7-5.7V13" />
    <path d="M27 13.5c0-1.4 1.1-2.5 2.5-2.5" />
    <path d="M25.6 12.6 24 8.2" />
    <path d="M28 11.3l1.4-3.8" />
    <circle cx="14" cy="16.5" r="7.5" />
    <path d="M14 16.5c0-1.1.9-1.8 1.9-1.6 1.4.2 2.1 1.8 1.6 3.1-.7 1.8-3 2.4-4.6 1.6-2.3-1.1-2.9-4-1.8-6.1 1.4-2.6 5-3.3 7.4-1.8" />
  </Base>
);

export const CassavaIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M16 16V6.5" />
    <path d="M16 9.5c-1.6-2.8-4.5-3.8-7.3-3.2.6 2.7 3.4 4.3 7.3 3.7" />
    <path d="M16 9.5c1.6-2.8 4.5-3.8 7.3-3.2-.6 2.7-3.4 4.3-7.3 3.7" />
    <path d="M16 13.2c-1.4-1.8-3.6-2.3-5.4-1.8.6 1.8 2.6 2.8 5.4 2.4" />
    <path d="M16 13.2c1.4-1.8 3.6-2.3 5.4-1.8-.6 1.8-2.6 2.8-5.4 2.4" />
    <path d="M4.5 17h23" />
    <path d="M15 17c-.9 3.2-2.9 6.2-5.6 8.4" />
    <path d="M16.2 17c.7 3.4.6 6.6-.4 9.4" />
    <path d="M17.4 17c1.9 2.7 4.3 4.6 7 5.6" />
  </Base>
);

export const LeafyGreensIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M16 27.5V13" />
    <path d="M16 21.5c-5.3 0-9.5-3.8-9.5-9.5 5.3 0 9.5 3.8 9.5 9.5Z" />
    <path d="M16 17c4.7 0 8.5-3.3 8.5-8.5-4.7 0-8.5 3.3-8.5 8.5Z" />
    <path d="M11.5 16.3 8.6 13.7" />
    <path d="M19.6 13l2.4-2.2" />
    <path d="M16 13c0-3.2 1.2-5.9 3.4-7.9" />
  </Base>
);

export const ManureIcon: FarmIcon = (props) => (
  <Base {...props}>
    <path d="M3.5 25c2.1-4.2 6.7-6.5 12.5-6.5s10.4 2.3 12.5 6.5Z" />
    <path d="M16 18.5V12" />
    <path d="M16 13.4c-1-2.6-3.5-3.8-6.2-3.3.6 2.7 3.1 4 6.2 3.3Z" />
    <path d="M16 12.4c1.1-3.1 3.7-4.4 6.8-3.8-.7 3.1-3.4 4.6-6.8 3.8Z" />
    <path d="M10.5 22.6h.01M15.5 21.8h.01M21 22.8h.01" />
  </Base>
);
