import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import ProjectCard from "@/components/ProjectCard"
import { seedProjects } from "@/data/seedProjects"
import { projectCategories } from "@/config/site"
import { cn } from "@/lib/utils"

export default function Projects() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")

  const categories = useMemo(() => {
    const used = new Set(seedProjects.map((p) => p.category))
    return ["All", ...projectCategories.filter((c) => used.has(c)), ...[...used].filter((c) => !projectCategories.includes(c))]
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return seedProjects.filter((p) => {
      const inCat = category === "All" || p.category === category
      const text = [p.title, p.summary, p.client, ...(p.tags ?? [])].join(" ").toLowerCase()
      return inCat && (!q || text.includes(q))
    })
  }, [query, category])

  return (
    <>
      <section className="border-b border-border/70">
        <div className="container-x pb-12 pt-14 sm:pb-16 sm:pt-20">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="size-1 shrink-0 bg-copper" aria-hidden="true" />
            Work
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-5xl leading-[0.95] tracking-[-0.025em] sm:text-6xl lg:col-span-7 lg:text-7xl">
              Projects
            </h1>
            <p className="max-w-md text-[15px] leading-7 text-muted-foreground lg:col-span-5">
              Selected embedded and hardware programmes. Client names are withheld where the work
              is under NDA.
            </p>
          </div>
        </div>
      </section>

      <div className="container-x py-12 sm:py-16">
        <div className="flex flex-col gap-6 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-3" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={cn(
                  "inline-flex items-center gap-2 text-sm transition-colors",
                  category === c ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span
                  className={cn(
                    "size-1 rounded-full transition-colors",
                    category === c ? "bg-copper" : "bg-transparent"
                  )}
                  aria-hidden="true"
                />
                {c}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-60">
            <Search className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
              className="h-8 rounded-none border-0 border-b border-border bg-transparent pl-6 shadow-none focus-visible:border-foreground focus-visible:ring-0"
            />
          </div>
        </div>

        <p className="mt-5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </p>

        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted-foreground">No projects match your search.</p>
        )}
      </div>
    </>
  )
}
