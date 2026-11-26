import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import ProjectCard from "@/components/ProjectCard"
import { seedProjects } from "@/data/seedProjects"

export default function FeaturedProjects() {
  const featured = seedProjects.filter((p) => p.is_featured).slice(0, 3)
  const items = featured.length ? featured : seedProjects.slice(0, 3)

  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title="Products taken from brief to hardware."
            description="A selection of recent programmes across industrial, power and connected products."
          />
          <Link to="/projects" className="link-rule shrink-0">
            All projects
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>

        {items.length === 0 && (
          <p className="mt-6 text-muted-foreground">Projects will appear here once they are published.</p>
        )}
      </div>
    </section>
  )
}
