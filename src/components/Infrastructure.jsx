import { useId, useState } from 'react'
import { AnimatePresence, m as M, useReducedMotion } from 'motion/react'
import { Activity, Braces, Cloud, Cpu, Database, Gamepad2, Globe2, Layers3, Network, Server, ShieldCheck, Terminal } from 'lucide-react'

const views = {
  Compute: { icon: Cpu, label: 'Compute cluster', details: ['Virtual machines', 'Isolated workloads', 'Regional deployment'] },
  Network: { icon: Network, label: 'Global network', details: ['Regional edge', 'Traffic routing', 'Transit connectivity'] },
  Shield: { icon: ShieldCheck, label: 'Traffic protection', details: ['Upstream screening', 'Edge filtering', 'Origin protection'] },
}
const serviceViews = {
  Web: { icon: Globe2, label: 'Web stack', details: ['Domain', 'Web application', 'Database'], layers: [Globe2, Braces, Database] },
  Storage: { icon: Database, label: 'Object storage', details: ['Application client', 'Object bucket', 'Retention rules'], layers: [Braces, Database, Layers3] },
  Cloud: { icon: Cloud, label: 'Cloud environment', details: ['Regional entry point', 'Application instances', 'Storage'], layers: [Cloud, Server, Database] },
}

function Rack() {
  return (
    <div aria-hidden="true" className="rack-float relative w-[64%] max-w-[220px]">
      <div className="absolute -top-4 right-0 left-2 h-4 origin-bottom-left -skew-x-[27deg] rounded-t-[5px] border border-highlight/25 bg-[linear-gradient(130deg,#2c2044,#15121e)]" />
      <div className="absolute inset-y-0 -right-2 w-2 origin-left -skew-y-[55deg] border-r border-highlight/25 bg-[#1d162c]" />
      <div className="grid gap-1.5 rounded-[8px] border border-highlight/30 bg-[#130f1c] p-1.5 shadow-[0_25px_55px_#5b21b659]">
        {[0, 1, 2, 3].map((unit) => (
          <div key={unit} className="flex h-[35px] items-center justify-between gap-2 rounded-[4px] border border-white/10 bg-[linear-gradient(145deg,#252032,#100d16)] px-2.5">
            <span className="flex items-center gap-1.5"><span className="size-1 rounded-full bg-highlight shadow-[0_0_8px_#a78bfa]" /><span className="size-1 rounded-full bg-highlight/35" /></span>
            <span className="h-2.5 w-[46%] rounded-sm bg-[repeating-linear-gradient(90deg,#ffffff22_0px,#ffffff22_1px,transparent_1px,transparent_4px)]" />
            <span className="h-2 w-4 rounded-[2px] border border-white/15 bg-black/60" />
          </div>
        ))}
      </div>
    </div>
  )
}

const nodes = [[13, 39], [42, 22], [60, 50], [67, 60], [79, 66]]
function NetworkPlot() {
  return (
    <div aria-hidden="true" className="relative h-[155px] w-[86%] max-w-[300px] rounded-[50%] border border-highlight/25 bg-[radial-gradient(ellipse,#5b21b64a,transparent_70%)]">
      <div className="absolute inset-x-[26%] inset-y-0 rounded-[50%] border border-highlight/20" />
      <div className="absolute inset-x-0 inset-y-[24%] rounded-[50%] border border-highlight/20" />
      {[['15%', '42%', '49%', '13deg'], ['44%', '26%', '26%', '42deg'], ['62%', '53%', '20%', '24deg']].map(([left, top, width, angle]) => <span key={left} style={{ left, top, width, rotate: angle }} className="network-flow absolute h-px origin-left bg-[repeating-linear-gradient(90deg,#a78bfa85_0_4px,transparent_4px_8px)]" />)}
      {nodes.map(([left, top]) => <span key={left} style={{ left: left + '%', top: top + '%' }} className="absolute size-2 rounded-full bg-highlight ring-4 ring-accent/25 shadow-[0_0_18px_#8b5cf6] motion-safe:animate-pulse" />)}
    </div>
  )
}

function ServiceStack({ layers }) {
  return <div aria-hidden="true" className="rack-float grid w-[65%] max-w-[215px] gap-2">{layers.map((LayerIcon, index) => <div key={index} className="flex items-center gap-3 rounded-lg border border-highlight/25 bg-[linear-gradient(125deg,#29203a,#100d16)] px-3 py-2.5 shadow-[0_6px_20px_#00000066]"><LayerIcon size={19} className="shrink-0 text-highlight" /><span className="h-1.5 w-[55%] rounded-full bg-highlight/25" /><span className="ml-auto size-1.5 shrink-0 rounded-full bg-highlight" /></div>)}</div>
}

export default function InfrastructureVisual({ mode = 'Compute', interactive = false }) {
  const [selected, setSelected] = useState(mode)
  const view = interactive ? selected : mode
  const reduce = useReducedMotion()
  const id = useId()
  const isGame = view === 'Game'
  const info = isGame ? { icon: Gamepad2, label: 'Game server', details: ['World storage', 'Player sessions', 'Server settings'] } : (views[view] ?? serviceViews[view])
  const Icon = info.icon
  return (
    <figure className="min-w-0 overflow-hidden rounded-[20px] border border-highlight/20 bg-[#08060c] shadow-[0_20px_70px_#24104066]">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <span className="flex items-center gap-2 text-[13px] font-bold text-ink"><Icon size={15} className="text-highlight" aria-hidden="true" /> {info.label}</span>
        <span className="flex items-center gap-1.5 text-[12px] font-bold text-faint"><span className="size-1.5 rounded-full bg-accent" /> Illustration</span>
      </div>
      <div className="relative isolate grid h-[220px] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#5b21b63b,transparent_73%)]">
        <div className="infrastructure-grid absolute inset-0 -z-10" />
        <AnimatePresence mode="wait" initial={false}>
          <M.div key={view} initial={{ opacity: 0, y: reduce ? 0 : 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.16 }} className="grid size-full place-items-center">
            {view === 'Compute' && <Rack />}
            {view === 'Network' && <NetworkPlot />}
            {info.layers && <ServiceStack layers={info.layers} />}
            {view === 'Shield' && <div className="grid size-36 place-items-center rounded-full border border-highlight/25 bg-deep/20 ring-12 ring-accent/8"><ShieldCheck className="text-highlight" size={60} strokeWidth={1.25} aria-hidden="true" /></div>}
            {isGame && <div className="rack-float grid grid-cols-3 gap-1 -rotate-12" aria-hidden="true">{[Layers3, Terminal, Server, Activity, Gamepad2, Globe2].map((Tile, index) => <div key={index} className="grid size-14 place-items-center rounded-lg border border-highlight/25 bg-[linear-gradient(140deg,#342454,#180f26)] text-highlight shadow-[3px_4px_0_#130b20]"><Tile size={23} /></div>)}</div>}
          </M.div>
        </AnimatePresence>
      </div>
      <figcaption id={id} className="flex flex-wrap gap-x-3 gap-y-1 border-t border-white/10 px-4 py-3 text-[12px] text-muted">{info.details.map((detail) => <span key={detail}>{detail}</span>)}</figcaption>
      {interactive && <div aria-label="Infrastructure views" className="grid grid-cols-3 gap-1 border-t border-white/10 p-1.5">{Object.keys(views).map((name) => <button key={name} type="button" aria-pressed={selected === name} aria-describedby={id} onClick={() => setSelected(name)} className={`rounded-full px-2 py-2 text-[13px] font-bold transition ${selected === name ? 'bg-accent/20 text-highlight' : 'text-faint hover:bg-white/10'}`}>{name}</button>)}</div>}
    </figure>
  )
}
