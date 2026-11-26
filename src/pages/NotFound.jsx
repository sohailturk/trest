import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="container-x py-24 sm:py-32">
      <p className="eyebrow flex items-center gap-2.5">
        <span className="size-1 shrink-0 bg-copper" aria-hidden="true" />
        404
      </p>
      <h1 className="mt-6 max-w-lg text-4xl leading-tight sm:text-5xl">Page not found.</h1>
      <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
        The page you are looking for does not exist or has moved.
      </p>
      <Link to="/" className="link-rule mt-8">
        <ArrowLeft className="size-3.5" />
        Back to home
      </Link>
    </div>
  )
}
