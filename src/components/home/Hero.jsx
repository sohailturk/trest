import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import SmartImage from "@/components/SmartImage"
import { siteConfig } from "@/config/site"
import { services, totalCapabilities } from "@/data/services"

const facts = [
  { value: services.length, label: "Engineering disciplines" },
  { value: totalCapabilities, label: "Documented capabilities" },
  { value: 5, label: "Project stages" },
  { value: 3, label: "Validation gates" },
]

export default function Hero() {
  return (
    <section className="border-b border-border/70">
      <div className="container-x pb-10 pt-14 sm:pb-12 sm:pt-20 lg:pt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="size-1 shrink-0 bg-copper" aria-hidden="true" />
              {siteConfig.address} · Embedded engineering
            </p>
            <h1 className="mt-7 text-balance text-[2.9rem] leading-[0.98] tracking-[-0.025em] sm:text-6xl lg:text-[3.7rem] xl:text-[4.4rem]">
              Embedded products, engineered end to end.
            </h1>
          </div>

          <div className="flex flex-col justify-end lg:col-span-4">
            <p className="max-w-md text-[15px] leading-7 text-muted-foreground">
              {siteConfig.name} designs the electronics, firmware and enclosures behind working
              products, then supports them through validation and production.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button asChild size="lg" className="h-11 px-5">
                <Link to="/contact">
                  Start a project
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Link to="/projects" className="link-rule">
                Selected work
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container-x">
        <figure className="relative overflow-hidden rounded-sm border border-border bg-muted">
          <SmartImage
            src="/images/lab-overview.jpg"
            alt="Engineers assembling and testing circuit boards at the Tracewell lab bench"
            loading="eager"
            className="aspect-[16/10] sm:aspect-[2/1] lg:aspect-[2.35/1]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-5 pb-4 pt-16 text-[10px] uppercase tracking-[0.16em] text-white/85">
            <span>Tracewell lab — Islamabad</span>
            <span className="hidden sm:block">Hardware / Firmware / Mechanics</span>
          </figcaption>
        </figure>
      </div>

      <div className="container-x">
        <div className="mt-10 grid grid-cols-2 gap-y-8 border-t border-border py-8 sm:grid-cols-4 sm:divide-x sm:divide-border">
          {facts.map((f) => (
            <div key={f.label} className="sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <p className="font-display text-[1.75rem] leading-none">{f.value}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {f.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
