import { BrowserRouter, Route, Routes } from "react-router-dom"
import SiteLayout from "@/components/layout/SiteLayout"
import Home from "@/pages/Home"
import Services from "@/pages/Services"
import Projects from "@/pages/Projects"
import ProjectDetail from "@/pages/ProjectDetail"
import Contact from "@/pages/Contact"
import NotFound from "@/pages/NotFound"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
