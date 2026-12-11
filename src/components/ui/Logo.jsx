/* Wordmark: a soft tooth monogram in a rounded tile beside the name. */
export default function Logo({ onClick, light = false }) {
  return (
    <a href="#top" className={`logo ${light ? 'logo--light' : ''}`} onClick={onClick} aria-label="ALBA Dental Studio, back to top">
      <svg viewBox="0 0 64 64" width="36" height="36" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="currentColor" />
        <path
          d="M32 14c-5 0-7 2-10 2s-6-2-8 2c-3 6 1 14 3 20 2 7 3 12 6 12s3-8 5-12c1-2 2-3 4-3s3 1 4 3c2 4 2 12 5 12s4-5 6-12c2-6 6-14 3-20-2-4-5-2-8-2s-5-2-10-2Z"
          fill="#f4f5f1"
        />
      </svg>
      <span className="logo__text">
        alba<span>dental studio</span>
      </span>
    </a>
  )
}
