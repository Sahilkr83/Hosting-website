import { useState } from 'react'
import { Link } from 'react-router-dom'
import { m as M, AnimatePresence, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ChevronDown, ChevronRight, Layers3, MapPin } from 'lucide-react'

export const container = 'mx-auto w-full max-w-[944px] px-5 sm:px-8'
export const surface = 'rounded-[18px] border border-white/10 bg-panel'
export const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-extrabold text-raised transition hover:bg-highlight'
export const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-panel px-5 py-2.5 text-sm font-bold text-ink transition hover:border-highlight/60 hover:bg-raised'

export function Brand({ className = '' }) {
  return (
    <Link to="/" className={`inline-flex w-fit items-center gap-2.5 font-extrabold tracking-tight text-white ${className}`}>
      <span className="grid size-8 place-items-center rounded-[10px] border border-highlight/35 bg-deep/35 text-highlight"><Layers3 size={19} strokeWidth={2.25} aria-hidden="true" /></span>
      Serververse
    </Link>
  )
}

export function Breadcrumbs({ section, title }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-faint">
      <Link className="hover:text-ink" to="/">Home</Link>
      <ChevronRight size={14} aria-hidden="true" />
      <Link className="hover:text-ink" to={section?.[1] ?? '/sitemap'}>{section?.[0] ?? 'Directory'}</Link>
      <ChevronRight size={14} aria-hidden="true" />
      <span aria-current="page" className="text-ink">{title}</span>
    </nav>
  )
}

export function PageHero({ title, description, category, section, children, visual }) {
  return (
    <header className="relative isolate border-b border-line bg-[radial-gradient(ellipse_at_top_right,#5b21b626,transparent_65%)]">
      <div className="infrastructure-grid pointer-events-none absolute inset-0 -z-10" />
      <div className={`${container} py-10 sm:pt-12 sm:pb-16`}>
        <Breadcrumbs section={section} title={title} />
        <div className={visual ? 'grid items-center gap-8 md:grid-cols-[1.15fr_1fr]' : 'max-w-[680px]'}>
          <div className="min-w-0">
            {category && <p className="mb-3 text-sm font-bold text-highlight">{category}</p>}
            <h1 className="text-[35px] leading-[1.06] font-extrabold tracking-[-.028em] text-white sm:text-[56px]">{title}</h1>
            <p className="mt-[18px] max-w-xl text-[17px] leading-[1.65] text-muted">{description}</p>
            {children && <div className="mt-6 flex flex-wrap gap-2">{children}</div>}
          </div>
          {visual}
        </div>
      </div>
    </header>
  )
}

export function AnimatedSection({ children, className = '', id }) {
  const reduce = useReducedMotion()
  return <M.section id={id} className={className} initial={false} whileInView={reduce ? undefined : { opacity: [0.85, 1], y: [8, 0] }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.28 }}>{children}</M.section>
}

export function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-[26px] max-w-[620px]">
      {label && <p className="mb-2 text-sm font-bold text-highlight">{label}</p>}
      <h2 className="text-[24px] leading-[1.12] font-extrabold tracking-[-.02em] text-white sm:text-[32px]">{title}</h2>
      {description && <p className="mt-3 leading-relaxed text-muted">{description}</p>}
    </div>
  )
}

export function FeatureCard({ icon: Icon, title, description, to }) {
  const content = (
    <>
      {Icon && <span className="mb-5 grid size-9 place-items-center rounded-[12px] border border-highlight/20 bg-deep/20 text-highlight"><Icon size={17} aria-hidden="true" /></span>}
      <h3 className="flex items-start justify-between gap-2 text-[17px] font-extrabold text-white">{title}{to && <ArrowUpRight size={15} className="mt-1 shrink-0 text-faint group-hover:text-highlight" aria-hidden="true" />}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </>
  )
  const styles = `${surface} group block h-full p-[18px] transition duration-200 hover:border-highlight/35 hover:bg-raised`
  return to ? <Link to={to} className={styles}>{content}</Link> : <article className={styles}>{content}</article>
}

export function FAQAccordion({ questions }) {
  const [active, setActive] = useState(null)
  const reduce = useReducedMotion()
  return (
    <div className="divide-y divide-white/10 rounded-[18px] border border-white/10 bg-panel">
      {questions.map(([question, answer], index) => (
        <div key={question}>
          <h3>
            <button type="button" aria-expanded={active === index} onClick={() => setActive(active === index ? null : index)} className="flex w-full items-center justify-between gap-4 rounded-[18px] px-[18px] py-4 text-left font-bold text-ink hover:bg-raised">
              {question}<ChevronDown size={17} aria-hidden="true" className={`shrink-0 text-highlight transition ${active === index ? 'rotate-180' : ''}`} />
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {active === index && <M.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }} className="overflow-hidden"><p className="px-[18px] pb-5 text-muted">{answer}</p></M.div>}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export function LocationCard({ name, region }) {
  return <li className={`${surface} flex items-start gap-3 p-4`}><MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-highlight" /><div><strong className="block text-white">{name}</strong><span className="mt-1 block text-sm text-muted">{region}</span></div></li>
}

export function CTASection({ title = 'Plan your deployment', description = 'Tell us about your workload, preferred region and resource requirements.', label = 'Contact us', to = '/contact' }) {
  return <section className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] border border-highlight/20 bg-[linear-gradient(115deg,#111,#150d22)] p-[18px] sm:p-[34px]"><div className="max-w-xl"><h2 className="text-[24px] font-extrabold tracking-tight text-white">{title}</h2><p className="mt-2 text-muted">{description}</p></div><Link to={to} className={primary}>{label}</Link></section>
}
