import { siteConfig } from "@/config/site"

export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display text-xl font-semibold ${className}`}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#0b2a26" />
        <path d="M6 21h7l3-9 4 12 3-7h3" fill="none" stroke="#e08a4a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {siteConfig.name}
    </span>
  )
}
