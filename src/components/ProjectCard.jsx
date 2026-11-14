import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import SmartImage from "@/components/SmartImage"

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-ring"
    >
      <SmartImage
        src={project.cover_image}
        alt={project.title}
        label={project.category}
        className="aspect-[16/10] bg-muted"
        imgClassName="transition-transform duration-500 group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary">{project.category}</Badge>
          {project.year && <span className="text-xs text-muted-foreground">{project.year}</span>}
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug">{project.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
          View project <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  )
}
