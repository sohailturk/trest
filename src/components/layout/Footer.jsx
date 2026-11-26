import { Link } from "react-router-dom"
import Logo from "@/components/Logo"
import { siteConfig, navLinks } from "@/config/site"
import { services } from "@/data/services"

const headingClass = "text-[11px] font-medium uppercase tracking-[0.18em] text-mask-foreground/55"
const linkClass = "text-sm text-mask-foreground/65 transition-colors hover:text-copper"

export default function Footer() {
  return (
    <footer className="bg-mask text-mask-foreground">
      <div className="container-x grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-20">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-6 text-mask-foreground/55">
            {siteConfig.description}
          </p>
        </div>

        <div className="md:col-span-2">
          <h3 className={headingClass}>Company</h3>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.to}><Link className={linkClass} to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className={headingClass}>Disciplines</h3>
          <ul className="mt-5 space-y-2.5">
            {services.slice(0, 4).map((s) => (
              <li key={s.slug}>
                <Link className={linkClass} to={`/services#${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className={headingClass}>Contact</h3>
          <ul className="mt-5 space-y-2.5 text-sm text-mask-foreground/65">
            <li>
              <a className={linkClass} href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>{siteConfig.phone}</li>
            <li>{siteConfig.address}</li>
            <li className="text-mask-foreground/55">{siteConfig.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-mask-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}</p>
          <div className="flex items-center gap-6">
            <a className="transition-colors hover:text-copper" href={siteConfig.social.linkedin}>LinkedIn</a>
            <a className="transition-colors hover:text-copper" href={siteConfig.social.github}>GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
