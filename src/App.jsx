import React from 'react'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/Aboutus'
import Project from './sections/Project'
import Footer from './sections/Footer'
import WorkExperience from './sections/Experience'

function App() {
  return (
    <main className='max-w-7xl mx-auto'>
      <Navbar />
      <Hero/>
      <About/>
      <Project/>
      <WorkExperience/>
      <Footer/>
    </main>
  )
}

export default App