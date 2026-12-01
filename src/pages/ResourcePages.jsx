import { Link } from 'react-router-dom'
import { BookOpen, CircleHelp, ClipboardList, FileText, Globe2, Info, Scale, Wrench } from 'lucide-react'
import { AnimatedSection, CTASection, FAQAccordion, FeatureCard, PageHero, SectionHeading, container, secondary, surface } from '../components/Experience.jsx'
import { ComparisonTable } from '../components/Plans.jsx'
import { technicalTopics } from '../data/routeDetails.js'
import pages from '../data/site-pages.json'
import pageContent from '../data/page-content.json'
import LocalTools from './LocalTools.jsx'
import { questions } from '../data/platform.js'

const comparisonFocus = {
  aternos: ['Minecraft worlds', 'Compare access schedules, player limits and control over mods.'],
  bigrock: ['Websites and domains', 'Compare renewal pricing, domain management and backup features.'],
  bisecthosting: ['Modded game servers', 'Compare modpack workflows, proximity to players and memory sizing.'],
  contabo: ['Virtual servers', 'Compare resource allocation, region selection and recovery options.'],
  digitalocean: ['Developer infrastructure', 'Compare deployment tools, regional coverage and transfer billing.'],
  hostinger: ['Websites and managed hosting', 'Check hosting panel workflows, renewal pricing and migration requirements.'],
  linode: ['Compute and deployment', 'Compare available images, storage, transfer and support coverage.'],
  milesweb: ['Web hosting', 'Compare hosting panels, mailbox needs and renewal terms.'],
  pebblehost: ['Game communities', 'Compare available locations, mod support and hardware allocations.'],
  scalacube: ['Dedicated game hosting', 'Check game builds, backup options and player slot requirements.'],
  shockbyte: ['Minecraft and game hosting', 'Compare control panels, plugin workflows and support coverage.'],
  vultr: ['Cloud compute', 'Compare operating systems, regional options, transfer and storage.'],
}

export function ComparePage({ page }) {
  const root = page.path === '/compare'
  const slug = page.path.split('/').at(-1)
  const [focus, summary] = comparisonFocus[slug] ?? ['Hosting comparisons', 'Compare compute, web and game hosting by the criteria that affect your deployment.']
  const title = root ? 'Compare hosting options' : page.title.split(' | ')[0]
  return (
    <>
      <PageHero title={title} description={summary} category={focus} section={root ? undefined : ['Compare', '/compare']}><a href="#evaluate" className={secondary}>See comparison criteria</a></PageHero>
      <AnimatedSection id="evaluate" className={`${container} grid gap-8 py-12 md:grid-cols-[1.7fr_1fr]`}>
        <div className="min-w-0"><SectionHeading title={root ? 'What matters when comparing hosts' : 'What to compare for this workload'} /><ComparisonTable columns={['Criterion', 'What to review']} rows={[[focus, summary], ['Location', 'Measure latency from users to a representative region.'], ['Price', 'Compare billing periods, renewal rates and required extras.'], ['Operations', 'Verify backup recovery, support hours and migration steps.']]} label={title + ' criteria'} /></div>
        <div><SectionHeading title={root ? 'Compare providers' : 'Other provider comparisons'} /><ul className="grid gap-2 text-sm">{pages.filter(({ path }) => path.startsWith('/compare/') && page.path !== path).map((entry) => <li key={entry.path}><Link className={`${surface} block px-4 py-2.5 hover:border-highlight/35`} to={entry.path}>{entry.title.split(' | ')[0]}</Link></li>)}</ul></div>
      </AnimatedSection>
    </>
  )
}

const toolDescriptions = {
  coordinates: 'Convert Overworld X and Z coordinates to their Nether equivalents using Minecraft’s 8:1 scale.',
  motd: 'Write a message players will see in the multiplayer server list and generate a properties entry.',
  properties: 'Prepare the contents of a Minecraft server.properties file in a local editor.',
  ticks: 'Convert seconds to game ticks at Minecraft’s nominal rate of 20 ticks per second.',
}
const localTools = new Set(['coordinates', 'motd', 'properties', 'ticks', 'skin', 'whitelist'])

export function ToolsPage({ page }) {
  const slug = page.path.split('/').at(-1)
  const root = page.path === '/tools'
  const title = root ? 'Minecraft Tools' : page.title.split(' | ')[0]
  const description = toolDescriptions[slug] ?? pageContent[page.path] ?? 'Calculate values, prepare server settings and manage local game files.'
  return (
    <>
      <PageHero title={title} description={description} category="Server utilities" section={root ? undefined : ['Tools', '/tools']} />
      <AnimatedSection className={`${container} grid gap-6 py-12 ${root ? '' : 'md:grid-cols-[1.65fr_1fr]'}`}>
        {root ? <><SectionHeading title="Choose a utility" /><div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">{pages.filter(({ path }) => path.startsWith('/tools/')).map((item) => <FeatureCard key={item.path} title={item.title.split(' | ')[0]} icon={Wrench} to={item.path} description={localTools.has(item.path.split('/').at(-1)) ? 'Runs locally in your browser' : 'Reference guide'} />)}</div></> : <>
          <div>{localTools.has(slug) ? <><SectionHeading title={title + ' workspace'} /><LocalTools path={page.path} /></> : <div className={`${surface} p-[18px]`}><Info size={20} className="mb-3 text-highlight" aria-hidden="true" /><h2 className="text-lg font-extrabold">Using this tool</h2><p className="mt-2 text-muted">{description}</p><p className="mt-4 text-sm text-muted">This page is a reference guide. A live tool or service is unavailable in this project.</p></div>}</div>
          <aside className={`${surface} h-fit p-[18px]`}><h2 className="mb-3 text-lg font-extrabold">More utilities</h2><ul className="grid gap-3 text-sm">{pages.filter(({ path }) => path.startsWith('/tools/') && path !== page.path).map((entry) => <li key={entry.path}><Link className="text-muted hover:text-highlight" to={entry.path}>{entry.title.split(' | ')[0]}</Link></li>)}</ul></aside>
        </>}
      </AnimatedSection>
    </>
  )
}

const documentGuidance = {
  '/aup': ['Confirm which accounts and services the policy covers.', 'Review restrictions that apply to harmful or unauthorized uses of hosting.', 'Prepare a timestamp, affected service and supporting evidence for an abuse report.'],
  '/dp': ['Document how changes are proposed, checked and approved.', 'Grant development and production access according to role.', 'Keep credentials out of source control and rotate exposed secrets.'],
  '/fup': ['Check how sustained CPU use is assessed.', 'Confirm storage limits and what happens when usage grows.', 'Review traffic allowances and how excess usage is handled.'],
  '/gdpr': ['Review the categories of information collected and the purpose for processing it.', 'Check how to request access, corrections or deletion of personal information.', 'Confirm retention periods and exceptions before sharing information.'],
  '/privacy-policy': ['Identify the information collected during account registration and service use.', 'Review processing purposes, disclosures, and storage duration.', 'Find out how to request changes to your personal information and preferences.'],
  '/refund-policy': ['Check which services and billing periods are eligible.', 'Confirm the refund window for your purchase.', 'Gather your invoice and order details before requesting a refund.'],
  '/reseller/tos': ['Define which customers the reseller manages directly.', 'Review who handles renewal, invoicing and payment disputes.', 'Confirm how support requests are escalated.'],
  '/sla': ['Check the availability formula, reporting interval and covered services.', 'Review scheduled maintenance and other exclusions.', 'Confirm claim requirements and deadlines before relying on any credit.'],
  '/terms': ['Check product details, account requirements and service scope.', 'Review payment, renewals, cancellation and notice requirements.', 'Confirm what happens to stored data when a service ends.'],
  '/migrate': ['List applications, databases, DNS and dependencies. Note required software versions.', 'Copy backups to a separate location and restore them into a staging environment.', 'Reduce DNS TTL in advance. Keep your old deployment available until tests and monitoring confirm the new route.'],
}

export function DocumentPage({ page }) {
  const topics = technicalTopics[page.path]
  const isGuide = page.path === '/migrate'
  const title = page.title.split(' | ')[0]
  return (
    <>
      <PageHero title={title} description={pageContent[page.path]} category={isGuide ? 'Deployment guide' : 'Policy overview'} section={['Trust center', '/trust']} />
      <div className={`${container} grid gap-6 py-12 md:grid-cols-[210px_1fr]`}>
        <nav aria-label="On this page" className={`${surface} h-fit p-4 md:sticky md:top-24`}><p className="mb-3 flex items-center gap-2 text-sm font-extrabold"><ClipboardList size={16} className="text-highlight" aria-hidden="true" /> On this page</p><ol className="grid gap-2 text-sm text-muted">{topics.map((topic, index) => <li key={topic}><a className="hover:text-highlight" href={'#topic-' + index}>{topic}</a></li>)}</ol></nav>
        <article className="min-w-0">
          {!isGuide && <p className="mb-6 rounded-[12px] border border-highlight/20 bg-deep/10 p-4 text-sm text-muted">This guide outlines what to review. The project has no approved terms for this policy.</p>}
          <div className="divide-y divide-line">{topics.map((topic, index) => <section key={topic} id={'topic-' + index} className="py-5 first:pt-0"><h2 className="text-xl font-extrabold text-white">{topic}</h2><p className="mt-2 leading-relaxed text-muted">{documentGuidance[page.path][index]}</p></section>)}</div>
          <div className="mt-6"><CTASection title={isGuide ? 'Plan a migration' : 'Ask about this policy'} /></div>
        </article>
      </div>
    </>
  )
}

export function HelpPage() {
  return (
    <>
      <PageHero title="Hosting FAQ" description="Find answers about hosting options, regions, billing and network protection." category="Support" />
      <AnimatedSection className={`${container} grid gap-6 py-12 md:grid-cols-[1.7fr_1fr]`}>
        <div><SectionHeading title="Common questions" /><FAQAccordion questions={questions} /></div>
        <div className="grid h-fit gap-2"><FeatureCard title="Migration guide" icon={BookOpen} description="Prepare a backup, test your new environment and plan a rollback." to="/migrate" /><FeatureCard title="Contact" icon={CircleHelp} description="Prepare the details about your deployment." to="/contact" /></div>
      </AnimatedSection>
    </>
  )
}

const communityDetails = {
  '/affiliate': [['Promotion checklist', 'Prepare campaign links and track referrals consistently.'], ['Campaign reporting', 'Assess signups and qualified sales by channel.']],
  '/blog': [['Migrating a live server', 'Test the destination, rehearse the cutover and plan a rollback.', '/migrate'], ['Choosing a location', 'Pick infrastructure that shortens the path to your audience.', '/locations']],
  '/events': [['Planning an event', 'Confirm the format, expected audience, time zones and capacity.'], ['Preparing the server', 'Use a rehearsal with the game build and settings you plan to run.', '/game-server-hosting']],
  '/forum': [['Game server troubleshooting', 'Check game builds, mods and application logs before asking for help.', '/game-server-hosting'], ['Hosting and infrastructure questions', 'Collect sanitized logs and a reproducible description of the issue.', '/faq']],
  '/partner': [['Compute infrastructure', 'Evaluate processors and resource allocation for your workload.', '/bare-metal'], ['Network infrastructure', 'Review region coverage, traffic paths and filtering.', '/network']],
  '/sale': [['Compare hosting options', 'Review the configuration and verify the ongoing price before ordering.', '/compare'], ['Prepare a quote', 'Include your region, workload and estimated capacity.', '/contact']],
  '/sponsor': [['Proposal details', 'Describe the audience, schedule, deliverables and resource needs.'], ['Server requirements', 'Include the game, build, region and peak concurrent players.', '/game-server-hosting']],
  '/team': [['Infrastructure', 'Capacity planning, deployments and system reliability.', '/network'], ['Customer support', 'Help with selecting, configuring and migrating hosting.', '/contact']],
  '/trust': [['Security and filtering', 'See how Shield screens traffic upstream of your origin.', '/shield'], ['Availability', 'Review the areas covered by a service-level agreement.', '/sla'], ['Privacy', 'Find information about data handling and individual choices.', '/privacy-policy']],
}

export function CompanyResourcePage({ page }) {
  const title = page.path === '/events' ? 'Community Events' : page.title.split(' | ')[0]
  const entries = communityDetails[page.path]
  return (
    <>
      <PageHero title={title} description={pageContent[page.path]} category="Resources" />
      <AnimatedSection className={`${container} py-12`}>
        <div className="grid gap-2 sm:grid-cols-2">{entries.map(([label, description, to], index) => <FeatureCard key={label} title={label} description={description} to={to} icon={[FileText, Globe2, Scale][index]} />)}</div>
        <div className="mt-8"><CTASection title={page.path === '/sponsor' ? 'Prepare a sponsorship request' : 'Talk through your requirements'} /></div>
      </AnimatedSection>
    </>
  )
}
