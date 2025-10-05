import Hero from '@/components/home/Hero'
import Client from '@/components/home/Client'
import Gallery from '@/components/home/Gallery'
import AboutTeaser from '@/components/home/About_Teaser'
import {WhyChooseUsSection} from '@/components/home/why-choose-us'
import {SpecialtySection} from '@/components/home/specialty'
import React from 'react'

const Homepage = () => {
  return (
    <div>
      <Hero />
      <AboutTeaser />
      <WhyChooseUsSection />
      <SpecialtySection />
      <Gallery />
      <Client />
      
    </div>
  )
}

export default Homepage