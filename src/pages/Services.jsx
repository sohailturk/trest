import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import SmartImage from "@/components/SmartImage"
import { services, toolGroups, totalCapabilities } from "@/data/services"
import { cn } from "@/lib/utils"

export default function Services() {
  return (
    <>
      <section className="border-b border-border/70">
        <div className="container-x pb-12 pt-14 sm:pb-16 sm:pt-20">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="size-1 shrink-0 bg-copper" aria-hidden="true" />
            Capabilities
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-5xl leading-[0.95] tracking-[-0.025em] sm:text-6xl lg:col-span-7 lg:text-7xl">
              Services
            </h1>
            <div className="lg:col-span-5">
              <p className="max-w-md text-[15px] leading-7 text-muted-foreground">
                Most products need hardware, firmware and mechanical work together. Engage one
                discipline or the whole programme.
              </p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {services.length} disciplines · {totalCapabilities} capabilities · EVT / DVT / PVT
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-12 lg:gap-16 sm:py-16">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Disciplines" className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto pr-2">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Index
            </p>
            <ul className="border-t border-border">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <a
                    href={`#${s.slug}`}
                    className="group flex gap-3 border-b border-border py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="font-display text-xs tabular-nums text-copper/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-5">{s.title}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#tools"
                  className="flex border-b border-border py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Tools and platforms
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <div className="lg:col-span-9">
          <div className="space-y-16 sm:space-y-20">
            {services.map((s, i) => (
              <section key={s.slug} id={s.slug} className="scroll-mt-28 border-t border-border pt-8">
                <div className="grid gap-5 lg:grid-cols-12">
                  <div className="lg:col-span-2">
                    <span className="font-display text-2xl tabular-nums text-copper">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="lg:col-span-10">
                    <h2 className="text-3xl leading-tight sm:text-4xl">{s.title}</h2>
                    <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted-foreground">
                      {s.summary}
                    </p>

                    <div className={cn("mt-8 grid gap-10", s.image && "xl:grid-cols-12")}>
                      <ul
                        className={cn(
                          "grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2",
                          s.image && "xl:col-span-7"
                        )}
                      >
                        {s.items.map((item) => (
                          <li key={item} className="flex gap-2.5 leading-6">
                            <span className="mt-[0.55rem] size-1 shrink-0 bg-copper/60" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {s.image && (
                        <div className="xl:col-span-5">
                          <div className="overflow-hidden rounded-sm border border-border">
                            <SmartImage
                              src={s.image}
                              alt={s.title}
                              label={s.title}
                              className="aspect-[4/3] bg-muted"
                            />
                          </div>
                          {s.gallery.length > 0 && (
                            <div className="mt-3 grid grid-cols-3 gap-3">
                              {s.gallery.slice(0, 3).map((g) => (
                                <div key={g} className="overflow-hidden rounded-sm border border-border">
                                  <SmartImage src={g} alt="" className="aspect-square bg-muted" />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>

          <section id="tools" className="mt-16 scroll-mt-28 border-t border-border pt-8 sm:mt-20">
            <h2 className="text-3xl leading-tight sm:text-4xl">Tools and platforms</h2>
            <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
              The environments we design and develop in.
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              {toolGroups.map((g) => (
                <div key={g.label}>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    {g.label}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm leading-6">
                    {g.tools.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border pt-10 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow">Not sure where to start?</p>
              <p className="mt-3 text-2xl leading-snug">Tell us what the product should do.</p>
            </div>
            <Button asChild size="lg" className="h-11 shrink-0 px-5">
              <Link to="/contact">
                Talk to an engineer
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
