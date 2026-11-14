import { cn } from "@/lib/utils"

export default function SectionHeading({ title, description, align = "left", className, light = false }) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <h2 className={cn("text-3xl font-semibold leading-tight sm:text-4xl", light && "text-mask-foreground")}>{title}</h2>
      {description && (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-mask-foreground/75" : "text-muted-foreground")}>
          {description}
        </p>
      )}
    </div>
  )
}
