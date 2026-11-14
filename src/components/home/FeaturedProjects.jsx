import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import ProjectCard from "@/components/ProjectCard"
import { seedProjects } from "@/data/seedProjects"

export default function FeaturedProjects() {
  const featured = seedProjects.filter((p) => p.is_featured).slice(0, 3)
  const items = featured.length ? featured : seedProjects.slice(0, 3)

  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading title="Recent work" description="A selection of products we have taken from brief to working hardware." />
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            All projects <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        {items.length === 0 && (
          <p className="mt-6 text-muted-foreground">Projects will appear here once they are published.</p>
        )}
      </div>
    </section>
  )
}
