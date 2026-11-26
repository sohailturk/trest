import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { services, totalCapabilities } from "@/data/services"

export default function ServicesGrid() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="Thirteen disciplines, one engineering team."
            description={`The work needed to take a product from brief to production, covering ${totalCapabilities} documented capabilities. Engage one discipline or the whole programme.`}
          />
          <Link to="/services" className="link-rule shrink-0">
            All services
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid border-t border-border sm:grid-cols-2 sm:gap-x-12">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              to={`/services#${s.slug}`}
              className="group flex gap-5 border-b border-border py-5 sm:py-6"
            >
              <span className="w-6 shrink-0 pt-1 font-display text-sm tabular-nums text-copper/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-4">
                  <h3 className="text-[1.15rem] leading-snug transition-colors group-hover:text-copper">
                    {s.title}
                  </h3>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{s.summary}</p>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
