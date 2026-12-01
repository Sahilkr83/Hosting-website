import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, Globe2, LockKeyhole, Network, Server, ShieldCheck } from 'lucide-react'
import { primary, secondary } from './Experience.jsx'

const layers = [
  { name: 'OVH VAC', role: 'Upstream mitigation', icon: Activity, description: 'The upstream layer screens incoming traffic before it continues toward the network edge.' },
  { name: 'Cloudflare Magic Transit', role: 'Network filtering', icon: Network, description: 'The network layer applies traffic filtering on the route to the hosting network.' },
  { name: 'Serververse filtering', role: 'Origin protection', icon: LockKeyhole, description: 'Serververse applies the final traffic rules before requests reach your origin server.' },
]

export default function ShieldShowcase() {
  const [selected, setSelected] = useState(0)
  const layer = layers[selected]
  return (
    <div>
      <div className="relative isolate overflow-hidden rounded-[12px] border border-line bg-[#171610] p-4 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 text-sm font-bold">
          <span className="flex items-center gap-2 text-ink"><ShieldCheck size={18} className="text-highlight" aria-hidden="true" /> Traffic path</span>
          <span className="text-faint">Protection overview</span>
        </div>
        <div className="grid items-center gap-3 lg:grid-cols-[auto_1fr_auto]">
          <div className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-panel px-3 py-2 text-sm font-bold text-muted"><Globe2 size={16} className="text-highlight" aria-hidden="true" /> Incoming traffic</div>
          <div className="relative min-w-0">
            <span aria-hidden="true" className="network-flow pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-[repeating-linear-gradient(90deg,#d7b59399_0_4px,transparent_4px_8px)] sm:block" />
            <ol className="relative grid gap-2 sm:grid-cols-3">
            {layers.map(({ name, role, icon }, index) => {
              const Icon = icon
              return (
                <li key={name} className="relative min-w-0">
                  <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className={`flex h-full min-h-[80px] w-full items-center gap-3 rounded-[9px] border p-3 text-left transition duration-200 sm:min-h-[135px] sm:flex-col sm:items-start ${selected === index ? 'border-highlight/50 bg-[#292217]' : 'border-white/12 bg-panel hover:border-highlight/40'}`}>
                    <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-highlight/20 bg-accent/10 text-highlight"><Icon size={18} aria-hidden="true" /></span>
                    <span><span className="block text-sm font-extrabold text-white">{name}</span><span className="mt-0.5 block text-[13px] text-muted">{role}</span></span>
                  </button>
                </li>
              )
            })}
            </ol>
          </div>
          <div className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-panel px-3 py-2 text-sm font-bold text-muted"><Server size={16} className="text-highlight" aria-hidden="true" /> Your origin</div>
        </div>
        <div aria-live="polite" className="mt-5 rounded-[9px] border border-line bg-panel/90 p-4 sm:p-5">
          <p className="text-sm font-bold text-highlight">Layer {selected + 1} of {layers.length}</p>
          <h3 className="mt-1 text-lg font-extrabold text-white">{layer.role}</h3>
          <p className="mt-1 max-w-[620px] text-muted">{layer.description}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <Link to="/shield" className={primary}>How Shield works</Link>
        <Link to="/vps" className={secondary}>Explore VPS hosting</Link>
      </div>
    </div>
  )
}
