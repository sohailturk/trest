import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { ArrowUpRight, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import ThemeToggle from "@/components/ThemeToggle"
import Logo from "@/components/Logo"
import { navLinks } from "@/config/site"
import { cn } from "@/lib/utils"

const linkClass = ({ isActive }) =>
  cn(
    "text-sm transition-colors hover:text-foreground",
    isActive ? "text-foreground" : "text-muted-foreground"
  )

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const links = navLinks.filter((l) => l.to !== "/contact")

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Home" className="text-foreground">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button asChild size="sm" className="ml-1 hidden h-9 px-4 sm:inline-flex">
            <Link to="/contact">
              Start a project
              <ArrowUpRight className="size-3.5" />
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle><Logo /></SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col px-4" aria-label="Mobile">
                {links.map((l) => (
                  <SheetClose asChild key={l.to}>
                    <NavLink
                      to={l.to}
                      end={l.to === "/"}
                      className={({ isActive }) =>
                        cn(
                          "border-b border-border/70 py-4 font-display text-xl transition-colors",
                          isActive ? "text-foreground" : "text-muted-foreground"
                        )
                      }
                    >
                      {l.label}
                    </NavLink>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild className="mt-6">
                    <Link to="/contact">Start a project</Link>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
