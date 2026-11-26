import { useState } from "react"
import { toast } from "sonner"
import { ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { siteConfig, projectCategories } from "@/config/site"

const budgets = ["Under $5k", "$5k – $20k", "$20k – $50k", "$50k+", "Not sure yet"]
const empty = { name: "", email: "", company: "", project_type: "", budget: "", message: "" }
const labelClass = "text-[10px] uppercase tracking-[0.14em] text-muted-foreground"

export default function InquiryForm() {
  const [values, setValues] = useState(empty)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }))
  const setValue = (key) => (val) => setValues((v) => ({ ...v, [key]: val }))

  async function onSubmit(e) {
    e.preventDefault()
    setSending(true)
    try {
      const lines = [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        values.company && `Company: ${values.company}`,
        values.project_type && `Discipline: ${values.project_type}`,
        values.budget && `Budget: ${values.budget}`,
        "",
        values.message,
      ].filter((l) => l !== false && l !== "")
      const subject = encodeURIComponent(`Project enquiry from ${values.name}`)
      const body = encodeURIComponent(lines.join("\n"))
      // Open the mailto link in a new tab/window so the user stays on the page
      // and can see the confirmation state below instead of being navigated away.
      window.open(`mailto:${siteConfig.email}?subject=${subject}&body=${body}`, "_blank")
      setSent(true)
      setValues(empty)
    } catch (err) {
      toast.error("Your message was not sent", { description: err.message })
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <div className="rounded-sm border border-border bg-card p-8" role="status">
        <p className="eyebrow">Brief ready</p>
        <h3 className="mt-4 text-2xl leading-snug">Your email app should be open.</h3>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
          Press send there to deliver the brief. If nothing opened, email us directly at{" "}
          <a className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
          Write another brief
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-sm border border-border bg-card p-6 sm:p-8">
      <div className="border-b border-border pb-6">
        <h2 className="text-2xl leading-snug">Project brief</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          A few details are enough to start.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name" className={labelClass}>Name</Label>
            <Input id="name" required value={values.name} onChange={set("name")} autoComplete="name" className="h-10 rounded-sm bg-background" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className={labelClass}>Email</Label>
            <Input id="email" type="email" required value={values.email} onChange={set("email")} autoComplete="email" className="h-10 rounded-sm bg-background" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="company" className={labelClass}>Company (optional)</Label>
          <Input id="company" value={values.company} onChange={set("company")} autoComplete="organization" className="h-10 rounded-sm bg-background" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="project_type" className={labelClass}>What do you need?</Label>
            <Select value={values.project_type} onValueChange={setValue("project_type")}>
              <SelectTrigger id="project_type" className="h-10 w-full rounded-sm bg-background">
                <SelectValue placeholder="Choose a discipline" />
              </SelectTrigger>
              <SelectContent>
                {projectCategories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="budget" className={labelClass}>Budget range</Label>
            <Select value={values.budget} onValueChange={setValue("budget")}>
              <SelectTrigger id="budget" className="h-10 w-full rounded-sm bg-background">
                <SelectValue placeholder="Choose a range" />
              </SelectTrigger>
              <SelectContent>
                {budgets.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message" className={labelClass}>Project brief</Label>
          <Textarea
            id="message"
            required
            rows={6}
            value={values.message}
            onChange={set("message")}
            className="rounded-sm bg-background"
            placeholder="What should the product do? Include target volume, timeline, interfaces and anything you already have."
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-muted-foreground">
          This opens your email client with the brief filled in.
        </p>
        <Button type="submit" size="lg" disabled={sending} className="h-11 shrink-0 px-5">
          {sending && <Loader2 className="animate-spin" />}
          {sending ? "Sending" : "Send brief"}
          {!sending && <ArrowRight className="size-4" />}
        </Button>
      </div>
    </form>
  )
}
