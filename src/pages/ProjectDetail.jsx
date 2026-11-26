import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import SmartImage from "@/components/SmartImage"
import { seedProjects } from "@/data/seedProjects"
import { cn } from "@/lib/utils"

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = seedProjects.find((p) => p.slug === slug)
  const [active, setActive] = useState(0)

  if (!project) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-4xl">Project not found</h1>
        <p className="mt-3 text-muted-foreground">The link may be wrong.</p>
        <Button asChild className="mt-6"><Link to="/projects">Back to projects</Link></Button>
      </div>
    )
  }

  const images = [project.cover_image, ...(project.gallery ?? [])].filter(Boolean)
  const paragraphs = (project.description || "").split(/\n{2,}/).filter(Boolean)

  return (
    <div className="container-x py-10 sm:py-14">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        All projects
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-sm border border-border bg-muted">
            <SmartImage
              src={images[active]}
              alt={project.title}
              label={project.category}
              loading="eager"
              className="aspect-[16/10]"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === active}
                  className={cn(
                    "overflow-hidden rounded-sm border-2 transition-colors",
                    i === active ? "border-copper" : "border-transparent hover:border-border"
                  )}
                >
                  <SmartImage src={src} alt="" className="aspect-square bg-muted" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="size-1 shrink-0 bg-copper" aria-hidden="true" />
            {project.category}
          </p>
          <h1 className="mt-4 text-4xl leading-[1.05] sm:text-5xl">{project.title}</h1>
          <p className="mt-5 text-[15px] leading-7 text-muted-foreground">{project.summary}</p>

          <dl className="mt-8 grid grid-cols-2 gap-y-5 border-y border-border py-6 text-sm">
            {project.client && (
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Client</dt>
                <dd className="mt-1.5 font-medium">{project.client}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Year</dt>
                <dd className="mt-1.5 font-medium">{project.year}</dd>
              </div>
            )}
            <div className="col-span-2">
              <dt className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Discipline</dt>
              <dd className="mt-1.5 font-medium">{project.category}</dd>
            </div>
          </dl>

          {project.tags?.length > 0 && (
            <div className="mt-6">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Scope</p>
              <p className="mt-2 text-sm leading-6">{project.tags.join(" · ")}</p>
            </div>
          )}

          <Button asChild size="lg" className="mt-8 h-11 w-full px-5 sm:w-auto">
            <Link to="/contact">
              Start a similar project
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      {paragraphs.length > 0 && (
        <div className="mt-16 grid gap-8 border-t border-border pt-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow">Overview</p>
          </div>
          <div className="space-y-5 text-[15px] leading-7 text-muted-foreground lg:col-span-7">
            {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      )}
    </div>
  )
}
