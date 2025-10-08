import React from 'react'
import AboutSection from '@/components/about/about-new'
import Philosophy from '@/components/about/philosophy'
import Journey from '@/components/about/journey'
import OurPrincipals from '@/components/about/our-principals'
import AboutHero from '@/components/about/about-hero'
import MissionVisionCore from '@/components/about/mission-vision-core'



const Aboutpage = () => {
  return (
    <main>
      <AboutHero />
      <AboutSection />
      <Philosophy />
      <MissionVisionCore />
      <OurPrincipals />
      <Journey />
    </main>
  )
}

export default Aboutpage