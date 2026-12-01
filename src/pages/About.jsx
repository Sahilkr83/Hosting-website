import { Globe2, Layers3, ShieldCheck } from 'lucide-react'
import { AnimatedSection, CTASection, FeatureCard, PageHero, SectionHeading, container } from '../components/Experience.jsx'
import InfrastructureVisual from '../components/Infrastructure.jsx'

export default function About() {
  return (
    <>
      <PageHero title="About Serververse" description="One hosting platform for web projects, cloud workloads and multiplayer communities." category="Company" visual={<InfrastructureVisual mode="Network" />} />
      <AnimatedSection className={`${container} py-12`}>
        <SectionHeading title="What the platform brings together" />
        <div className="grid gap-2 sm:grid-cols-3">
          <FeatureCard icon={Layers3} title="Hosting options" description="Choose between web hosting, virtual servers, dedicated hardware and game hosting." to="/services" />
          <FeatureCard icon={Globe2} title="Global infrastructure" description="Explore data center locations across Asia, Europe and North America." to="/locations" />
          <FeatureCard icon={ShieldCheck} title="Traffic protection" description="Review the three filtering stages of the Serververse Shield model." to="/shield" />
        </div>
        <div className="mt-8"><CTASection title="Find the right hosting option" description="Compare services by workload and see what to prepare for deployment." label="Explore services" to="/services" /></div>
      </AnimatedSection>
    </>
  )
}
