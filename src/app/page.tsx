'use client'
import Navbar from '@/Components/Navbar'
import Hero from '@/Components/Hero'
import { useGlobalContext } from '@/context/GlobalContext'
import About from '@/Components/About'
import Experience from '@/Components/Experience'
import Skills from '@/Components/Skills'
import Certificates from '@/Components/Certificates'
import Contact from '@/Components/Contact'
import Footer from '@/Components/Footer'

export default function Home() {
  const { darkMode } = useGlobalContext()

  const backgroundImage = darkMode
    ? '/backgrounds/dark.webp'
    : '/backgrounds/white.webp'

  return (
    <div
      className={`isolate min-h-screen w-full overflow-x-hidden ${
        darkMode ? 'bg-zinc-950 text-white' : 'bg-stone-100 text-black'
      }`}
    >
      <div
        aria-hidden='true'
        className='pointer-events-none fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat'
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />

      {/* Navbar */}
      <Navbar />

      {/* Resto del contenido */}
      <section className='page-section min-h-[calc(100vh-var(--navbar-height))] min-h-[calc(100dvh-var(--navbar-height))] flex items-center'>
        <Hero />
      </section>
      {/* seccion About */}
      <section className='page-section py-10 sm:py-12 md:py-16'>
        <About/>
      </section>
      {/* seccion Experiencia */}
      <section className='page-section'>
        <Experience />
      </section>
      {/* seccion Skills */}
      <section className='page-section'>
        <Skills />
      </section>
      <Certificates />
      {/* seccion Contact */}
      <section
        id='contact'
        className='page-section min-h-[55vh] px-6 md:px-12 lg:px-20 py-14 md:py-20 flex items-center justify-center'
      >
        <Contact />
      </section>

      <Footer />
    </div>
  )
}
