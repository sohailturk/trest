import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export default function CtaBand() {
  return (
    <section className="border-t border-border/70">
      <div className="container-x grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="size-1 shrink-0 bg-copper" aria-hidden="true" />
            Next step
          </p>
          <h2 className="mt-6 max-w-2xl text-4xl leading-[1.02] sm:text-5xl lg:text-[3.75rem]">
            Have a product to build?
          </h2>
        </div>

        <div className="lg:col-span-4">
          <p className="max-w-sm text-sm leading-7 text-muted-foreground">
            Send a short brief: what the product should do, the interfaces involved and when you
            need it. We reply with an approach and the next step.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild size="lg" className="h-11 px-5">
              <Link to="/contact">
                Start a project
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <a href={`mailto:${siteConfig.email}`} className="link-rule">
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
