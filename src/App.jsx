import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Mission from './components/Mission.jsx'
import Projects from './components/Projects.jsx'
import Founder from './components/Founder.jsx'
import Donate from './components/Donate.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Projects />
        <Founder />
        <Donate />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
