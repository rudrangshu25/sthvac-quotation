import React from 'react'
import ServiceHero from '@/components/service/service-hero'
import MajorOffer from '@/components/service/major-offer'
import AdvantagesContract from '@/components/service/advantages-contract'

const Servicepage = () => {
  return (
    <section className="relative overflow-hidden">
      <ServiceHero />
      <MajorOffer />
      <AdvantagesContract />
    </section>
  )
}

export default Servicepage