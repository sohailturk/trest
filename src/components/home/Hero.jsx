import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import SmartImage from "@/components/SmartImage"
import { siteConfig } from "@/config/site"

/* Copper traces that route in once on load, ending at pads near the photo. */
function Traces() {
  const paths = [
    { d: "M0 120H210L250 160H520L560 200H760", delay: "0.2s" },
    { d: "M0 300H140L190 350H430L470 310H760", delay: "0.6s" },
    { d: "M0 470H260L310 420H600L640 460H760", delay: "1s" },
    { d: "M120 700V560L170 510H380", delay: "1.4s" },
  ]
  const pads = [[760, 200], [760, 310], [760, 460], [380, 510]]
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="var(--copper)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
        {paths.map((p, i) => (
          <path key={i} d={p.d} pathLength="1" className="trace" style={{ "--delay": p.delay }} />
        ))}
      </g>
      <g fill="var(--copper)">
        {pads.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" className="pad" style={{ "--delay": `${2.2 + i * 0.3}s` }} />
        ))}
      </g>
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-mask text-mask-foreground">
      <div className="bg-pcb-grid absolute inset-0 -z-10" aria-hidden="true" />
      <Traces />

      <div className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            Your embedded product, from schematic to production.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mask-foreground/80">
            {siteConfig.name} designs the board, writes the firmware and engineers the enclosure, then helps you build it. Send us a brief and we will tell you what it takes.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/contact">Start a project <ArrowRight /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/25 bg-transparent text-mask-foreground hover:bg-white/10 hover:text-mask-foreground dark:bg-transparent dark:hover:bg-white/10">
              <Link to="/projects">See our work</Link>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <SmartImage
            src="/images/pcb-traces.jpg"
            alt="Close-up of a green printed circuit board with copper traces"
            loading="eager"
            className="aspect-[4/5] rounded-2xl border border-white/15 shadow-2xl shadow-black/40"
          />
          <SmartImage
            src="/images/board-probing.jpg"
            alt="Engineer probing a board on the test bench"
            loading="eager"
            className="absolute -bottom-6 -left-4 w-40 rounded-xl border-4 border-mask shadow-xl sm:-left-8 sm:w-56 aspect-[4/3]"
          />
        </div>
      </div>
    </section>
  )
}
