import SectionHeading from "@/components/SectionHeading"
import SmartImage from "@/components/SmartImage"

const tiles = [
  { src: "/images/schematic-review.jpg", title: "Hardware", text: "Schematics and PCBs, with analysis before fabrication." },
  { src: "/images/firmware-debug.jpg", title: "Firmware", text: "Bare-metal, RTOS and embedded Linux, brought up on your board." },
  { src: "/images/enclosure-printed.jpg", title: "Enclosure", text: "Mechanical design that fits the PCB, connectors and cooling." },
  { src: "/images/pcba-inspection.jpg", title: "Production", text: "Assembly, test fixtures and low-volume builds." },
]

export default function Pipeline() {
  return (
    <section className="border-y bg-card py-20 sm:py-24">
      <div className="container-x">
        <SectionHeading
          title="One team across the whole product"
          description="When hardware, firmware and mechanics are designed together, problems surface on the bench instead of in the field."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t) => (
            <figure key={t.title}>
              <SmartImage src={t.src} alt={t.title} className="aspect-[4/3] rounded-xl" />
              <figcaption className="mt-4">
                <p className="font-display text-lg font-semibold">{t.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
