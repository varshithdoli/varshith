import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Featured from './components/Featured'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-primary">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Featured />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
