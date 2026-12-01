import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { Cable, Cloud, Cpu, Gamepad2, Globe2, Layers3, MapPin, Network, Server, ShieldCheck, Terminal } from 'lucide-react'
import { FAQAccordion } from '../components/Experience.jsx'
import TransitShowcase from '../components/TransitShowcase.jsx'
import ShieldShowcase from '../components/ShieldShowcase.jsx'
import CreatorReviews from '../components/CreatorReviews.jsx'
import { locations, questions } from '../data/platform.js'

const RotatingGlobe = lazy(() => import('../components/RotatingGlobe.jsx'))
const wrap = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10'
const section = `${wrap} py-16 sm:py-24`
const strongLink = 'inline-flex min-h-12 items-center justify-center rounded-[8px] bg-accent px-5 py-2.5 text-sm font-extrabold text-canvas transition hover:bg-highlight'
const quietLink = 'inline-flex min-h-12 items-center justify-center rounded-[8px] border border-white/18 px-5 py-2.5 text-sm font-bold text-ink transition hover:border-highlight/55 hover:bg-white/5'

const equipment = {
  Compute: { icon: Server, heading: 'Virtual and dedicated servers', copy: 'Run your own OS, application stack or game server.', to: '/vps', action: 'Explore VPS hosting' },
  Network: { icon: Network, heading: 'A public endpoint for your own server', copy: 'Connect hardware you already manage through Serververse Transit.', to: '/nt', action: 'Explore Transit' },
  Shield: { icon: ShieldCheck, heading: 'Three layers of traffic filtering', copy: 'See what happens before traffic reaches your origin.', to: '/shield', action: 'Explore Shield' },
}

const services = [
  { icon: Globe2, name: 'Web hosting', description: 'Publish a site or store and manage its domains, databases and inboxes.', path: '/web', color: 'text-[#d4e3aa]', links: [['WordPress', '/wordpress'], ['Business email', '/email'], ['Domains', '/domains']] },
  { icon: Cloud, name: 'Cloud & compute', description: 'Choose KVM VPS, dedicated hardware or storage for your own stack.', path: '/cloud', color: 'text-[#a8c9c2]', links: [['KVM VPS', '/vps'], ['Bare metal', '/bare-metal'], ['Object storage', '/s3']] },
  { icon: Gamepad2, name: 'Game servers', description: 'Keep a shared world online for survival, roleplay or competitive play.', path: '/game-server-hosting', color: 'text-[#dfbc91]', links: [['Minecraft', '/minecraft-hosting'], ['FiveM', '/fivem-hosting'], ['Palworld', '/palworld-hosting'], ['Hytale', '/hytale-hosting']] },
  { icon: Cable, name: 'Network services', description: 'Connect your own equipment or add filtering closer to users.', path: '/network', color: 'text-[#c9bed7]', links: [['Transit', '/nt'], ['Shield', '/shield'], ['Edge', '/edge'], ['Colocate', '/colocate'], ['AI compute', '/ai-compute']] },
]

const stack = [
  { icon: Layers3, title: 'Web control panels', description: 'Manage site files, databases and domain settings from your hosting panel.', to: '/web' },
  { icon: Terminal, title: 'Linux and Windows templates', description: 'Pick an operating system for your KVM VPS and configure it with root access.', to: '/vps' },
  { icon: Cpu, title: 'AMD Ryzen hardware', description: 'Choose processor, memory and drive capacity for dedicated workloads.', to: '/bare-metal' },
]

const resources = [
  ['Deployment', '/services'],
  ['Backups and migrations', '/migrate'],
  ['Minecraft mods and plugins', '/minecraft-hosting'],
  ['Server tools', '/tools'],
]

function HomeHeading({ label, title, description }) {
  return (
    <div className="max-w-[660px]">
      {label && <p className="home-kicker mb-4">{label}</p>}
      <h2 className="home-heading">{title}</h2>
      {description && <p className="mt-4 max-w-[530px] text-[17px] leading-relaxed text-muted">{description}</p>}
    </div>
  )
}

function Hero() {
  const [view, setView] = useState('Compute')
  const { icon, heading, copy, to, action } = equipment[view]
  const Icon = icon
  return (
    <section className="border-b border-line" aria-labelledby="home-title">
      <div className={`${wrap} grid items-center gap-10 py-12 sm:pt-17 sm:pb-16 lg:grid-cols-[1fr_1.06fr] lg:gap-14`}>
        <div className="min-w-0">
          <p className="home-kicker mb-5 flex items-center gap-3"><span aria-hidden="true" className="h-px w-7 bg-accent" /> Hosting across Asia, Europe and North America</p>
          <h1 id="home-title" className="max-w-[640px] text-[clamp(2.75rem,8vw,4.75rem)] leading-[.99] font-extrabold tracking-[-.068em] text-white lg:text-[clamp(3.75rem,5.6vw,5.05rem)]">Websites.<br />Servers.<br /><span className="text-accent">Game worlds.</span></h1>
          <p className="mt-6 max-w-[410px] text-[17px] leading-[1.65] text-muted">Host a site, deploy a KVM VPS or keep a multiplayer world online. Choose a location close to the people who use it.</p>
          <div className="mt-7 flex flex-wrap gap-2.5"><a className={strongLink} href="#plans">Browse hosting</a><a className={quietLink} href="#locations">See locations</a></div>
        </div>
        <figure className="min-w-0 overflow-hidden rounded-[12px] border border-line bg-panel">
          <div className="relative overflow-hidden bg-raised">
            <img className="block aspect-[1.5] w-full object-cover object-[65%_48%] saturate-60" src="/media/home/server-racks.webp" width="1440" height="956" fetchPriority="high" alt="A row of server cabinets inside the NERSC data center" />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/48 to-transparent" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 rounded-[4px] bg-black/75 px-2 py-1 text-[11px] font-semibold text-white sm:bottom-4 sm:left-4">Server room at NERSC · Derrick Coetzee</span>
          </div>
          <figcaption className="border-t border-line p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 border-b border-line" role="group" aria-label="Infrastructure views">
              {Object.keys(equipment).map((name) => <button key={name} type="button" onClick={() => setView(name)} aria-pressed={view === name} className={`min-h-9 border-b-2 pb-2 text-sm font-bold transition ${view === name ? 'border-accent text-highlight' : 'border-transparent text-muted hover:text-white'}`}>{name}</button>)}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3" aria-live="polite">
              <div className="flex items-start gap-3"><Icon className="mt-0.5 shrink-0 text-highlight" size={18} aria-hidden="true" /><div><p className="text-sm font-extrabold text-white">{heading}</p><p className="mt-1 text-sm leading-relaxed text-muted">{copy}</p></div></div>
              <Link className="text-sm font-bold text-highlight underline-offset-4 hover:underline" to={to}>{action}</Link>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function HostingCatalog() {
  return (
    <section id="plans" className={section}>
      <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <HomeHeading label="Hosting catalog" title="Choose what you want to run." />
        <Link to="/services" className="w-fit border-b border-highlight/55 pb-1.5 text-sm font-bold text-highlight hover:border-highlight">Compare all services</Link>
      </div>
      <ul className="border-y border-line">
        {services.map(({ icon, name, description, path, color, links }) => {
          const Icon = icon
          return (
            <li key={path} className="grid gap-4 border-b border-line px-0 py-5 transition last:border-b-0 hover:bg-white/[.025] sm:px-2 md:grid-cols-[minmax(170px,1fr)_1.3fr_1.2fr] md:items-center md:gap-5">
              <Link to={path} className="group flex w-fit items-center gap-3 text-base font-extrabold text-white sm:text-lg"><span className={`grid size-10 shrink-0 place-items-center rounded-[7px] border border-line bg-panel ${color}`}><Icon size={19} aria-hidden="true" /></span><span className="underline-offset-4 group-hover:underline">{name}</span></Link>
              <p className="max-w-[380px] text-sm leading-relaxed text-muted">{description}</p>
              <div className="flex flex-wrap gap-x-3 gap-y-2 md:justify-end">{links.map(([label, to]) => <Link key={to} className="border-b border-line pb-0.5 text-sm text-ink underline-offset-4 hover:border-highlight hover:text-highlight" to={to}>{label}</Link>)}</div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Coverage() {
  return (
    <section id="locations" className="border-y border-line bg-[#151a17]">
      <div className={`${section} grid items-center gap-8 md:grid-cols-[1fr_0.95fr] lg:gap-20`}>
        <div>
          <HomeHeading label="Network coverage" title="Host close to your players." description="Pick a region for your audience. Availability varies by product and configuration." />
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {locations.map(([city, region]) => <li key={city} className="flex items-center gap-2 border-t border-white/13 py-2.5 text-sm"><MapPin size={14} className="shrink-0 text-[#aec9bb]" aria-hidden="true" /><span className="font-bold text-ink">{city}</span>{region !== city && <span className="ml-auto text-right text-faint">{region}</span>}</li>)}
          </ul>
          <Link to="/locations" className={`${quietLink} mt-5`}>View all locations</Link>
        </div>
        <Suspense fallback={<div aria-hidden="true" className="mx-auto aspect-square w-full max-w-[420px]" />}><RotatingGlobe /></Suspense>
      </div>
    </section>
  )
}

function NetworkServices() {
  return (
    <div className={section}>
      <section id="transit" className="scroll-mt-4">
        <div className="mb-8 grid items-end gap-4 lg:grid-cols-[1.05fr_.75fr] lg:gap-14">
          <HomeHeading label="Network services" title="Keep your hardware. Change how it connects." />
          <p className="text-[17px] leading-relaxed text-muted">Serververse Transit connects a server you manage to a public IPv4 address or a protected game port through an encrypted tunnel.</p>
        </div>
        <TransitShowcase />
      </section>
      <section id="shield" className="home-shield mt-14 scroll-mt-4 border-t border-line pt-12 sm:mt-20 sm:pt-16">
        <div className="mb-8 grid items-end gap-4 lg:grid-cols-[1.05fr_.75fr] lg:gap-14">
          <HomeHeading label="Serververse Shield" title="Protect the path to your server." />
          <p className="text-[17px] leading-relaxed text-muted">Follow incoming traffic through three layers of DDoS protection before it reaches your origin.</p>
        </div>
        <ShieldShowcase />
      </section>
    </div>
  )
}

function Technology() {
  return (
    <section id="technology" className="home-paper border-y border-[#e1e0d5]">
      <div className={`${section} grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
        <div>
          <HomeHeading label="Technology" title="Panels, operating systems and hardware." description="Choose the tools you manage and the hardware underneath them." />
          <Link to="/partner" className="mt-5 inline-flex border-b border-[#3c4e35]/55 pb-1 text-sm font-extrabold text-[#304529] hover:border-[#304529]">Explore technology partners</Link>
        </div>
        <ul className="border-y border-[#c2c6b9]" id="partners">
          {stack.map(({ icon, title, description, to }) => {
            const Icon = icon
            return (
              <li key={to} className="border-b border-[#c2c6b9] last:border-b-0">
                <Link to={to} className="group flex gap-4 px-1 py-5 transition hover:bg-[#e2e5d8]"><Icon size={20} className="mt-0.5 shrink-0 text-[#405637]" aria-hidden="true" /><span><strong className="block text-lg font-extrabold text-[#171c14] underline-offset-4 group-hover:underline">{title}</strong><span className="mt-1 block text-sm leading-relaxed text-[#495046]">{description}</span></span></Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default function Hosting() {
  return (
    <>
      <Hero />
      <HostingCatalog />
      <Coverage />
      <NetworkServices />
      <Technology />
      <section id="creators" className={section}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><HomeHeading label="Creators Corner" title="What creators say about us." /><Link to="/sponsor" className={quietLink}>View sponsorships</Link></div>
        <CreatorReviews />
        <div className="mt-10 grid items-center gap-6 border-t border-line pt-8 md:grid-cols-[1.2fr_.8fr] lg:gap-12">
          <video src="/media/minecraft-creator.mp4" className="aspect-video w-full rounded-[12px] border border-line bg-black object-contain" controls preload="metadata" playsInline aria-label="Minecraft creator video" />
          <div><h3 className="text-[26px] font-extrabold tracking-tight text-white">Minecraft in action</h3><p className="mt-2 max-w-[340px] leading-relaxed text-muted">Watch a community gameplay clip, then see what it takes to host your own world.</p><Link to="/minecraft-hosting" className={`${quietLink} mt-5`}>Explore Minecraft hosting</Link></div>
        </div>
      </section>
      <section id="faq" className={`${section} grid gap-8 border-t border-line lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
        <div>
          <HomeHeading label="Hosting help" title="Before you deploy." description="Answers about hosting options, regions, billing and network protection." />
          <div className="mt-4 flex flex-wrap gap-2"><Link to="/faq" className={quietLink}>All FAQs</Link><Link to="/trust" className={quietLink} id="reviews">Trust center</Link></div>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">{resources.map(([label, to]) => <li key={to}><Link to={to} className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-highlight">{label}</Link></li>)}</ul>
        </div>
        <FAQAccordion questions={questions} />
      </section>
      <section id="get-started" className={`${wrap} pb-16 sm:pb-24`}>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[12px] border border-white/10 bg-[#20261b] p-6 sm:p-10">
          <HomeHeading title="Plan your next deployment." description="Tell us what you’re hosting, how many people you expect, and where they connect from." />
          <Link to="/contact" className={strongLink}>Talk to us</Link>
        </div>
      </section>
    </>
  )
}
