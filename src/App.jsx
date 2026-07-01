import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
const Scene = lazy(() => import('./components/3d/Scene'))
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Featured from './components/Featured'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Achievements from './components/Achievements'
import Gallery from './components/Gallery'
import CurrentlyBuilding from './components/CurrentlyBuilding'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cursor from './components/ui/Cursor'

const BlogList = lazy(() => import('./pages/BlogList'))
const BlogPost = lazy(() => import('./pages/BlogPost'))

const Loading = () => (
  <div className="min-h-screen flex items-center justify-center" style={{ background: '#06090f' }}>
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
)

function HomePage() {
  return (
    <>
      {/* 3D Canvas — fixed behind everything, loads asynchronously */}
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      {/* HTML content — scrolls over the 3D scene */}
      <div className="page-shell min-h-screen text-text-primary">
        <Cursor />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Featured />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <Achievements />
          <Gallery />
          <CurrentlyBuilding />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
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
