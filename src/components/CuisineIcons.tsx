import type {SVGProps} from 'react';

export function CuisineIcon({
  cuisineKey,
  className = 'w-6 h-6',
}: {
  cuisineKey: string;
  className?: string;
}) {
  const shared: SVGProps<SVGSVGElement> = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': true,
  };

  switch (cuisineKey) {
    case 'biryani':
      return (
        <svg {...shared}>
          <path d="M5 11h14a1 1 0 0 1 1 1c0 4.4-3.6 8-8 8s-8-3.6-8-8a1 1 0 0 1 1-1Z" />
          <path d="M4 11c0-1.5 3.6-3 8-3s8 1.5 8 3" />
          <path d="M9 5c0 1 .5 1.5 0 2.5" />
          <path d="M12 4c0 1 .5 1.5 0 2.5" />
          <path d="M15 5c0 1 .5 1.5 0 2.5" />
        </svg>
      );
    case 'north-indian':
      return (
        <svg {...shared}>
          <path d="M4 12h16" />
          <path d="M5 12c0 4.2 3.1 7 7 7s7-2.8 7-7" />
          <path d="M3 10.5c0-.8.7-1.5 1.5-1.5H5" />
          <path d="M21 10.5c0-.8-.7-1.5-1.5-1.5H19" />
          <path d="M9 7.5c1-1.5 2.2-1.5 3 0s2 1.5 3 0" />
        </svg>
      );
    case 'italian':
      return (
        <svg {...shared}>
          <path d="M12 3L4 19a16 16 0 0 0 16 0L12 3Z" />
          <path d="M5.6 15.8a13 13 0 0 0 12.8 0" />
          <circle cx="11" cy="11" r="1.1" />
          <circle cx="14" cy="14" r="1.1" />
        </svg>
      );
    case 'japanese':
      return (
        <svg {...shared}>
          <path d="M4 13h16a8 8 0 0 1-16 0Z" />
          <path d="M9 21h6" />
          <path d="M6 9l13-4" />
          <path d="M6 11l13-2" />
        </svg>
      );
    case 'burgers':
      return (
        <svg {...shared}>
          <path d="M5 11a7 7 0 0 1 14 0H5Z" />
          <path d="M4 14h16" />
          <path d="M5 17h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" />
        </svg>
      );
    case 'desserts':
      return (
        <svg {...shared}>
          <path d="M12 4c-1.5 0-2.5 1.2-2.5 2.5S10.5 9 12 9s2.5-1.2 2.5-2.5S13.5 4 12 4Z" />
          <path d="M5 13c0-2.2 3.1-4 7-4s7 1.8 7 4" />
          <path d="M6 13l1.2 6.5a1 1 0 0 0 1 .5h7.6a1 1 0 0 0 1-.5L18 13" />
        </svg>
      );
    default:
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2" />
        </svg>
      );
  }
}

export function DiningPlateFallbackIcon({className = 'w-10 h-10'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M3 12h1" />
      <path d="M20 12h1" />
    </svg>
  );
}
