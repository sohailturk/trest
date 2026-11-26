import { Link } from "react-router-dom"
import SmartImage from "@/components/SmartImage"

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="overflow-hidden rounded-sm border border-border bg-muted">
        <SmartImage
          src={project.cover_image}
          alt={project.title}
          label={project.category}
          className="aspect-[4/3]"
          imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>{project.category}</span>
        {project.year && (
          <>
            <span className="h-px w-4 bg-border" aria-hidden="true" />
            <span>{project.year}</span>
          </>
        )}
      </div>

      <h3 className="mt-2 text-2xl leading-snug transition-colors group-hover:text-copper">
        {project.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{project.summary}</p>
    </Link>
  )
}
