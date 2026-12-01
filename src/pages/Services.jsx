import { Network, Server } from 'lucide-react'
import { AnimatedSection, CTASection, FeatureCard, PageHero, SectionHeading, container } from '../components/Experience.jsx'
import { ComparisonTable } from '../components/Plans.jsx'
import { hostingProducts } from '../data/platform.js'

export default function Services() {
  return (
    <>
      <PageHero title="Hosting services" description="Compare products for your applications, websites and game worlds." category="Product directory" />
      <AnimatedSection className={`${container} py-12`}>
        <SectionHeading title="Explore the platform" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{[...hostingProducts, { title: 'Bare metal', description: 'Dedicated physical hardware for sustained workloads.', to: '/bare-metal', icon: Server }, { title: 'Network services', description: 'Transit, edge infrastructure and colocation.', to: '/network', icon: Network }].map((product) => <FeatureCard key={product.to} {...product} />)}</div>
        <div className="my-8"><SectionHeading title="Which service fits?" /><ComparisonTable label="Hosting service comparison" columns={['Service', 'Best fit', 'What you manage']} rows={[[ 'Web hosting', 'Websites and stores', 'Site content and settings'], ['VPS', 'Custom applications', 'Operating system and applications'], ['Bare metal', 'Dedicated compute', 'Software stack and resource use'], ['Game hosting', 'Multiplayer worlds', 'Game rules and content']]} /></div>
        <CTASection />
      </AnimatedSection>
    </>
  )
}
