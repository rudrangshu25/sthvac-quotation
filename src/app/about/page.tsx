import React from 'react'
import AboutSection from '@/components/about/about-new'
import Philosophy from '@/components/about/philosophy'
import Journey from '@/components/about/journey'
import OurPrincipals from '@/components/about/our-principals'
import AdvantagesContract from '@/components/about/advantages-contract'



const Aboutpage = () => {
  return (
    <main>
      

      <AboutSection />
      <Philosophy />
      <OurPrincipals />
      <Journey />
      <AdvantagesContract />
    </main>
  )
}

export default Aboutpage