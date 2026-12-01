import { useState } from 'react'
import { Link } from 'react-router-dom'
import { m as M, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'
import { secondary, surface } from './Experience.jsx'

export function PricingCard({ name, description, specs, to, icon, action }) {
  const Icon = icon
  return (
    <article className={`${surface} flex h-full flex-col p-[18px] transition hover:border-highlight/35`}>
      <h3 className="flex items-center gap-3 text-[17px] font-extrabold text-white">{Icon && <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-highlight/20 bg-accent/10 text-highlight"><Icon size={17} aria-hidden="true" /></span>}{name}</h3>
      <p className="mt-2 text-sm text-muted">{description}</p>
      <ul className="my-4 grid gap-2 border-t border-line pt-4 text-sm text-ink">{specs.map((spec) => <li key={spec} className="flex items-start gap-2"><Check size={15} className="mt-0.5 shrink-0 text-highlight" aria-hidden="true" />{spec}</li>)}</ul>
      <Link to={to} className={`${secondary} mt-auto w-fit`}>{action ?? (to.startsWith('/contact') ? 'Request pricing' : 'Explore options')}</Link>
    </article>
  )
}

export function PlanSelector({ options }) {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const [name, plans] = options[active]
  return (
    <div>
      {options.length > 1 && <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Workload options">{options.map(([label], index) => <button key={label} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`rounded-full border px-4 py-2 text-sm font-bold transition ${active === index ? 'border-highlight/35 bg-accent/15 text-highlight' : 'border-line bg-panel text-muted hover:border-highlight/35'}`}>{label}</button>)}</div>}
      <M.div key={name} initial={reduce ? false : { opacity: 0.75, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.19 }} className={`grid gap-3 ${plans.length > 1 ? 'sm:grid-cols-2' : ''} ${plans.length > 2 ? 'lg:grid-cols-3' : ''}`}>{plans.map((plan) => <PricingCard key={plan.name} {...plan} />)}</M.div>
    </div>
  )
}

export function ComparisonTable({ columns, rows, label }) {
  return (
    <div className={`${surface} min-w-0 max-w-full overflow-x-auto`} role="region" aria-label={label} tabIndex={0}>
      <table className="w-full min-w-[410px] border-collapse text-left text-sm">
        <thead className="bg-raised text-white"><tr>{columns.map((item) => <th scope="col" className="px-4 py-3 font-extrabold" key={item}>{item}</th>)}</tr></thead>
        <tbody className="divide-y divide-line">{rows.map(([name, ...values]) => <tr key={name}><th scope="row" className="px-4 py-3 font-bold text-ink">{name}</th>{values.map((value, index) => <td className="px-4 py-3 text-muted" key={index}>{value}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}
