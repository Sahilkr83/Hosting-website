import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import pages from '../data/site-pages.json'
import { games, networks, products, technicalTopics } from '../data/routeDetails.js'
import { container, PageHero, SectionHeading, surface } from '../components/Experience.jsx'
import { GamingPage, LocationsPage, NetworkPage, ProductPage } from './ProductPages.jsx'
import { CompanyResourcePage, ComparePage, DocumentPage, HelpPage, ToolsPage } from './ResourcePages.jsx'

const groups = ['Hosting', 'Gaming', 'Infrastructure', 'Company', 'Comparisons', 'Tools', 'Policies']
const entries = [{ path: '/', title: 'Home' }, ...pages]

function groupOf(path) {
  if (games[path]) return 'Gaming'
  if (networks[path] || path === '/locations') return 'Infrastructure'
  if (products[path] || path === '/services' || path === '/sale') return 'Hosting'
  if (path.startsWith('/compare')) return 'Comparisons'
  if (path.startsWith('/tools')) return 'Tools'
  if (technicalTopics[path] && path !== '/migrate') return 'Policies'
  return 'Company'
}

export function Directory() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const search = query.trim().toLowerCase()
  const matches = entries.filter(({ title, path }) => (title + ' ' + path).toLowerCase().includes(search) && (category === 'All' || groupOf(path) === category))
  return (
    <>
      <PageHero title="Site directory" description="Find a hosting product, game server, calculator, policy or support resource." />
      <section className={`${container} py-10`}>
        <label className="flex items-center gap-3 rounded-full border border-white/15 bg-panel px-4 focus-within:border-highlight" htmlFor="page-search"><Search size={19} className="shrink-0 text-highlight" aria-hidden="true" /><span className="sr-only">Find a page</span><input id="page-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a page by name or URL" className="min-h-12 w-full rounded-full bg-transparent text-ink outline-none focus-visible:outline-none" /></label>
        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">{['All', ...groups].map((group) => <button key={group} type="button" aria-pressed={category === group} onClick={() => setCategory(group)} className={`rounded-full border px-3 py-2 text-sm font-bold transition ${category === group ? 'border-highlight/25 bg-accent/15 text-highlight' : 'border-line bg-panel text-muted hover:border-highlight/35'}`}>{group}</button>)}</div>
        <p className="mt-4 text-sm text-muted" role="status">{matches.length ? `${matches.length} ${matches.length === 1 ? 'page' : 'pages'}` : 'No matching pages.'}</p>
        {groups.map((group) => {
          const items = matches.filter(({ path }) => groupOf(path) === group)
          if (!items.length) return null
          return <section key={group} className="mt-8"><SectionHeading title={group} /><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{items.map((page) => <Link className={`${surface} block px-4 py-3 text-sm font-bold transition hover:border-highlight/35 hover:bg-raised`} to={page.path} key={page.path}>{page.title}</Link>)}</div></section>
        })}
      </section>
    </>
  )
}

export function CatalogPage({ page }) {
  const { path } = page
  if (games[path]) return <GamingPage page={page} details={games[path]} />
  if (products[path]) return <ProductPage page={page} details={products[path]} />
  if (networks[path]) return <NetworkPage details={networks[path]} shield={path === '/shield'} />
  if (path === '/locations') return <LocationsPage />
  if (path === '/faq') return <HelpPage />
  if (path.startsWith('/compare')) return <ComparePage page={page} />
  if (path.startsWith('/tools')) return <ToolsPage page={page} />
  if (technicalTopics[path]) return <DocumentPage page={page} />
  return <CompanyResourcePage page={page} />
}
