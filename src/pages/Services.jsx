import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import ServiceIcon from "@/components/ServiceIcon"
import SmartImage from "@/components/SmartImage"
import SectionHeading from "@/components/SectionHeading"
import { services, toolGroups } from "@/data/services"

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden bg-mask py-16 text-mask-foreground sm:py-20">
        <div className="bg-pcb-grid absolute inset-0" aria-hidden="true" />
        <div className="container-x relative">
          <h1 className="max-w-3xl text-4xl font-semibold sm:text-5xl">Services and capabilities</h1>
          <p className="mt-5 max-w-2xl text-lg text-mask-foreground/80">
            Pick one discipline or combine several. Most projects touch hardware, firmware and mechanics together.
          </p>
        </div>
      </section>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-12">
        {/* Sticky index (desktop) */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Disciplines" className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <ul className="space-y-1 border-l">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`#${s.slug}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#tools" className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-muted-foreground hover:border-primary hover:text-foreground">
                  Tools and platforms
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <div className="space-y-20 lg:col-span-9">
          {services.map((s) => (
            <section key={s.slug} id={s.slug} className="scroll-mt-24">
              <div className="grid gap-8 xl:grid-cols-5">
                <div className="xl:col-span-3">
                  <span className="mb-4 grid size-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                    <ServiceIcon name={s.icon} className="size-5" />
                  </span>
                  <h2 className="text-2xl font-semibold sm:text-3xl">{s.title}</h2>
                  <p className="mt-3 text-muted-foreground">{s.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li key={item}>
                        <Badge variant="outline" className="h-auto whitespace-normal px-2.5 py-1 text-left text-[13px] font-normal">
                          {item}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="xl:col-span-2">
                  <SmartImage src={s.image} alt={s.title} label={s.title} className="aspect-[4/3] rounded-xl border" />
                  {s.gallery.length > 0 && (
                    <div className="mt-3 grid grid-cols-3 gap-3">
                      {s.gallery.slice(0, 3).map((g) => (
                        <SmartImage key={g} src={g} alt="" className="aspect-square rounded-lg border" />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          ))}

          <section id="tools" className="scroll-mt-24 rounded-2xl border bg-card p-6 sm:p-8">
            <SectionHeading title="Tools and platforms" description="What we design and develop in." />
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {toolGroups.map((g) => (
                <div key={g.label}>
                  <h3 className="text-base font-semibold">{g.label}</h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    {g.tools.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-col items-start gap-4 rounded-2xl bg-mask p-8 text-mask-foreground sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-xl font-semibold font-display">Not sure which of these your product needs?</p>
            <Button asChild size="lg"><Link to="/contact">Talk to an engineer</Link></Button>
          </div>
        </div>
      </div>
    </>
  )
}
