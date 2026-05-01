import React from 'react'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyChoose from './components/WhyChoose'
import ShopByCategory from './components/ShopByCategory'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

const MainBody = () => {
  return (
    <>
     <Header/>
     <Navbar/>
     <Hero/>
     <WhyChoose/>
     <ShopByCategory/>
     <Testimonials/>
     <Footer/>
    </>
  )
}

export default MainBody