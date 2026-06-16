import './App.css'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import About from './Components/About/About'
import Timeline from './Components/Timeline/Timeline'
import Publications from './Components/Publications/Publications'
import Stories from './Components/Stories/Stories'
import MediaGallery from './Components/MediaGallery/MediaGallery'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import ScrollProgress from './Components/ScrollProgress/ScrollProgress'
import BackToTop from './Components/BackToTop/BackToTop'
import ScrollReveal from './Components/ScrollReveal/ScrollReveal'
import CustomCursor from './Components/CustomCursor/CustomCursor'

function App() {
  return (
    <>
      <ScrollProgress />
      <ScrollReveal />
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Publications />
      <Stories />
      <MediaGallery />
      <Testimonials />
      <Contact />
      <BackToTop />
      <Footer />
    </>
  )
}

export default App
