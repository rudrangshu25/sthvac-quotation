import Hero from '@/components/home/Hero'
import Client from '@/components/home/Client'
import Gallery from '@/components/home/Gallery'
import AboutTeaser from '@/components/home/About_Teaser'
import {WhyChooseUsSection} from '@/components/home/why-choose-us'
import {SpecialtySection} from '@/components/home/specialty'
import {WhatWeOfferSection} from '@/components/home/what-we-offer'
import GoogleReviews from '@/components/home/reviews'
import React from 'react'

const Homepage = () => {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <AboutTeaser />
      <WhatWeOfferSection />
      <WhyChooseUsSection />
      <SpecialtySection />
      <Gallery />
      <Client />
      <GoogleReviews />
      
    </div>
  );
}

export default Homepage