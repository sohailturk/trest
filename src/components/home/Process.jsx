import SectionHeading from "@/components/SectionHeading"
import SmartImage from "@/components/SmartImage"
import { processSteps } from "@/data/services"

export default function Process() {
  return (
    <section className="bg-mask py-20 text-mask-foreground sm:py-24">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            light
            title="How a project runs"
            description="Five stages, each ending in something you can review. You always know what has been built and what comes next."
          />
          <SmartImage
            src="/images/bench-testing.jpg"
            alt="Two engineers testing a prototype on a lab bench"
            className="mt-10 hidden aspect-[4/3] rounded-xl border border-white/15 lg:block"
          />
        </div>

        <ol className="space-y-0 lg:col-span-7">
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-10 last:pb-0">
              {i < processSteps.length - 1 && (
                <span className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] w-px bg-copper/40" aria-hidden="true" />
              )}
              <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-copper bg-mask font-display text-sm font-semibold text-copper">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-1.5 max-w-lg leading-relaxed text-mask-foreground/75">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
