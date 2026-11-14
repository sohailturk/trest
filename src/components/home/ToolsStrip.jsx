import { toolGroups } from "@/data/services"

export default function ToolsStrip() {
  const tools = toolGroups.flatMap((g) => g.tools)
  return (
    <section aria-label="Tools and platforms" className="border-b bg-card">
      <div className="container-x flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:gap-8">
        <p className="shrink-0 text-sm font-medium">Tools and platforms we work in</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-muted-foreground">
          {tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
