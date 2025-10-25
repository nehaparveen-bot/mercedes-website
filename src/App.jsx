import React from 'react'
import Navbar from './components/Navbar'
import Carousel from './components/Carousel'
import Footer from './components/Footer'
import Landing from './components/Landing'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Landing/>
      <Carousel/>
      <Footer/>
    </div>
  )
}

export default App
