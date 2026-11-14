import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function CtaBand() {
  return (
    <section className="pb-20 sm:pb-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl bg-mask px-6 py-14 text-mask-foreground sm:px-12">
          <div className="bg-pcb-grid absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold sm:text-4xl">Have a product to build?</h2>
              <p className="mt-3 text-mask-foreground/75">
                Describe what it should do and when you need it. We reply with questions, a rough approach and next steps.
              </p>
            </div>
            <Button asChild size="lg">
              <Link to="/contact">Send us your brief</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
