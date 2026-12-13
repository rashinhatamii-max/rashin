const paths = {
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  chevronLeft: <path d="m14.5 6-6 6 6 6" />,
  chevronRight: <path d="m9.5 6 6 6-6 6" />,
  check: <path d="m4.5 12.5 5 5L20 6.5" />,
  phone: (
    <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 19 6v6c0 4.3-3 7.7-7 9-4-1.3-7-4.7-7-9V6l7-3Z" />
      <path d="m9 12 2 2 4-4.5" />
    </>
  ),
  cargo: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="1" />
      <path d="M8 6v12M13 6v12M18 6v12" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="m12 17 4-5" />
      <circle cx="12" cy="17" r="1.3" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
      <path d="M7.5 14h9" />
    </>
  ),
  crane: (
    <>
      <path d="M4 21h16M7 21V6h13" />
      <path d="M7 6 4 9M13 6v6M13 12h4" />
    </>
  ),
  fire: (
    <path d="M12 3s5 4.2 5 9a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 10.5 11 12 9 12 7.5 12 3 12 3Z" />
  ),
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />,
  hook: (
    <>
      <path d="M6 5h6a3 3 0 0 1 0 6h-3a3 3 0 0 0 0 6h1" />
      <path d="M15 17a3 3 0 1 1-3 3" />
    </>
  ),
  weld: (
    <>
      <path d="m5 19 9-9M14 10l4 4" />
      <path d="M17 4v2M20 7h2M18.5 5.5 20 4" />
    </>
  ),
  ship: (
    <>
      <path d="M3 16h18l-2 4H5l-2-4Z" />
      <path d="M6 16V9h12v7M10 9V5h4v4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  drag: (
    <>
      <path d="M4 12h16" />
      <path d="m7 9-3 3 3 3M17 9l3 3-3 3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5" />
      <path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </>
  ),
}

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.5 }) {
  const path = paths[name]
  if (!path) return null
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {path}
    </svg>
  )
}
