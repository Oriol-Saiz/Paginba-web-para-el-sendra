/**
 * Iconos en linea (24x24, trazo). Se dibujan a mano en lugar de tirar de una
 * libreria: son media docena y asi no cargamos un paquete entero ni JS extra.
 */

type IconProps = { className?: string };

const base = "h-5 w-5 shrink-0";

function Svg({
  className = "",
  children,
  fill = "none",
}: IconProps & { children: React.ReactNode; fill?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${base} ${className}`}
    >
      {children}
    </svg>
  );
}

export const IconPhone = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 006.5 6.5L17 13l4 1.5v3a2 2 0 01-2.2 2A17 17 0 013.5 5.2 2 2 0 015.5 3z" />
  </Svg>
);

export const IconWhatsapp = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M3.5 20.5l1.3-4.2A8.2 8.2 0 1112 20.2a8.4 8.4 0 01-4-1z" />
    <path d="M8.8 8.4c.3-.1.7 0 .9.4l.6 1.1a.9.9 0 01-.1 1l-.3.4a5 5 0 002.8 2.8l.4-.3a.9.9 0 011-.1l1.1.6c.4.2.5.6.4.9-.3.8-1.2 1.2-2 1a8.4 8.4 0 01-5.8-5.8c-.2-.8.2-1.7 1-2z" />
  </Svg>
);

export const IconMail = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 6.5l8.5 6 8.5-6" />
  </Svg>
);

export const IconPin = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.6" />
  </Svg>
);

export const IconClock = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3 1.8" />
  </Svg>
);

export const IconInstagram = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="1" fill="currentColor" />
  </Svg>
);

export const IconStar = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={`${base} ${className}`}
  >
    <path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z" />
  </svg>
);

export const IconArrowDown = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M12 4.5v15M6 13.5l6 6 6-6" />
  </Svg>
);

export const IconCheck = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M4.5 12.5l5 5 10-11" />
  </Svg>
);

export const IconX = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);

export const IconMenu = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

export const IconUsers = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20a6 6 0 0112 0" />
    <path d="M16 5.4a3.2 3.2 0 010 5.2M17.5 20a6 6 0 00-2.2-4.6" />
  </Svg>
);

export const IconCalendar = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
  </Svg>
);

export const IconSpark = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" />
  </Svg>
);
