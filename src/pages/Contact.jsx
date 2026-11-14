import { Mail, MapPin, Phone, Clock } from "lucide-react"
import InquiryForm from "@/components/InquiryForm"
import { siteConfig } from "@/config/site"

export default function Contact() {
  const rows = [
    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: Phone, label: "Phone", value: siteConfig.phone },
    { icon: MapPin, label: "Office", value: siteConfig.address },
    { icon: Clock, label: "Hours", value: siteConfig.hours },
  ]
  return (
    <>
      <section className="relative overflow-hidden bg-mask py-16 text-mask-foreground sm:py-20">
        <div className="bg-pcb-grid absolute inset-0" aria-hidden="true" />
        <div className="container-x relative">
          <h1 className="text-4xl font-semibold sm:text-5xl">Start a project</h1>
          <p className="mt-5 max-w-2xl text-lg text-mask-foreground/80">Tell us what you want to build. The more detail you share, the more useful our first reply.</p>
        </div>
      </section>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-12">
        <div className="lg:col-span-7"><InquiryForm /></div>
        <aside className="lg:col-span-5">
          <h2 className="text-xl font-semibold">Contact details</h2>
          <ul className="mt-6 space-y-5">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground"><Icon className="size-5" /></span>
                <div>
                  <p className="text-sm text-muted-foreground">{label}</p>
                  {href ? <a href={href} className="font-medium hover:text-primary">{value}</a> : <p className="font-medium">{value}</p>}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  )
}
