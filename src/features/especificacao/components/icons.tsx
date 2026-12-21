import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const BoxIcon = (
  <Icon>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </Icon>
);

export const FactoryIcon = (
  <Icon>
    <path d="M3 21h18" />
    <path d="M5 21V8l7-4 7 4v13" />
    <path d="M9.5 21v-5h5v5" />
    <path d="M9 11h1.5" />
    <path d="M13.5 11H15" />
  </Icon>
);

export const StoreIcon = (
  <Icon>
    <path d="M3 9l1.6-5h14.8L21 9" />
    <path d="M4.5 9.5V20h15V9.5" />
    <path d="M3 9h18" />
    <path d="M9.5 20v-6h5v6" />
  </Icon>
);

export const TruckIcon = (
  <Icon>
    <rect x="1" y="4" width="14" height="12" rx="1" />
    <path d="M15 8h4l3 3v5h-7V8z" />
    <circle cx="5.5" cy="18.5" r="2.2" />
    <circle cx="18" cy="18.5" r="2.2" />
  </Icon>
);

export const LayersIcon = (
  <Icon>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </Icon>
);

export const SearchIcon = (
  <Icon>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.2" y2="16.2" />
  </Icon>
);

export const TargetIcon = (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.4" />
  </Icon>
);

export const SlidersIcon = (
  <Icon>
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="2" y1="14" x2="6" y2="14" />
    <line x1="10" y1="8" x2="14" y2="8" />
    <line x1="18" y1="16" x2="22" y2="16" />
  </Icon>
);

export const RefreshIcon = (
  <Icon>
    <polyline points="22 5 22 10 17 10" />
    <polyline points="2 19 2 14 7 14" />
    <path d="M4 9a8 8 0 0 1 13.3-3L22 10" />
    <path d="M2 14l4.7 4A8 8 0 0 0 20 15" />
  </Icon>
);

export const CheckCircleIcon = (
  <Icon>
    <path d="M21 11.5V12a9 9 0 1 1-5.3-8.2" />
    <polyline points="21 5 12 14 9.5 11.5" />
  </Icon>
);
