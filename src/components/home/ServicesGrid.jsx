import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import ServiceIcon from "@/components/ServiceIcon"
import SmartImage from "@/components/SmartImage"
import { services, totalCapabilities } from "@/data/services"

export default function ServicesGrid() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            title="Everything a hardware product needs"
            description={`${services.length} disciplines and ${totalCapabilities} listed capabilities, so you do not have to coordinate separate vendors for the board, the code and the case.`}
          />
          <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            Full capability list <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              to={`/services#${s.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/60"
            >
              <SmartImage
                src={s.image}
                alt=""
                label={s.title}
                className="aspect-[16/9] bg-muted"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="flex flex-1 flex-col p-5">
                <span className="mb-3 grid size-9 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                  <ServiceIcon name={s.icon} className="size-5" />
                </span>
                <h3 className="text-lg font-semibold leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
