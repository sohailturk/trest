import InquiryForm from "@/components/InquiryForm"
import { siteConfig } from "@/config/site"

const rows = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { label: "Office", value: siteConfig.address },
  { label: "Hours", value: siteConfig.hours },
]

export default function Contact() {
  return (
    <>
      <section className="border-b border-border/70">
        <div className="container-x pb-12 pt-14 sm:pb-16 sm:pt-20">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="size-1 shrink-0 bg-copper" aria-hidden="true" />
            Contact
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-5xl leading-[0.95] tracking-[-0.025em] sm:text-6xl lg:col-span-7 lg:text-7xl">
              Start a project
            </h1>
            <p className="max-w-md text-[15px] leading-7 text-muted-foreground lg:col-span-5">
              Tell us what you are building, the interfaces involved and when you need it. We
              reply with an approach and the next step.
            </p>
          </div>
        </div>
      </section>

      <div className="container-x grid gap-12 py-14 sm:py-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <InquiryForm />
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <p className="eyebrow">Direct</p>
          <dl className="mt-5 border-t border-border">
            {rows.map(({ label, value, href }) => (
              <div key={label} className="border-b border-border py-4">
                <dt className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1.5 text-sm">
                  {href ? (
                    <a href={href} className="transition-colors hover:text-copper">{value}</a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 max-w-xs text-sm leading-6 text-muted-foreground">
            For project enquiries, include the product, target volume and timeline. If you already
            have schematics or a specification, mention it in the brief.
          </p>
        </aside>
      </div>
    </>
  )
}
