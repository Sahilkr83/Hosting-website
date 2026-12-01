import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { Archive, ArrowUpRight, Check, Cloud, Database, Globe2, HardDrive, Layers3, LockKeyhole, MapPin, Rocket, Server, ShieldCheck, Timer, Zap } from 'lucide-react'
import { AnimatedSection, Breadcrumbs, FeatureCard, SectionHeading, primary, secondary, surface } from '../components/Experience.jsx'

const WebRegionMap = lazy(() => import('../components/WebRegionMap.jsx'))
const wrap = 'mx-auto w-full max-w-[1144px] px-5 sm:px-8'
const section = `${wrap} py-14 sm:py-20`
const regions = [
  { name: 'India', market: 'South Asia', description: 'Consider India when most visitors connect from the subcontinent.', detail: 'Noida and Mumbai' },
  { name: 'Singapore', market: 'Southeast Asia', description: 'Consider Singapore for customers and services across Southeast Asia.', detail: 'Singapore' },
  { name: 'Germany', market: 'Europe', description: 'Consider Germany when most of your visitors are in Europe.', detail: 'Germany' },
]
const terms = ['Monthly', 'Quarterly', '6 months', 'Annually', '2 years', '3 years']
const tiers = [
  { name: 'Basic', intro: 'For a personal site, portfolio or small business.', sites: '1 website', storage: '50 GB NVMe storage', extras: 'Single-site management' },
  { name: 'Premium', intro: 'For agencies and teams managing several sites.', sites: '10 websites', storage: '200 GB NVMe storage', extras: 'Multi-site management', featured: true },
  { name: 'Enterprise', intro: 'For larger portfolios and resource-intensive sites.', sites: '50 websites', storage: '1 TB NVMe storage', extras: 'High-capacity configuration' },
]
const features = [
  { icon: HardDrive, title: 'NVMe storage', description: 'Plan disk space for site files, uploads and database growth.', signals: ['Site files', 'Databases', 'Media storage'] },
  { icon: Globe2, title: 'Regional delivery', description: 'Host near the people who use your site and test from their networks.', signals: ['India', 'Singapore', 'Germany'] },
  { icon: Zap, title: 'Page caching', description: 'Cache repeatable responses while keeping account and checkout pages dynamic.', signals: ['WordPress', 'Cached assets', 'Dynamic pages'] },
  { icon: ShieldCheck, title: 'Security and recovery', description: 'Plan for filtered traffic, encrypted connections and a tested restore.', signals: ['Shield filtering', 'TLS', 'Backup planning'] },
]
const backups = [
  { icon: Timer, title: 'Backup schedule', description: 'Choose a backup frequency based on how often content, orders or site data change.' },
  { icon: Cloud, title: 'Offsite storage', description: 'Keep a recovery copy separate from the environment that runs your site.' },
  { icon: Archive, title: 'Retention', description: 'Keep enough restore points to recover from a problem discovered days later.' },
  { icon: LockKeyhole, title: 'Access controls', description: 'Limit backup access and protect sensitive site data before copying it.' },
  { icon: Database, title: 'Files and databases', description: 'Include application files, databases and configuration in the recovery plan.' },
  { icon: ShieldCheck, title: 'Restore testing', description: 'Test a backup in staging and document the steps before you need them.' },
]
const migration = [
  ['Inventory the site', 'Record the domain, software versions, file volumes and database requirements.'],
  ['Prepare a copy', 'Back up files and databases, then configure a staging environment.'],
  ['Test the new host', 'Check pages, forms, email and checkout before sending live traffic.'],
  ['Switch DNS', 'Update DNS once the new site is ready and leave a rollback path available.'],
]

function CenterHeading({ title, description, label }) {
  return <div className="mx-auto w-fit text-center"><SectionHeading title={title} description={description} label={label} /></div>
}

function OptionGroup({ legend, values, selected, onChange, grid = false }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-extrabold text-white">{legend}</legend>
      <div className={grid ? 'grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6' : 'flex flex-wrap gap-2'}>
        {values.map((value) => <button key={value} type="button" aria-pressed={selected === value} onClick={() => onChange(value)} className={`rounded-[12px] border px-4 py-2.5 text-sm font-bold transition ${selected === value ? 'border-highlight/55 bg-accent/18 text-highlight' : 'border-white/12 bg-panel text-muted hover:border-highlight/35'}`}>{value}</button>)}
      </div>
    </fieldset>
  )
}

export default function WebHosting() {
  const [region, setRegion] = useState('India')
  const [term, setTerm] = useState('Annually')
  const quoteFor = (name) => '/contact?service=' + encodeURIComponent(`${name} web hosting · ${region} · ${term}`)

  return (
    <div>
      <section className={`${wrap} pt-7 pb-12 sm:py-12`}>
        <Breadcrumbs section={['Services', '/services']} title="Web hosting" />
        <div className="grid items-center gap-8 md:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div>
            <p className="mb-4 flex items-center gap-2 text-sm font-bold text-highlight"><Globe2 size={17} aria-hidden="true" /> Web hosting</p>
            <h1 className="max-w-[600px] text-[36px] leading-[1.05] font-extrabold tracking-[-.04em] text-white sm:text-[56px]">Take your site <span className="text-highlight">worldwide.</span></h1>
            <p className="mt-5 max-w-[470px] text-[17px] leading-relaxed text-muted">Host a site, store or content platform closer to your visitors. Choose a region and plan the storage, caching and backup setup your site needs.</p>
            <div className="mt-6 flex flex-wrap gap-2"><a href="#configuration" className={primary}>Explore web hosting plans</a><a href="#backups" className={secondary}>Explore backups</a></div>
          </div>
          <figure className="relative isolate overflow-hidden rounded-[24px] border border-highlight/20 bg-[#130c20] shadow-[0_20px_64px_#5b21b62a]">
            <img src="/media/web/hosting-studio.webp" alt="Two developers reviewing a website together in a studio" width="1100" height="1005" fetchPriority="high" className="aspect-[1.18] w-full object-cover object-center" />
          </figure>
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm font-bold text-muted">
          <span>Works with your web stack</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2"><Link className="hover:text-highlight" to="/wordpress">WordPress</Link><Link className="hover:text-highlight" to="/woocommerce">WooCommerce</Link><Link className="hover:text-highlight" to="/domains">Domains</Link><Link className="hover:text-highlight" to="/email">Business email</Link></div>
        </div>
      </section>

      <AnimatedSection className={section}>
        <CenterHeading label="Web infrastructure" title="Performance starts with the right setup" description="Make practical choices about storage, delivery, caching and recovery before sending traffic to your site." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon, title, description, signals }) => {
            const Icon = icon
            return <article className={`${surface} flex flex-col p-[18px]`} key={title}><span className="mb-4 grid size-10 place-items-center rounded-[12px] border border-highlight/20 bg-accent/12 text-highlight"><Icon size={19} aria-hidden="true" /></span><h3 className="text-lg font-extrabold text-white">{title}</h3><p className="mt-2 mb-5 text-sm leading-relaxed text-muted">{description}</p><ul className="mt-auto grid gap-1.5 rounded-[12px] border border-line bg-black/45 p-2.5 text-[13px] font-semibold text-ink">{signals.map((signal) => <li key={signal} className="flex items-center gap-2"><Check size={13} className="text-highlight" aria-hidden="true" />{signal}</li>)}</ul></article>
          })}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2"><a href="#configuration" className={primary}>Compare hosting plans</a><Link to="/contact?service=Web%20hosting%20consultation" className={secondary}>Talk through your setup</Link></div>
      </AnimatedSection>

      <AnimatedSection id="configuration" className={`${section} border-t border-line`}>
        <CenterHeading label="Configuration" title="Web hosting plans" description="Choose a region and billing term. The allocations below are examples. Ask for a quote to confirm availability and pricing." />
        <div className="mb-5 grid gap-4"><OptionGroup legend="Hosting region" values={regions.map(({ name }) => name)} selected={region} onChange={setRegion} /><OptionGroup legend="Billing term" values={terms} selected={term} onChange={setTerm} grid /></div>
        <p role="status" className="mb-3 text-sm text-muted">{region} · {term}</p>
        <div className="grid gap-3 md:grid-cols-3">
          {tiers.map(({ name, intro, sites, storage, extras, featured }) => (
            <article key={name} className={`flex h-full min-w-0 flex-col rounded-[22px] border p-5 sm:p-6 ${featured ? 'border-highlight/45 bg-[linear-gradient(150deg,#191127,#0a0a0a_70%)]' : 'border-white/12 bg-panel'}`}>
              <h3 className="text-[25px] font-extrabold tracking-tight text-white">{name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{intro}</p>
              <ul className="my-5 grid gap-3 border-t border-white/10 pt-4 text-sm text-ink">{[sites, storage, extras, 'Control panel and SSL planning'].map((item) => <li key={item} className="flex items-center gap-2"><Check size={15} className="shrink-0 text-highlight" aria-hidden="true" />{item}</li>)}</ul>
              <Link className={`${featured ? primary : secondary} mt-auto w-full`} to={quoteFor(name)}>Request {name} quote</Link>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection id="backups" className={`${section} border-t border-line`}>
        <CenterHeading title="Plan for offsite backups" description="A backup is useful when you know what it covers, where it’s stored, and how to restore it." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{backups.map((item) => <FeatureCard key={item.title} {...item} />)}</div>
      </AnimatedSection>

      <AnimatedSection id="migration" className={section}>
        <CenterHeading title="Move your site in four steps" description="Prepare a verified copy before you switch live traffic." />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{migration.map(([title, description], index) => <li key={title} className={`${surface} p-[18px]`}><span className="text-sm font-extrabold text-highlight">Step {index + 1}</span><h3 className="mt-2 font-extrabold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{description}</p></li>)}</ol>
        <div className="mt-5 text-center"><Link to="/migrate" className={secondary}>Read the migration guide</Link></div>
      </AnimatedSection>

      <div className="border-y border-line bg-[#050407]">
        <AnimatedSection id="hosting-locations" className={section}>
          <CenterHeading label="Hosting locations" title="Choose a region near your visitors" description="Select a region to highlight it on the map and carry it into your plan inquiry." />
          <div className="mx-auto mb-5 max-w-[840px] rounded-[24px] border border-highlight/15 bg-[radial-gradient(ellipse_at_center,#5b21b621,transparent_75%)]"><Suspense fallback={<div aria-hidden="true" className="aspect-[2.2]" />}><WebRegionMap region={region} /></Suspense></div>
          <div className="grid gap-3 md:grid-cols-3">{regions.map(({ name, market, description, detail }) => <article key={name} className={`${surface} flex min-w-0 flex-col p-5 ${region === name ? 'border-highlight/45' : ''}`}><div className="flex items-center gap-2"><MapPin size={17} className="text-highlight" aria-hidden="true" /><h3 className="text-lg font-extrabold text-white">{name}</h3></div><p className="mt-1 text-sm font-bold text-highlight">{market}</p><p className="my-3 text-sm leading-relaxed text-muted">{description}</p><p className="mb-4 text-sm font-semibold">{detail}</p><button type="button" aria-pressed={region === name} onClick={() => setRegion(name)} className={`${secondary} mt-auto w-fit`}>{region === name ? `${name} selected` : `Select ${name}`}</button></article>)}</div>
          <div className="mt-5 flex justify-center"><a className={primary} href="#configuration">View hosting plans</a></div>
        </AnimatedSection>
      </div>

      <AnimatedSection className={section}>
        <CenterHeading title="Know what your site runs on" description="Review infrastructure and service details while planning your deployment." />
        <div className="grid gap-3 sm:grid-cols-3"><FeatureCard icon={ShieldCheck} title="Traffic protection" description="See what Serververse Shield checks before traffic reaches your site." to="/shield" /><FeatureCard icon={Server} title="Infrastructure partners" description="Explore network and compute technology behind the platform." to="/partner" /><FeatureCard icon={Layers3} title="Trust center" description="Find information about security, availability and policies." to="/trust" /></div>
      </AnimatedSection>
      <section className={`${wrap} pb-16 sm:pb-20`}>
        <div className="relative isolate overflow-hidden rounded-[28px] border border-highlight/25 bg-[#100a1b] p-6 text-center sm:p-12">
          <div className="infrastructure-grid pointer-events-none absolute inset-0 -z-10" />
          <Rocket className="mx-auto mb-4 text-highlight" size={24} aria-hidden="true" />
          <CenterHeading title="Talk through your web hosting setup" description="Share your current stack, where your visitors are, and what you need to move." />
          <Link to="/contact?service=Web%20hosting%20consultation" className={primary}>Prepare a consultation inquiry <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  )
}
