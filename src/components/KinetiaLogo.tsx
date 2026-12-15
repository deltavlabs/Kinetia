interface KinetiaLogoProps {
  size?: number;
  showWordmark?: boolean;
}

export function KinetiaLogo({ size = 32, showWordmark = true }: KinetiaLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" className="fill-sky-600 dark:fill-sky-500" />
        {/* Stylized orbital/parabolic trajectory + precision vector K mark */}
        <path
          d="M11 9.5V26.5"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M25.5 10.5C21.5 14.2 16.8 17.5 11.5 18.2"
          stroke="white"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M15.2 17.5L25.2 26"
          stroke="#FDE047"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="25.8" cy="10.2" r="2.6" fill="#34D399" />
      </svg>
      {showWordmark && (
        <span className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
          Kinetia
        </span>
      )}
    </span>
  );
}
