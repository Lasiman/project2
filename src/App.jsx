import React from 'react'
import Nav from './components/nav'
import Hero from './components/Hero'
import Trend from './components/Trend'
import Section from './components/Section'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <div className='bg-linear-to-t from-white to-primary/40' >
        <Nav />
        <Hero />
      </div>
      <div className='px-20'>
      <Trend />
      <Section />
      </div>
      <div>
        <img src="/assets/image.png" className='mt-10' />
        <Footer />
      </div>
    </div>
  )
}

export default App
