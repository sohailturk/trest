import SectionHeading from "@/components/SectionHeading"
import SmartImage from "@/components/SmartImage"

const tiles = [
  { src: "/images/schematic-review.jpg", title: "Hardware", text: "Schematics and PCB layout, with signal and power integrity checked before fabrication." },
  { src: "/images/firmware-debug.jpg", title: "Firmware", text: "Bare-metal, RTOS and embedded Linux, brought up and debugged on the target board." },
  { src: "/images/enclosure-printed.jpg", title: "Enclosure", text: "Mechanical design built around the PCB, connectors, display and thermal path." },
  { src: "/images/pcba-inspection.jpg", title: "Production", text: "Assembly files, test fixtures and support for low-volume and volume builds." },
]

export default function Pipeline() {
  return (
    <section className="border-y border-border/70 bg-card py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Integrated engineering"
          title="One team across the whole product."
          description="Hardware, firmware, mechanics and production are designed together. Interfaces are agreed early and problems are found on the bench, not in the field."
        />
        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <figure key={t.title} className="group">
              <div className="overflow-hidden rounded-sm border border-border">
                <SmartImage
                  src={t.src}
                  alt={t.title}
                  className="aspect-[4/3] bg-muted"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-4 flex gap-3">
                <span className="pt-0.5 font-display text-sm tabular-nums text-copper">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <p className="font-medium leading-snug">{t.title}</p>
                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{t.text}</p>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
