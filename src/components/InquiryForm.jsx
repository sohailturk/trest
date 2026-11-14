import { useState } from "react"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { siteConfig, projectCategories } from "@/config/site"

const budgets = ["Under $5k", "$5k – $20k", "$20k – $50k", "$50k+", "Not sure yet"]
const empty = { name: "", email: "", company: "", project_type: "", budget: "", message: "" }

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
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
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
      <div className="rounded-xl border bg-card p-8 text-center" role="status">
        <h3 className="text-xl font-semibold">Brief ready to send</h3>
        <p className="mt-2 text-muted-foreground">
          Your email app should have opened with the brief filled in — press send there. If nothing opened, email us directly at{" "}
          <a className="text-primary hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>Write another</Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-xl border bg-card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" required value={values.name} onChange={set("name")} autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required value={values.email} onChange={set("email")} autoComplete="email" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="company">Company (optional)</Label>
        <Input id="company" value={values.company} onChange={set("company")} autoComplete="organization" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="project_type">What do you need?</Label>
          <Select value={values.project_type} onValueChange={setValue("project_type")}>
            <SelectTrigger id="project_type" className="w-full"><SelectValue placeholder="Choose a discipline" /></SelectTrigger>
            <SelectContent>
              {projectCategories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="budget">Budget range</Label>
          <Select value={values.budget} onValueChange={setValue("budget")}>
            <SelectTrigger id="budget" className="w-full"><SelectValue placeholder="Choose a range" /></SelectTrigger>
            <SelectContent>
              {budgets.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Project brief</Label>
        <Textarea
          id="message" required rows={6} value={values.message} onChange={set("message")}
          placeholder="What should the product do? Include target volume, timeline, interfaces and anything you already have."
        />
      </div>
      <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
        {sending && <Loader2 className="animate-spin" />} {sending ? "Sending" : "Send brief"}
      </Button>
    </form>
  )
}
