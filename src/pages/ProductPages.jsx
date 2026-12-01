import { Link } from 'react-router-dom'
import { Activity, Check, Cpu, Gamepad2, HardDrive, Network, Package, Server, ShieldCheck, SlidersHorizontal, Users } from 'lucide-react'
import { AnimatedSection, CTASection, FeatureCard, LocationCard, PageHero, SectionHeading, container, primary, secondary, surface } from '../components/Experience.jsx'
import InfrastructureVisual from '../components/Infrastructure.jsx'
import { locations } from '../data/platform.js'
import { ComparisonTable, PlanSelector } from '../components/Plans.jsx'
import { games } from '../data/routeDetails.js'
import pages from '../data/site-pages.json'

const specsIcons = [Cpu, HardDrive, Package]

export function ProductPage({ page, details }) {
  const [title, description, specs, uses] = details
  const quote = '/contact?service=' + encodeURIComponent(title)
  const visual = ['/web', '/wordpress', '/woocommerce', '/email', '/domains'].includes(page.path) ? 'Web' : ({ '/s3': 'Storage', '/cloud': 'Cloud' }[page.path] ?? 'Compute')
  const configurations = [
    ['Single service', [{ name: 'Single workload', description: `Start with the requirements for ${uses[0].toLowerCase()}.`, specs, to: quote }]],
    ['Growing usage', [{ name: 'Growing workload', description: `Use a representative deployment to estimate capacity for ${uses[1].toLowerCase()}.`, specs: [specs[0], 'Capacity for traffic growth', 'Recovery and support requirements'], to: quote }]],
  ]
  return (
    <>
      <PageHero title={title} description={description} section={['Services', '/services']} visual={<InfrastructureVisual mode={visual} />}><a className={primary} href="#configuration">Explore configuration</a><Link className={secondary} to={quote}>Request pricing</Link></PageHero>
      <AnimatedSection className={`${container} py-12`}>
        <SectionHeading title="What to size" description="Use these requirements to prepare a configuration and compare quotes." />
        <div className="grid gap-2 sm:grid-cols-3">{specs.map((name, index) => <FeatureCard key={name} title={name} icon={specsIcons[index]} />)}</div>
      </AnimatedSection>
      <div className="border-y border-line bg-[#050505]">
        <AnimatedSection id="configuration" className={`${container} grid gap-6 py-12 md:grid-cols-[1fr_1.4fr]`}>
          <SectionHeading label="Configuration and pricing" title="Start with your workload" description="Choose a configuration type. Exact allocations, regional availability and prices depend on the quote." />
          <PlanSelector options={configurations} />
        </AnimatedSection>
      </div>
      <AnimatedSection className={`${container} py-12`}>
        <SectionHeading title="Compare use cases" />
        <ComparisonTable label={title + ' use cases'} columns={['Use case', 'Confirm before you deploy']} rows={uses.map((item, index) => [item, specs[index]])} />
        <div className="mt-8"><CTASection to={quote} title={`Discuss ${title.toLowerCase()}`} /></div>
      </AnimatedSection>
    </>
  )
}

export function GamingPage({ page, details }) {
  const [description, configuration, operations] = details
  const directory = page.path === '/game-server-hosting'
  const title = page.title.replace(/^Best /, '').split(' — ')[0]
  const quote = '/contact?service=' + encodeURIComponent(title)
  return (
    <>
      <PageHero title={title} description={description} category="Game servers" section={directory ? undefined : ['Game servers', '/game-server-hosting']} visual={<InfrastructureVisual mode="Game" />}><a className={primary} href="#server-config">Configure your server</a><Link className={secondary} to="/locations">Find a region</Link></PageHero>
      <AnimatedSection id="server-config" className={`${container} grid gap-6 py-12 md:grid-cols-[1.05fr_1fr]`}>
        <div><SectionHeading title="Configure your game world" description={configuration} /><FeatureCard icon={Activity} title="Performance checklist" description={operations} /></div>
        <div className={`${surface} p-[18px]`}><h2 className="flex items-center gap-2 text-lg font-extrabold text-white"><SlidersHorizontal size={18} className="text-highlight" aria-hidden="true" /> Server configuration</h2><dl className="mt-3 divide-y divide-line text-sm">{[['Players', 'Estimate peak concurrent sessions'], ['World and add-ons', 'Allow room for saves and custom content'], ['Hosting region', 'Pick the closest location to your group']].map(([label, value]) => <div className="grid gap-1 py-3 sm:grid-cols-[1fr_1.6fr]" key={label}><dt className="font-bold">{label}</dt><dd className="text-muted">{value}</dd></div>)}</dl><Link to={quote} className={`${primary} mt-4`}>Request server pricing</Link></div>
      </AnimatedSection>
      <AnimatedSection className={`${container} border-t border-line py-12`}>
        <SectionHeading title="Host near your players" description="Confirm game availability in your preferred region when requesting a quote." />
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">{locations.map(([name, region]) => <LocationCard key={name} name={name} region={region} />)}</ul>
      </AnimatedSection>
      {(directory || page.path === '/minecraft-hosting') && <AnimatedSection className={`${container} pb-12`}>
        <SectionHeading title={directory ? 'Browse supported games' : 'Prepare your Minecraft server'} />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{directory ? pages.filter(({ path }) => path !== page.path && games[path]).map((game) => <FeatureCard key={game.path} icon={Gamepad2} title={game.title.split(' — ')[0]} description={games[game.path][0]} to={game.path} />) : [['Coordinate calculator', '/tools/coordinates'], ['Message of the day', '/tools/motd'], ['Whitelist editor', '/tools/whitelist']].map(([label, path]) => <FeatureCard key={path} icon={Gamepad2} title={label} to={path} />)}</div>
      </AnimatedSection>}
      {!directory && <div className={`${container} pb-12`}><CTASection title="Explore other games" description="Browse dedicated hosting for survival, roleplay and competitive servers." to="/game-server-hosting" label="Game server catalog" /></div>}
    </>
  )
}

export function NetworkPage({ details, shield }) {
  const [title, description, steps] = details
  return (
    <>
      <PageHero title={title} description={description} section={shield ? ['Infrastructure', '/network'] : undefined} visual={<InfrastructureVisual mode={shield ? 'Shield' : 'Network'} />}><a className={primary} href="#how-it-works">How it works</a><Link className={secondary} to="/locations">View regions</Link></PageHero>
      <AnimatedSection id="how-it-works" className={`${container} py-12`}>
        <SectionHeading title={shield ? 'Traffic filtering layers' : 'Plan your network deployment'} />
        <ol className="grid gap-2 md:grid-cols-3">{steps.map(([name, copy], index) => <li key={name} className={`${surface} p-[18px]`}><span className="text-sm font-bold text-highlight">0{index + 1}</span><h3 className="mt-2 font-extrabold text-white">{name}</h3><p className="mt-2 text-sm text-muted">{copy}</p></li>)}</ol>
        <div className="mt-8 grid gap-2 sm:grid-cols-2"><FeatureCard icon={shield ? Server : ShieldCheck} title={shield ? 'KVM VPS hosting' : 'Serververse Shield'} description={shield ? 'Explore virtual machines with network protection.' : 'See how traffic is filtered before reaching your server.'} to={shield ? '/vps' : '/shield'} /><FeatureCard icon={Network} title="Infrastructure locations" description="Compare the regions available to your application and users." to="/locations" /></div>
        <div className="mt-8"><CTASection title="Discuss your network requirements" /></div>
      </AnimatedSection>
    </>
  )
}

export function LocationsPage() {
  return (
    <>
      <PageHero title="Data Center Locations" description="Choose infrastructure close to your users and verify latency from their networks." category="Global infrastructure" section={['Network', '/network']} visual={<InfrastructureVisual mode="Network" />}><a href="#regions" className={primary}>Browse regions</a></PageHero>
      <AnimatedSection id="regions" className={`${container} py-12`}>
        <SectionHeading title="Regions to consider" />
        <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">{locations.map(([name, region]) => <LocationCard key={name} name={name} region={region} />)}</ul>
        <div className="mt-6 grid gap-2 sm:grid-cols-2"><FeatureCard icon={Users} title="Audience first" description="Choose a region based on where most players, customers or team members connect." /><FeatureCard icon={Check} title="Confirm availability" description="Check the exact workload, capacity and product before committing to a region." /></div>
      </AnimatedSection>
    </>
  )
}
