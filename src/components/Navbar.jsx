import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, m as M, useReducedMotion } from 'motion/react'
import { Boxes, ChevronDown, Cloud, Gamepad2, Globe2, Layers3, X, Zap } from 'lucide-react'
import { Brand, primary } from './Experience.jsx'

const categories = {
  Web: [
    ['Web Hosting', '/web', 'Host websites and applications'],
    ['WordPress', '/wordpress', 'Hosting for WordPress sites'],
    ['WooCommerce', '/woocommerce', 'Hosting for online stores'],
    ['Email', '/email', 'Mailboxes for your domain'],
    ['Discord Bot', '/discord', 'Hosting for Discord bots'],
    ['Domains', '/domains', 'Domain registration and DNS'],
  ],
  Cloud: [
    ['VPS', '/vps', 'KVM virtual servers'],
    ['S3', '/s3', 'Object storage'],
    ['Bare Metal', '/bare-metal', 'Dedicated physical servers'],
    ['VDS', '/vds', 'Virtual dedicated servers'],
    ['Cloud', '/cloud', 'Cloud infrastructure and migration'],
  ],
  Gaming: [
    ['Minecraft', '/minecraft-hosting', 'Build and play together'],
    ['FiveM (GTA V)', '/fivem-hosting', 'Host a roleplay server'],
    ['Palworld', '/palworld-hosting', 'Run a dedicated world'],
    ['Hytale', '/hytale-hosting', 'Host a multiplayer world'],
    ['Counter-Strike 2', '/cs2-hosting', 'Run community matches'],
    ['ARK: Evolved', '/ark-evolved-hosting', 'Host your survival world'],
    ['Valheim', '/valheim-hosting', 'Keep your Viking world online'],
    ['7 Days to Die', '/7days-hosting', 'Host a survival server'],
    ['Cloud Gaming', '/cloud-gaming', 'Explore streamed gameplay'],
    ['More Games', '/game-server-hosting', 'Browse game server hosting'],
  ],
  Labs: [
    ['Network', '/network', 'Network infrastructure'],
    ['Edge', '/edge', 'Run apps closer to users'],
    ['Colocate', '/colocate', 'Rack your own hardware'],
    ['Serververse Transit', '/nt', 'Transit IP and Transit Play'],
    ['Shield', '/shield', 'Three layers of DDoS protection'],
    ['AI Compute', '/ai-compute', 'Infrastructure for GPU workloads'],
    ['Cloud Gaming', '/cloud-gaming', 'Explore streamed gameplay'],
  ],
}

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa]'
const icons = { Web: Globe2, Cloud, Gaming: Gamepad2, Labs: Boxes }

function Navigation({ pathname }) {
  const [open, setOpen] = useState(null)
  const [announce, setAnnounce] = useState(true)
  const reduce = useReducedMotion()
  const navRef = useRef(null)
  const triggers = useRef({})

  useEffect(() => {
    if (!open) return
    function dismissOutside(event) {
      if (!navRef.current?.contains(event.target)) setOpen(null)
    }
    function dismissWithEscape(event) {
      if (event.key !== 'Escape') return
      setOpen(null)
      triggers.current[open]?.focus()
    }
    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('keydown', dismissWithEscape)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('keydown', dismissWithEscape)
    }
  }, [open])

  return (
    <>
      {pathname === '/' && announce && <aside aria-label="Product announcement" className="relative flex min-h-10 items-center justify-center gap-2 border-b border-line bg-[#1d2218] px-10 py-2 text-center text-sm font-bold text-ink"><Zap size={15} aria-hidden="true" className="text-accent" /> <Link className="hover:text-highlight hover:underline" to="/nt">Explore Serververse Transit</Link><button type="button" onClick={() => setAnnounce(false)} className="absolute right-2 grid size-8 place-items-center rounded-full hover:bg-white/10" aria-label="Dismiss announcement"><X size={16} /></button></aside>}
      <header className="pointer-events-none sticky top-0 z-30 flex flex-col">
        <nav ref={navRef} aria-label="Main navigation" onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null)
        }} className={`pointer-events-auto relative mx-auto mt-3 flex min-h-[58px] w-[calc(100%-2rem)] flex-wrap items-center justify-between gap-x-3 gap-y-1 border px-3 py-1.5 backdrop-blur-xl md:w-[calc(100%-4rem)] md:px-5 ${pathname === '/' ? 'max-w-[1160px] rounded-[12px] border-line bg-panel/95' : 'max-w-[1100px] rounded-[20px] border-white/15 bg-[#171022]/55 shadow-[0_5px_20px_#09051135] md:rounded-full'}`}>
          <Brand />
          <div className="order-last flex w-full justify-between gap-0.5 border-t border-white/10 pt-1 md:order-none md:w-auto md:justify-start md:border-0 md:pt-0 lg:gap-3">
            {Object.entries(categories).map(([name, entries]) => {
              const expanded = open === name
              const id = `nav-${name.toLowerCase()}`
              const wide = name === 'Gaming'
              const active = entries.some(([, path]) => path === pathname)
              const Icon = icons[name]
              return (
                <div key={name} className={wide ? '' : 'md:relative'}>
                  <button
                    ref={(element) => { triggers.current[name] = element }}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={id}
                    onClick={() => setOpen(expanded ? null : name)}
                    className={`flex min-h-10 items-center gap-1.5 rounded-full font-bold transition duration-200 hover:bg-white/10 ${pathname === '/' ? 'px-1.5 text-[13px] min-[390px]:px-2.5 min-[390px]:text-sm' : 'px-2.5 text-sm'} ${expanded || active ? 'bg-accent/15 text-highlight' : 'text-muted'} ${focus}`}
                  >
                    {name}
                    <ChevronDown size={13} aria-hidden="true" className={`transition duration-200 ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                  <div id={id} className={`pointer-events-none absolute inset-x-0 top-full z-40 mt-2 md:right-auto md:left-1/2 md:-translate-x-1/2 ${wide ? 'md:w-[min(676px,calc(100vw-64px))]' : 'md:w-72'}`}>
                    <AnimatePresence initial={false}>
                    {expanded && <M.ul initial={{ opacity: 0, y: reduce ? 0 : -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.16 }} className={`pointer-events-auto max-h-[min(65dvh,30rem)] overflow-y-auto rounded-[20px] border border-highlight/20 bg-panel p-2 shadow-[0_16px_40px_#000000a6] ${wide ? 'grid grid-cols-2 gap-1 md:grid-cols-3' : ''}`}>
                    {entries.map(([label, path, description]) => (
                      <li key={path}>
                        <NavLink to={path} onClick={() => setOpen(null)} className={({ isActive }) => `flex h-full min-w-0 items-start gap-2 rounded-[12px] border border-transparent px-2 py-2.5 transition duration-200 hover:border-accent/40 hover:bg-accent/10 ${isActive ? 'bg-accent/15' : ''} ${focus}`}>
                          <Icon size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-highlight" />
                          <span className="min-w-0"><strong className="block text-sm text-white">{label}</strong><span className="block text-[13px] leading-snug text-muted">{description}</span></span>
                        </NavLink>
                      </li>
                    ))}
                    </M.ul>}
                    </AnimatePresence>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex items-center gap-2 text-sm font-bold">
            <NavLink to="/sitemap" className={`rounded-full p-2 hover:bg-white/10 aria-[current=page]:text-highlight ${focus}`}><Layers3 size={18} className="sm:hidden" aria-hidden="true" /><span className="sr-only sm:not-sr-only">Directory</span></NavLink>
            <NavLink to="/contact" className={`${primary} min-h-9 px-3 py-2 aria-[current=page]:ring-2 aria-[current=page]:ring-highlight ${focus}`}>Contact</NavLink>
          </div>
        </nav>
      </header>
    </>
  )
}

export default function Navbar() {
  const { key, pathname } = useLocation()
  return <Navigation key={key} pathname={pathname.replace(/\/$/, '') || '/'} />
}
