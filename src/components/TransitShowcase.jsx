import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Cable, ChevronDown, Gamepad2, Globe2, Network, Server, ShieldCheck } from 'lucide-react'
import { primary, secondary } from './Experience.jsx'

const options = [
  {
    name: 'Transit IP',
    icon: Network,
    endpoint: 'Public IPv4 address',
    purpose: 'Expose services that need a stable public address.',
    example: 'Use case: hosting several services on your own server.',
  },
  {
    name: 'Transit Play',
    icon: Gamepad2,
    endpoint: 'Protected game port',
    purpose: 'Publish a game port without exposing the origin directly.',
    example: 'Use case: letting players connect to a dedicated game server.',
  },
]

export default function TransitShowcase() {
  const [selected, setSelected] = useState(0)
  const option = options[selected]
  const nodes = [
    [Server, 'Your server', 'Keep your workload on the hardware you manage.'],
    [ShieldCheck, 'Serververse edge', 'Screen incoming traffic before it reaches your server.'],
    [Globe2, option.endpoint, 'Give users an address they can reach over the internet.'],
  ]

  return (
    <div>
      <div className="relative isolate overflow-hidden rounded-[12px] border border-line bg-[#101411] p-4 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <p className="flex items-center gap-2 text-sm font-bold text-ink"><Cable size={17} className="text-highlight" aria-hidden="true" /> Connection path</p>
          <div className="flex flex-wrap gap-1 rounded-full border border-white/12 bg-black/40 p-1" role="group" aria-label="Choose a Transit connection">
            {options.map(({ name }, index) => <button type="button" key={name} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`min-h-9 rounded-full px-3 text-sm font-bold transition duration-200 ${selected === index ? 'bg-accent/25 text-highlight' : 'text-muted hover:bg-white/10'}`}>{name}</button>)}
          </div>
        </div>
        <ol className="grid items-stretch gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-3" aria-live="polite">
          {nodes.map(([icon, title, description], index) => {
            const Icon = icon
            const connector = index === 0 ? 'Encrypted tunnel' : 'Public access'
            return (
              <li key={index} className="contents">
                <div className={`min-w-0 rounded-[9px] border p-4 ${index === 1 ? 'border-highlight/45 bg-[#202921]' : 'border-line bg-panel'}`}>
                  <span className="mb-3 grid size-10 place-items-center rounded-[12px] border border-highlight/25 bg-accent/10 text-highlight"><Icon size={19} aria-hidden="true" /></span>
                  <h3 className="font-extrabold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                </div>
                {index < 2 && <div className="flex items-center justify-center gap-2 px-1 py-0.5 text-xs font-bold text-highlight md:flex-col md:px-0"><span>{connector}</span><ChevronDown className="md:hidden" size={14} aria-hidden="true" /><span className="network-flow hidden h-px w-full bg-[repeating-linear-gradient(90deg,#a9c6b699_0_4px,transparent_4px_8px)] md:block" aria-hidden="true" /></div>}
              </li>
            )
          })}
        </ol>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {options.map(({ icon, name, purpose, example, endpoint }, index) => {
          const Icon = icon
          return (
            <article key={name} className={`rounded-[9px] border bg-panel p-5 transition duration-200 ${selected === index ? 'border-highlight/40' : 'border-white/10'}`}>
              <div className="flex items-center gap-2.5"><Icon size={19} className="text-highlight" aria-hidden="true" /><h3 className="text-lg font-extrabold text-white">{name}</h3></div>
              <p className="mt-2 text-muted">{purpose}</p>
              <p className="mt-4 border-t border-line pt-3 text-sm text-muted"><strong className="text-ink">{endpoint}.</strong> {example}</p>
            </article>
          )
        })}
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link className={primary} to="/nt">Explore Transit</Link>
        <Link className={secondary} to={'/contact?service=' + encodeURIComponent(option.name)}>Request pricing</Link>
      </div>
    </div>
  )
}
