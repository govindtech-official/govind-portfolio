const svg = { viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': true, focusable: false } as const;

export const PlayIcon = () => (
  <svg {...svg}>
    <path d="M3 1.8v12.4L14 8z" fill="currentColor" />
  </svg>
);

export const PauseIcon = () => (
  <svg {...svg}>
    <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" fill="currentColor" />
  </svg>
);

/** The link opens in a new tab. */
export const OutIcon = () => (
  <svg {...svg}>
    <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const BackIcon = () => (
  <svg {...svg}>
    <path d="M14 8H3M7.5 3.5 3 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);
