import { siteConfig } from "@/config/site"

export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
        <path d="M4 5.5h16M12 5.5V18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
        <circle cx="12" cy="19.5" r="1.8" fill="var(--copper)" />
      </svg>
      <span className="font-display text-[1.4rem] font-medium leading-none tracking-[-0.01em]">
        {siteConfig.name}
      </span>
    </span>
  )
}
