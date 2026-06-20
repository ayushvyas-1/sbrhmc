import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Products from './components/Products'
import Services from './components/Services'
import Capacity from './components/Capacity'
import Industries from './components/Industries'
import Compounds from './components/Compounds'
import MissionVision from './components/MissionVision'
import Gallery from './components/Gallery'
import EnquiryForm from './components/EnquiryForm'
import Footer from './components/Footer'
import useSmoothScroll from './hooks/useSmoothScroll'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Products />
        <Services />
        <Capacity />
        <Industries />
        <Compounds />
        <MissionVision />
        <Gallery />
        <EnquiryForm />
      </main>
      <Footer />
    </>
  )
}
