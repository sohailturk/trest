import { toolGroups } from "@/data/services"

export default function ToolsStrip() {
  return (
    <section aria-label="Tools and platforms" className="border-b border-border/70 bg-card/60">
      <div className="container-x grid gap-7 py-8 md:grid-cols-3 md:gap-10">
        {toolGroups.map((group) => (
          <div key={group.label}>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {group.label}
            </p>
            <p className="mt-2.5 text-sm leading-6 text-foreground/75">
              {group.tools.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
