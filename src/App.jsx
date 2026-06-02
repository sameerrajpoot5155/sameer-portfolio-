/**
 * App — root layout composing all portfolio sections, navbar, and footer.
 */
import { Navbar } from './components/layout/Navbar.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp.jsx'
import { HeroSection } from './components/sections/HeroSection.jsx'
import { AboutSection } from './components/sections/AboutSection.jsx'
import { ExperienceSection } from './components/sections/ExperienceSection.jsx'
import { ProjectsSection } from './components/sections/ProjectsSection.jsx'
import { SkillsSection } from './components/sections/SkillsSection.jsx'
import { ContactSection } from './components/sections/ContactSection.jsx'
import { ProfileLightboxProvider } from './context/ProfileLightboxContext.jsx'

function App() {
  return (
    <ProfileLightboxProvider>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </ProfileLightboxProvider>
  )
}

export default App
