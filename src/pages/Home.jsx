import Hero from "@/components/home/Hero"
import ToolsStrip from "@/components/home/ToolsStrip"
import ServicesGrid from "@/components/home/ServicesGrid"
import Pipeline from "@/components/home/Pipeline"
import Process from "@/components/home/Process"
import FeaturedProjects from "@/components/home/FeaturedProjects"
import CtaBand from "@/components/home/CtaBand"

export default function Home() {
  return (
    <>
      <Hero />
      <ToolsStrip />
      <ServicesGrid />
      <Pipeline />
      <Process />
      <FeaturedProjects />
      <CtaBand />
    </>
  )
}
