import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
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
        <h1 className="text-3xl font-semibold">Project not found</h1>
        <p className="mt-3 text-muted-foreground">The link may be wrong.</p>
        <Button asChild className="mt-6"><Link to="/projects">Back to projects</Link></Button>
      </div>
    )
  }

  const images = [project.cover_image, ...(project.gallery ?? [])].filter(Boolean)
  const paragraphs = (project.description || "").split(/\n{2,}/).filter(Boolean)

  return (
    <div className="container-x py-10 sm:py-14">
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> All projects
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SmartImage
            src={images[active]}
            alt={project.title}
            label={project.category}
            loading="eager"
            className="aspect-[16/10] rounded-xl border bg-muted"
          />
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === active}
                  className={cn("overflow-hidden rounded-lg border-2 transition-colors", i === active ? "border-primary" : "border-transparent hover:border-border")}
                >
                  <SmartImage src={src} alt="" className="aspect-square" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <Badge variant="secondary">{project.category}</Badge>
          <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{project.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.summary}</p>

          <dl className="mt-8 grid grid-cols-2 gap-y-4 border-y py-5 text-sm">
            {project.client && (<><dt className="text-muted-foreground">Client</dt><dd className="font-medium">{project.client}</dd></>)}
            {project.year && (<><dt className="text-muted-foreground">Year</dt><dd className="font-medium">{project.year}</dd></>)}
            <dt className="text-muted-foreground">Discipline</dt><dd className="font-medium">{project.category}</dd>
          </dl>

          {project.tags?.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((t) => <li key={t}><Badge variant="outline">{t}</Badge></li>)}
            </ul>
          )}

          <Button asChild size="lg" className="mt-8 w-full sm:w-auto"><Link to="/contact">Start a similar project</Link></Button>
        </div>
      </div>

      {paragraphs.length > 0 && (
        <div className="mt-14 max-w-3xl space-y-4 leading-relaxed text-muted-foreground">
          <h2 className="font-display text-2xl font-semibold text-foreground">About this project</h2>
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      )}
    </div>
  )
}
