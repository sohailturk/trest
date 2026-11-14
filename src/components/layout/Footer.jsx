import { Link } from "react-router-dom"
import { Mail, MapPin, Phone, Clock } from "lucide-react"
import Logo from "@/components/Logo"
import { siteConfig, navLinks } from "@/config/site"
import { services } from "@/data/services"

export default function Footer() {
  return (
    <footer className="bg-mask text-mask-foreground">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo className="text-mask-foreground" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mask-foreground/70">{siteConfig.description}</p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-sm font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-mask-foreground/75">
            {navLinks.map((l) => (
              <li key={l.to}><Link className="hover:text-copper" to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
          <h3 className="mt-8 text-sm font-semibold">Disciplines</h3>
          <ul className="mt-4 space-y-2 text-sm text-mask-foreground/75">
            {services.slice(0, 4).map((s) => (
              <li key={s.slug}><Link className="hover:text-copper" to={`/services#${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-sm font-semibold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-mask-foreground/75">
            <li className="flex gap-2.5"><Mail className="mt-0.5 size-4 shrink-0 text-copper" /><a className="hover:text-copper" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li className="flex gap-2.5"><Phone className="mt-0.5 size-4 shrink-0 text-copper" />{siteConfig.phone}</li>
            <li className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-copper" />{siteConfig.address}</li>
            <li className="flex gap-2.5"><Clock className="mt-0.5 size-4 shrink-0 text-copper" />{siteConfig.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 text-xs text-mask-foreground/60">
          © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
