import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Coursework from './components/Coursework.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="ambient min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-site px-5 sm:px-8">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Coursework />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
