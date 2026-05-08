import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Featured from './components/Featured'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Gallery from './components/Gallery'
import CurrentlyBuilding from './components/CurrentlyBuilding'
import Contact from './components/Contact'
import Footer from './components/Footer'

const BlogList = lazy(() => import('./pages/BlogList'))
const BlogPost = lazy(() => import('./pages/BlogPost'))

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center bg-bg-dark">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
)

function HomePage() {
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
        <CurrentlyBuilding />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </Suspense>
  )
}

export default App
