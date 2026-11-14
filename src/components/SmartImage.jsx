import { useState } from "react"
import { cn } from "@/lib/utils"

/** Placeholder shown when an image is missing or fails to load. */
export function ImagePlaceholder({ label = "Image placeholder", className }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("relative flex h-full w-full items-center justify-center overflow-hidden bg-mask text-mask-foreground", className)}
    >
      <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="var(--copper)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7">
          <path d="M0 60h90l30 30h80l25-25h175" />
          <path d="M0 130h60l20 20h120l30-30h170" />
          <path d="M0 200h140l30 30h230" />
          <path d="M120 0v40l30 30" />
          <path d="M280 260v-40l-30-30" />
        </g>
        <g fill="var(--copper)">
          <circle cx="120" cy="90" r="4" /><circle cx="225" cy="65" r="4" />
          <circle cx="200" cy="150" r="4" /><circle cx="170" cy="230" r="4" />
        </g>
      </svg>
      <span className="relative rounded-md bg-mask/80 px-3 py-1 text-xs font-medium text-mask-foreground/90 backdrop-blur">
        {label}
      </span>
    </div>
  )
}

export default function SmartImage({ src, alt = "", label, className, imgClassName, loading = "lazy" }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={cn("overflow-hidden", className)}>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailed(true)}
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      ) : (
        <ImagePlaceholder label={label || alt || "Image placeholder"} />
      )}
    </div>
  )
}
