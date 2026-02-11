import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Brand from './components/Brand'
import Skills from './components/Skills'
import Services from './components/Services'
import Project from './components/Project'
import Experience from './components/Experience'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-[#020c1b] min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Brand />
      <Skills />
      <Services />
      <Project />
      <Experience/>
      <ContactSection/>
      <Footer/>



      
      <main className="pt-32 text-center">
        
      </main>
    </div>
  )
}

export default App