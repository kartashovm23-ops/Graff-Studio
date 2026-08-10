import type { FlashIcon } from "@/lib/types";

const ICON_PATHS: Record<FlashIcon, React.ReactNode> = {
  snake: (
    <path
      d="M20 70c0-20 15-15 25-25s-5-25-25-15 0 30 15 35 30-5 35-20-10-25-25-20"
      strokeWidth="4"
      fill="none"
    />
  ),
  rose: (
    <>
      <circle cx="50" cy="35" r="16" strokeWidth="4" fill="none" />
      <path d="M50 51v34M38 68c6 6 18 6 24 0M35 80c8 5 22 5 30 0" strokeWidth="4" fill="none" />
    </>
  ),
  flame: (
    <path
      d="M50 15c10 15-8 18-2 32 4 9 16 6 16 -4 8 10 4 27-14 32-20 5-32-10-28-26 2-9 10-12 8-20 8 3 12 -6 20-14z"
      strokeWidth="4"
      fill="none"
    />
  ),
  eye: (
    <>
      <path d="M15 50c10-18 60-18 70 0-10 18-60 18-70 0z" strokeWidth="4" fill="none" />
      <circle cx="50" cy="50" r="11" strokeWidth="4" fill="none" />
    </>
  ),
  tiger: (
    <>
      <path
        d="M25 60c0-20 11-32 25-32s25 12 25 32c0 12-10 18-25 18s-25-6-25-18z"
        strokeWidth="4"
        fill="none"
      />
      <path d="M18 34l10 10M82 34l-10 10M35 55h4M61 55h4M42 68q8 6 16 0" strokeWidth="4" fill="none" />
    </>
  ),
  script: (
    <path
      d="M12 62c8-30 20-38 24-24 3 11-8 18-14 12 4 14 22 16 30 2 4 12 20 14 26 0"
      strokeWidth="4"
      fill="none"
    />
  ),
};

interface PlaceholderArtProps {
  icon: FlashIcon;
  gradient: [string, string];
  label: string;
  className?: string;
}

/**
 * DEMO ART — stands in for real studio photography. Renders a spray-paint
 * gradient card with a simple flash-style line icon so layouts read as
 * intentional even before final images are supplied.
 */
export function PlaceholderArt({ icon, gradient, label, className = "" }: PlaceholderArtProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        backgroundImage: `radial-gradient(120% 120% at 20% 15%, ${gradient[0]} 0%, ${gradient[1]} 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 100 100"
        className="relative h-2/3 w-2/3 text-dirty-white/70"
        stroke="currentColor"
        aria-hidden="true"
      >
        {ICON_PATHS[icon]}
      </svg>
    </div>
  );
}
