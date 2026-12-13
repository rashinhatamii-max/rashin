export default function Logo({ className = '' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 3.2 34.4 11.4v16.4L20 36.8 5.6 27.8V11.4L20 3.2Z"
        strokeWidth="1.1"
        opacity="0.5"
      />
      <path d="M20 8.6 29.6 14.2v11.6L20 31.4 10.4 25.8V14.2L20 8.6Z" strokeWidth="1.1" />
      <path
        d="m14.6 19.9 3.6 3.8 7.4-8.2"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
