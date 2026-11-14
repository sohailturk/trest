import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import ProjectCard from "@/components/ProjectCard"
import { seedProjects } from "@/data/seedProjects"
import { projectCategories } from "@/config/site"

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
      <section className="relative overflow-hidden bg-mask py-16 text-mask-foreground sm:py-20">
        <div className="bg-pcb-grid absolute inset-0" aria-hidden="true" />
        <div className="container-x relative">
          <h1 className="text-4xl font-semibold sm:text-5xl">Projects</h1>
          <p className="mt-5 max-w-2xl text-lg text-mask-foreground/80">Hardware and embedded software we have designed, built and shipped.</p>
        </div>
      </section>

      <div className="container-x py-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" aria-label="Search projects" className="pl-9" />
          </div>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <Button key={c} size="sm" variant={category === c ? "default" : "outline"} onClick={() => setCategory(c)} className="shrink-0 rounded-full">
                {c}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted-foreground">No projects match your search.</p>
        )}
      </div>
    </>
  )
}
