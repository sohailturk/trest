import { cn } from "@/lib/utils"

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  light = false,
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-5 flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.18em]",
            align === "center" && "justify-center",
            light ? "text-mask-foreground/55" : "text-muted-foreground"
          )}
        >
          <span className="size-1 shrink-0 bg-copper" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-[2rem] leading-[1.08] sm:text-[2.6rem]",
          light && "text-mask-foreground"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-[15px] leading-7 sm:text-base",
            light ? "text-mask-foreground/65" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
