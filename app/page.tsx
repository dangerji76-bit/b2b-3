import { Hero } from '@/components/home/hero'
import { DualRegion } from '@/components/home/dual-region'
import { CoreSystems } from '@/components/home/core-systems'
import { WorkflowScroll } from '@/components/home/workflow-scroll'
import { Testimonials } from '@/components/home/testimonials'
import { CtaBand } from '@/components/cta-band'

export default function HomePage() {
  return (
    <>
      <Hero />
      <DualRegion />
      <CoreSystems />
      <WorkflowScroll />
      <Testimonials />
      <CtaBand />
    </>
  )
}
