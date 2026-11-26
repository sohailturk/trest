import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import SectionHeading from "@/components/SectionHeading"
import { processSteps } from "@/data/services"

export default function Process() {
  return (
    <section className="bg-mask py-20 text-mask-foreground sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            light
            eyebrow="Process"
            title="How a project runs."
            description="Five stages, each ending in something you can review. You always know what has been built and what comes next."
          />
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-medium transition-colors hover:border-white/70"
          >
            Discuss a project
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <ol className="border-t border-white/15 lg:col-span-8">
          {processSteps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/15 py-6 sm:grid-cols-[4rem_1fr] sm:gap-8 sm:py-7"
            >
              <span className="font-display text-xl tabular-nums text-copper">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="sm:grid sm:grid-cols-12 sm:gap-6">
                <h3 className="font-display text-xl leading-snug sm:col-span-4">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-mask-foreground/60 sm:col-span-8 sm:mt-0.5">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
